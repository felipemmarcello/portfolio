use std::collections::{BTreeMap, HashMap};

use futures_util::future::join_all;
use portfolio_core::model::{ProjectsApiResponse, RawGitHubRepo, RawGitHubUser};
use portfolio_core::transform::merge_and_sort_projects;
use worker::{Fetch, Headers, Method, Request, RequestInit};

/// Keep well within Cloudflare Workers Free Plan limits (50 subrequests, 6 concurrent connections).
const MAX_LANGUAGE_ENRICH: usize = 12;
const CONCURRENT_BATCH_SIZE: usize = 4;

fn build_github_request(url: &str, token: Option<&str>) -> worker::Result<Request> {
    let headers = Headers::new();
    headers.set("User-Agent", "felipemoraes-portfolio-worker")?;
    headers.set("Accept", "application/vnd.github+json")?;
    headers.set("X-GitHub-Api-Version", "2022-11-28")?;
    if let Some(pat) = token.filter(|t| !t.trim().is_empty()) {
        headers.set("Authorization", &format!("Bearer {}", pat.trim()))?;
    }

    let mut init = RequestInit::new();
    init.with_method(Method::Get).with_headers(headers);
    Request::new_with_init(url, &init)
}

async fn fetch_json<T: serde::de::DeserializeOwned>(
    url: &str,
    token: Option<&str>,
) -> Result<T, String> {
    let req = build_github_request(url, token).map_err(|e| e.to_string())?;
    let mut res = Fetch::Request(req)
        .send()
        .await
        .map_err(|e| format!("network error: {e}"))?;

    let status = res.status_code();
    if !(200..300).contains(&status) {
        return Err(format!("github status {status}"));
    }

    res.json::<T>()
        .await
        .map_err(|e| format!("json parse error: {e}"))
}

pub async fn fetch_live_projects(
    username: &str,
    token: Option<&str>,
    fetched_at: &str,
) -> Result<ProjectsApiResponse, String> {
    let safe_user: String = username
        .chars()
        .filter(|c| c.is_ascii_alphanumeric() || *c == '-')
        .collect();
    if safe_user.is_empty() {
        return Err("invalid github username".to_string());
    }

    let user_url = format!("https://api.github.com/users/{safe_user}");
    let repos_url =
        format!("https://api.github.com/users/{safe_user}/repos?type=owner&sort=updated&per_page=30");

    let (user_res, repos_res) = futures_util::future::join(
        fetch_json::<RawGitHubUser>(&user_url, token),
        fetch_json::<Vec<RawGitHubRepo>>(&repos_url, token),
    )
    .await;

    let raw_user = user_res?;
    let raw_repos = repos_res?;

    let target_names: Vec<String> = raw_repos
        .iter()
        .filter(|r| !r.private && !r.archived && !r.fork)
        .take(MAX_LANGUAGE_ENRICH)
        .map(|r| r.name.clone())
        .collect();

    let mut lang_maps: HashMap<String, BTreeMap<String, u64>> = HashMap::new();

    for chunk in target_names.chunks(CONCURRENT_BATCH_SIZE) {
        let futs = chunk.iter().map(|repo_name| {
            let url = format!("https://api.github.com/repos/{safe_user}/{repo_name}/languages");
            let name_owned = repo_name.clone();
            async move {
                let res = fetch_json::<BTreeMap<String, u64>>(&url, token).await;
                (name_owned, res)
            }
        });

        for (repo_name, res) in join_all(futs).await {
            if let Ok(map) = res {
                lang_maps.insert(repo_name, map);
            }
        }
    }

    Ok(merge_and_sort_projects(
        &raw_user, &raw_repos, &lang_maps, fetched_at,
    ))
}
