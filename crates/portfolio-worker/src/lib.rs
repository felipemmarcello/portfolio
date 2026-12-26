mod github;

use portfolio_core::curated::fallback_response;
use portfolio_core::model::ContactChannelsResponse;
use portfolio_core::transform::{sanitize_email, sanitize_whatsapp_digits};
use serde_json::json;
use worker::*;

fn apply_security_headers(headers: &Headers) -> Result<()> {
    headers.set("X-Content-Type-Options", "nosniff")?;
    headers.set("X-Frame-Options", "DENY")?;
    headers.set("Referrer-Policy", "no-referrer")?;
    headers.set("Cross-Origin-Resource-Policy", "same-origin")?;
    headers.set(
        "Content-Security-Policy",
        "default-src 'none'; frame-ancestors 'none'",
    )?;
    headers.set("X-Robots-Tag", "noindex, nofollow")?;
    Ok(())
}

fn json_response(status: u16, body: &str, cache_control: &str, extra: &[(&str, &str)]) -> Result<Response> {
    let headers = Headers::new();
    headers.set("Content-Type", "application/json; charset=utf-8")?;
    headers.set("Cache-Control", cache_control)?;
    apply_security_headers(&headers)?;
    for (k, v) in extra {
        headers.set(k, v)?;
    }
    Ok(Response::ok(body)?.with_status(status).with_headers(headers))
}

fn is_localhost_url(req: &Request) -> bool {
    req.url()
        .ok()
        .and_then(|u| u.host_str().map(|h| h == "localhost" || h == "127.0.0.1"))
        .unwrap_or(false)
}

/// Rejects cross-site or untrusted requests using Fetch Metadata (`Sec-Fetch-Site`) + `Origin`.
fn is_same_origin_request(req: &Request) -> bool {
    if let Ok(Some(site)) = req.headers().get("Sec-Fetch-Site") {
        let normalized = site.trim().to_ascii_lowercase();
        if normalized == "same-origin" {
            return true;
        }
        // Reject `cross-site`, `same-site` (untrusted subdomains), and `none` on API reads
        // unless running locally for curl/health verification.
        if normalized == "none" && is_localhost_url(req) {
            return true;
        }
        return false;
    }

    // When `Sec-Fetch-Site` is absent (non-browser clients), allow only if `Origin` matches
    // the request's own origin or if no `Origin` header is present on localhost / non-contact routes.
    if let Ok(Some(origin)) = req.headers().get("Origin") {
        if let Ok(url) = req.url() {
            let expected = url.origin().ascii_serialization();
            return origin.trim() == expected;
        }
        return false;
    }

    true
}

fn read_secret_or_var(env: &Env, key: &str) -> Option<String> {
    env.secret(key)
        .ok()
        .or_else(|| env.var(key).ok())
        .map(|v| v.to_string())
        .filter(|s| !s.trim().is_empty())
}

fn iso_now_utc() -> String {
    let ms = Date::now().as_millis();
    let date = worker::js_sys::Date::new(&worker::wasm_bindgen::JsValue::from_f64(ms as f64));
    date.to_iso_string()
        .as_string()
        .unwrap_or_else(|| "2026-12-26T00:00:00Z".to_string())
}

async fn handle_projects(req: &Request, env: &Env, ctx: &Context) -> Result<Response> {
    if let Ok(Some(site)) = req.headers().get("Sec-Fetch-Site") {
        if site.eq_ignore_ascii_case("cross-site") {
            return json_response(
                403,
                &json!({ "error": "forbidden" }).to_string(),
                "no-store",
                &[("Vary", "Sec-Fetch-Site")],
            );
        }
    }

    let ttl: u32 = env
        .var("CACHE_TTL_SECONDS")
        .ok()
        .and_then(|v| v.to_string().parse::<u32>().ok())
        .filter(|&n| (60..=86400).contains(&n))
        .unwrap_or(1800);

    let cache_control = format!("public, max-age=300, s-maxage={ttl}, stale-while-revalidate=86400");

    // Attempt Cloudflare Edge Cache lookup (gracefully bypassed if unavailable on local/workers.dev).
    let cache = Cache::default();
    let cache_key = req.url().ok().map(|u| u.to_string());
    if let Some(ref key) = cache_key {
        if let Ok(Some(cached)) = cache.get(key.as_str(), false).await {
            return Ok(cached);
        }
    }

    let username = env
        .var("GITHUB_USERNAME")
        .ok()
        .map(|v| v.to_string())
        .filter(|s| !s.trim().is_empty())
        .unwrap_or_else(|| "felipemmarcello".to_string());

    let token = read_secret_or_var(env, "GITHUB_TOKEN");
    let now = iso_now_utc();

    let payload = match github::fetch_live_projects(&username, token.as_deref(), &now).await {
        Ok(live) => live,
        Err(_) => fallback_response(&now),
    };

    let source = payload.source.clone();
    let body = serde_json::to_string(&payload)
        .unwrap_or_else(|_| r#"{"source":"fallback","projects":[]}"#.to_string());

    let effective_cache = if source == "github_live" {
        cache_control.as_str()
    } else {
        "public, max-age=120, s-maxage=120"
    };

    let mut response = json_response(
        200,
        &body,
        effective_cache,
        &[
            ("X-Portfolio-Source", &source),
            ("Vary", "Sec-Fetch-Site"),
        ],
    )?;

    if source == "github_live" {
        if let Some(key) = cache_key {
            if let Ok(cloned) = response.cloned() {
                ctx.wait_until(async move {
                    let _ = cache.put(key.as_str(), cloned).await;
                });
            }
        }
    }

    Ok(response)
}

fn handle_contact(req: &Request, env: &Env) -> Result<Response> {
    if !is_same_origin_request(req) {
        return json_response(
            403,
            &json!({ "error": "forbidden" }).to_string(),
            "no-store",
            &[("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site, Origin")],
        );
    }

    let email = read_secret_or_var(env, "CONTACT_EMAIL").and_then(|v| sanitize_email(&v));
    let whatsapp_digits =
        read_secret_or_var(env, "CONTACT_WHATSAPP").and_then(|v| sanitize_whatsapp_digits(&v));

    let payload = ContactChannelsResponse {
        email,
        whatsapp_digits,
    };
    let body = serde_json::to_string(&payload)
        .unwrap_or_else(|_| r#"{"email":null,"whatsapp_digits":null}"#.to_string());

    json_response(
        200,
        &body,
        "no-store",
        &[("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site, Origin")],
    )
}

#[event(fetch)]
async fn main(req: Request, env: Env, ctx: Context) -> Result<Response> {
    let path = req.path();

    if !path.starts_with("/api/") {
        if let Ok(assets) = env.assets("ASSETS") {
            return assets.fetch_request(req).await;
        }
        return Response::error("Not Found", 404);
    }

    let method = req.method();
    if method != Method::Get && method != Method::Head {
        return json_response(
            405,
            &json!({ "error": "method_not_allowed" }).to_string(),
            "no-store",
            &[("Allow", "GET, HEAD")],
        );
    }

    let response = match path.as_str() {
        "/api/health" => json_response(200, r#"{"status":"ok"}"#, "no-store", &[])?,
        "/api/github/projects" => handle_projects(&req, &env, &ctx).await?,
        "/api/contact" => handle_contact(&req, &env)?,
        _ => json_response(
            404,
            &json!({ "error": "not_found" }).to_string(),
            "no-store",
            &[],
        )?,
    };

    if method == Method::Head {
        let headers = response.headers().clone();
        let status = response.status_code();
        return Ok(Response::empty()?.with_status(status).with_headers(headers));
    }

    Ok(response)
}
