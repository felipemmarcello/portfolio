use std::collections::{BTreeMap, BTreeSet, HashMap};

use crate::curated::{curated_meta, portfolio_default_languages, portfolio_fallback_item};
use crate::model::{
    AvailableLanguage, GitHubProfileSummary, LanguageShare, LocalizedSummary, ProjectItem,
    ProjectsApiResponse, RawGitHubRepo, RawGitHubUser,
};

/// Accepts only well-formed `https://` URLs with no whitespace, control chars, or userinfo (`@`).
pub fn sanitize_https_url(raw: &str) -> Option<String> {
    let trimmed = raw.trim();
    if trimmed.is_empty() || trimmed.len() > 512 {
        return None;
    }
    if trimmed.chars().any(|c| c.is_whitespace() || c.is_control()) {
        return None;
    }
    let rest = trimmed.strip_prefix("https://")?;
    let host_end = rest.find(['/', '?', '#']).unwrap_or(rest.len());
    let host = &rest[..host_end];
    if host.is_empty() || host.contains('@') || !host.contains('.') {
        return None;
    }
    Some(trimmed.to_string())
}

/// Validates and sanitizes an e-mail address read from Worker secrets.
pub fn sanitize_email(raw: &str) -> Option<String> {
    let trimmed = raw.trim();
    if trimmed.is_empty() || trimmed.len() > 254 {
        return None;
    }
    if trimmed.chars().any(|c| c.is_whitespace() || c.is_control()) {
        return None;
    }
    let mut parts = trimmed.split('@');
    let local = parts.next()?;
    let domain = parts.next()?;
    if parts.next().is_some() || local.is_empty() || domain.is_empty() || !domain.contains('.') {
        return None;
    }
    Some(trimmed.to_string())
}

/// Extracts E.164 digits for a WhatsApp number read from Worker secrets.
pub fn sanitize_whatsapp_digits(raw: &str) -> Option<String> {
    let digits: String = raw.chars().filter(|c| c.is_ascii_digit()).collect();
    if (10..=15).contains(&digits.len()) {
        Some(digits)
    } else {
        None
    }
}

/// Maps a GitHub language name to a normalized icon key and an editorial-safe hex color.
pub fn language_meta(language: &str) -> (&'static str, &'static str) {
    match language.trim().to_ascii_lowercase().as_str() {
        "javascript" => ("javascript", "#BD8A00"),
        "typescript" => ("typescript", "#3178C6"),
        "html" => ("html", "#E34F26"),
        "css" => ("css", "#663399"),
        "scss" | "sass" => ("css", "#663399"),
        "java" => ("java", "#B73E26"),
        "python" => ("python", "#3776AB"),
        "rust" => ("rust", "#3D3532"),
        "astro" => ("astro", "#E85000"),
        "sql" | "plpgsql" | "tsql" => ("sql", "#0F766E"),
        "powershell" => ("powershell", "#0F3A68"),
        "shell" | "bash" => ("shell", "#2E7D32"),
        "c" => ("c", "#4B5563"),
        "c++" => ("cpp", "#00599C"),
        "c#" => ("csharp", "#512BD4"),
        "dockerfile" => ("docker", "#1D78C4"),
        "go" => ("go", "#0086A8"),
        _ => ("code", "#50596B"),
    }
}

/// Maps a GitHub repository topic slug to a canonical technology display name.
/// Programming languages (which belong in the Languages chart) and generic tags return `None`.
pub fn technology_from_topic(topic: &str) -> Option<&'static str> {
    match topic.trim().to_ascii_lowercase().as_str() {
        "react" | "reactjs" | "react-js" => Some("React"),
        "vite" | "vitejs" => Some("Vite"),
        "cloudflare" | "cloudflare-workers" | "cloudflare-pages" | "workers" | "wrangler" => {
            Some("Cloudflare")
        }
        "mui" | "material-ui" | "materialui" => Some("Material UI"),
        "firebase" | "firestore" => Some("Firebase"),
        "github" | "github-actions" | "github-pages" => Some("GitHub"),
        "nextjs" | "next-js" | "next" => Some("Next.js"),
        "nodejs" | "node-js" | "node" => Some("Node.js"),
        "tailwind" | "tailwindcss" | "tailwind-css" => Some("Tailwind CSS"),
        "docker" | "docker-compose" => Some("Docker"),
        "postgresql" | "postgres" => Some("PostgreSQL"),
        "mysql" => Some("MySQL"),
        "mongodb" | "mongo" => Some("MongoDB"),
        "sqlite" => Some("SQLite"),
        "supabase" => Some("Supabase"),
        "prisma" => Some("Prisma"),
        "express" | "expressjs" => Some("Express"),
        "spring" | "spring-boot" | "springboot" => Some("Spring Boot"),
        "axum" => Some("Axum"),
        "vercel" => Some("Vercel"),
        "linux" => Some("Linux"),
        "azure" | "microsoft-azure" => Some("Azure"),
        "powerbi" | "power-bi" => Some("Power BI"),
        _ => None,
    }
}

/// Resolves the alphabetically sorted list of technologies for a repository from its GitHub
/// `topics`, falling back to `curated_fallback` when no non-GitHub technology topic is present.
/// Always includes `"GitHub"`.
pub fn extract_technologies_from_topics(
    topics: &[String],
    curated_fallback: &[&str],
) -> Vec<String> {
    let mut detected: BTreeSet<&'static str> = BTreeSet::new();
    for topic in topics {
        if let Some(tech) = technology_from_topic(topic) {
            detected.insert(tech);
        }
    }

    let has_specific_topic = detected.iter().any(|&t| t != "GitHub");
    if !has_specific_topic && !curated_fallback.is_empty() {
        let mut fallback: BTreeSet<&str> = curated_fallback.iter().copied().collect();
        fallback.insert("GitHub");
        let mut list: Vec<String> = fallback.into_iter().map(str::to_string).collect();
        list.sort_by_key(|name| name.to_ascii_lowercase());
        return list;
    }

    detected.insert("GitHub");
    let mut list: Vec<String> = detected.into_iter().map(str::to_string).collect();
    list.sort_by_key(|name| name.to_ascii_lowercase());
    list
}

pub fn compute_language_shares(bytes_map: &BTreeMap<String, u64>) -> Vec<LanguageShare> {
    let total: u64 = bytes_map.values().copied().sum();
    if total == 0 {
        return Vec::new();
    }

    let mut pairs: Vec<(&String, u64)> = bytes_map
        .iter()
        .filter(|(_, &bytes)| bytes > 0)
        .map(|(k, &v)| (k, v))
        .collect();

    pairs.sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(b.0)));

    pairs
        .into_iter()
        .map(|(name, bytes)| {
            let pct_raw = (bytes as f64 * 100.0) / (total as f64);
            let percentage = ((pct_raw * 10.0).round() / 10.0) as f32;
            let (icon_key, color) = language_meta(name);
            LanguageShare {
                name: name.clone(),
                icon_key: icon_key.to_string(),
                bytes,
                percentage,
                color: color.to_string(),
            }
        })
        .collect()
}

pub fn aggregate_available_languages(projects: &[ProjectItem]) -> Vec<AvailableLanguage> {
    let mut counts: BTreeMap<String, usize> = BTreeMap::new();

    for project in projects {
        let mut seen = BTreeSet::new();
        for lang in &project.languages {
            if seen.insert(lang.name.clone()) {
                *counts.entry(lang.name.clone()).or_insert(0) += 1;
            }
        }
        if seen.is_empty() {
            if let Some(primary) = &project.primary_language {
                *counts.entry(primary.clone()).or_insert(0) += 1;
            }
        }
    }

    let mut list: Vec<AvailableLanguage> = counts
        .into_iter()
        .map(|(name, count)| {
            let (icon_key, color) = language_meta(&name);
            AvailableLanguage {
                name,
                icon_key: icon_key.to_string(),
                color: color.to_string(),
                count,
            }
        })
        .collect();

    list.sort_by(|a, b| b.count.cmp(&a.count).then_with(|| a.name.cmp(&b.name)));
    list
}

pub fn merge_and_sort_projects(
    raw_user: &RawGitHubUser,
    raw_repos: &[RawGitHubRepo],
    lang_maps: &HashMap<String, BTreeMap<String, u64>>,
    fetched_at: &str,
) -> ProjectsApiResponse {
    let mut items: Vec<(u8, ProjectItem)> = Vec::new();
    let mut has_portfolio_repo = false;

    for repo in raw_repos {
        if repo.private || repo.archived {
            continue;
        }
        let Some(html_url) = sanitize_https_url(&repo.html_url) else {
            continue;
        };
        let homepage = repo
            .homepage
            .as_deref()
            .and_then(sanitize_https_url);

        let is_portfolio = repo.name.eq_ignore_ascii_case("portfolio");
        if is_portfolio {
            has_portfolio_repo = true;
        }

        let curated = curated_meta(&repo.name);
        let summary = match curated {
            Some(meta) => LocalizedSummary {
                pt: meta.pt.to_string(),
                en: meta.en.to_string(),
            },
            None => {
                let desc = repo
                    .description
                    .as_deref()
                    .map(str::trim)
                    .filter(|s| !s.is_empty());
                match desc {
                    Some(text) => LocalizedSummary {
                        pt: text.to_string(),
                        en: text.to_string(),
                    },
                    None => LocalizedSummary {
                        pt: "Repositório público disponível no GitHub.".to_string(),
                        en: "Public repository available on GitHub.".to_string(),
                    },
                }
            }
        };

        let mut languages = lang_maps
            .get(&repo.name)
            .map(compute_language_shares)
            .unwrap_or_default();

        if languages.is_empty() && is_portfolio {
            languages = compute_language_shares(&portfolio_default_languages());
        } else if languages.is_empty() {
            if let Some(primary) = repo.language.as_deref().filter(|s| !s.is_empty()) {
                let (icon_key, color) = language_meta(primary);
                languages.push(LanguageShare {
                    name: primary.to_string(),
                    icon_key: icon_key.to_string(),
                    bytes: 1,
                    percentage: 100.0,
                    color: color.to_string(),
                });
            }
        }

        let primary_language = languages
            .first()
            .map(|l| l.name.clone())
            .or_else(|| repo.language.clone());

        let updated_at = repo
            .pushed_at
            .clone()
            .filter(|s| !s.is_empty())
            .unwrap_or_else(|| repo.updated_at.clone());

        let sort_rank = curated.map(|m| m.sort_rank).unwrap_or(50);
        let is_featured = curated.map(|m| m.is_featured).unwrap_or(false);
        let curated_techs = curated.map(|m| m.technologies).unwrap_or(&[]);
        let technologies = extract_technologies_from_topics(&repo.topics, curated_techs);

        items.push((
            sort_rank,
            ProjectItem {
                name: repo.name.clone(),
                html_url,
                homepage,
                summary,
                primary_language,
                languages,
                topics: repo.topics.clone(),
                technologies,
                stars: repo.stargazers_count,
                forks: repo.forks_count,
                updated_at,
                is_fork: repo.fork,
                is_featured,
            },
        ));
    }

    if !has_portfolio_repo {
        items.push((0, portfolio_fallback_item()));
    }

    items.sort_by(|(rank_a, a), (rank_b, b)| {
        b.is_featured
            .cmp(&a.is_featured)
            .then_with(|| rank_a.cmp(rank_b))
            .then_with(|| b.updated_at.cmp(&a.updated_at))
            .then_with(|| a.name.cmp(&b.name))
    });

    let projects: Vec<ProjectItem> = items.into_iter().map(|(_, item)| item).collect();
    let available_languages = aggregate_available_languages(&projects);

    let profile_url = sanitize_https_url(&raw_user.html_url)
        .unwrap_or_else(|| "https://github.com/felipemmarcello".to_string());

    let profile = GitHubProfileSummary {
        login: if raw_user.login.is_empty() {
            "felipemmarcello".to_string()
        } else {
            raw_user.login.clone()
        },
        name: raw_user
            .name
            .clone()
            .filter(|s| !s.trim().is_empty())
            .unwrap_or_else(|| "Felipe Moraes".to_string()),
        bio: raw_user.bio.clone().filter(|s| !s.trim().is_empty()),
        public_repos: raw_user.public_repos.max(projects.len() as u32),
        followers: raw_user.followers,
        html_url: profile_url,
    };

    ProjectsApiResponse {
        source: "github_live".to_string(),
        fetched_at: fetched_at.to_string(),
        profile,
        projects,
        available_languages,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::curated::fallback_response;

    #[test]
    fn sanitize_https_url_blocks_unsafe_schemes() {
        assert_eq!(
            sanitize_https_url("https://github.com/felipemmarcello/portfolio"),
            Some("https://github.com/felipemmarcello/portfolio".to_string())
        );
        assert_eq!(sanitize_https_url("javascript:alert(1)"), None);
        assert_eq!(sanitize_https_url("http://insecure.example.com"), None);
        assert_eq!(sanitize_https_url("data:text/html,<script>"), None);
        assert_eq!(sanitize_https_url("https://user@evil.example.com"), None);
        assert_eq!(sanitize_https_url("https://bad host.com"), None);
        assert_eq!(sanitize_https_url("   "), None);
    }

    #[test]
    fn sanitize_contact_helpers_validate_cleanly() {
        assert_eq!(
            sanitize_email("  user@example.com  "),
            Some("user@example.com".to_string())
        );
        assert_eq!(sanitize_email("invalid\r\n@example.com"), None);
        assert_eq!(sanitize_email("no-at-sign.com"), None);
        assert_eq!(
            sanitize_whatsapp_digits("+55 (15) 99999-0000"),
            Some("5515999990000".to_string())
        );
        assert_eq!(sanitize_whatsapp_digits("12345"), None);
    }

    #[test]
    fn compute_language_shares_orders_and_maps_icons() {
        let map = BTreeMap::from([
            ("CSS".to_string(), 1900_u64),
            ("JavaScript".to_string(), 7450_u64),
            ("HTML".to_string(), 650_u64),
        ]);
        let shares = compute_language_shares(&map);
        assert_eq!(shares.len(), 3);
        assert_eq!(shares[0].name, "JavaScript");
        assert_eq!(shares[0].icon_key, "javascript");
        assert!((shares[0].percentage - 74.5).abs() < 0.01);
        assert_eq!(shares[1].name, "CSS");
        assert_eq!(shares[1].icon_key, "css");
        assert_eq!(shares[2].name, "HTML");
        assert_eq!(shares[2].icon_key, "html");
    }

    #[test]
    fn merge_includes_portfolio_and_curated_descriptions() {
        let user = RawGitHubUser {
            login: "felipemmarcello".to_string(),
            name: Some("Felipe Moraes".to_string()),
            bio: Some("Eng. Computação".to_string()),
            public_repos: 4,
            followers: 0,
            html_url: "https://github.com/felipemmarcello".to_string(),
        };
        let repos = vec![
            RawGitHubRepo {
                name: "projetoUPx".to_string(),
                html_url: "https://github.com/felipemmarcello/projetoUPx".to_string(),
                homepage: Some("javascript:alert(1)".to_string()),
                description: None,
                language: Some("JavaScript".to_string()),
                stargazers_count: 1,
                updated_at: "2021-09-11T19:56:19Z".to_string(),
                ..Default::default()
            },
            RawGitHubRepo {
                name: "educamais".to_string(),
                html_url: "https://github.com/felipemmarcello/educamais".to_string(),
                description: None,
                language: Some("JavaScript".to_string()),
                updated_at: "2024-11-18T00:56:40Z".to_string(),
                ..Default::default()
            },
        ];

        let mut langs = HashMap::new();
        langs.insert(
            "projetoUPx".to_string(),
            BTreeMap::from([("JavaScript".to_string(), 5200), ("CSS".to_string(), 4000)]),
        );

        let result = merge_and_sort_projects(&user, &repos, &langs, "2026-12-26T15:00:00Z");
        assert_eq!(result.source, "github_live");
        assert_eq!(result.projects[0].name, "portfolio");
        assert!(result.projects[0].is_featured);
        assert_eq!(result.projects[1].name, "educamais");
        assert!(result.projects[1].is_featured);
        assert_eq!(result.projects[2].name, "projetoUPx");
        assert_eq!(result.projects[2].homepage, None); // blocked unsafe javascript: URL
        assert_eq!(result.projects[2].languages.len(), 2);
    }

    #[test]
    fn fallback_response_contains_four_projects_and_languages() {
        let fb = fallback_response("2026-12-26T15:00:00Z");
        assert_eq!(fb.source, "fallback");
        assert_eq!(fb.projects.len(), 4);
        assert_eq!(fb.projects[2].name, "sallstudio_arquitetura");
        assert!(fb.projects[2].is_featured);
        assert_eq!(fb.projects[0].name, "portfolio");
        assert_eq!(fb.projects[3].name, "projetoUPx");
        assert_eq!(fb.available_languages.len(), 6);
        assert_eq!(
            fb.projects[2].technologies,
            vec!["Cloudflare", "GitHub", "React", "Vite"]
        );
    }

    #[test]
    fn extract_technologies_maps_topics_sorts_and_falls_back() {
        let topics = vec![
            "vite".to_string(),
            "rust".to_string(),
            "cloudflare-workers".to_string(),
            "react".to_string(),
            "wasm".to_string(),
        ];
        assert_eq!(
            extract_technologies_from_topics(&topics, &["GitHub"]),
            vec!["Cloudflare", "GitHub", "React", "Vite"]
        );

        // Falls back to curated list when topics have no recognized technology
        let only_lang_topics = vec!["typescript".to_string(), "portfolio".to_string()];
        assert_eq!(
            extract_technologies_from_topics(&only_lang_topics, &["React", "Firebase"]),
            vec!["Firebase", "GitHub", "React"]
        );

        // Uncurated repo with no topics still includes GitHub
        assert_eq!(extract_technologies_from_topics(&[], &[]), vec!["GitHub"]);
    }
}
