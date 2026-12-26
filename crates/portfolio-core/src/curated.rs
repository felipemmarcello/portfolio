use std::collections::BTreeMap;

use crate::model::{
    GitHubProfileSummary, LocalizedSummary, ProjectItem, ProjectsApiResponse,
};
use crate::transform::{aggregate_available_languages, compute_language_shares};

#[derive(Debug, Clone, Copy)]
pub struct CuratedProjectMeta {
    pub pt: &'static str,
    pub en: &'static str,
    pub is_featured: bool,
    pub sort_rank: u8,
}

/// Curated ultra-concise bilingual descriptions for known public repositories.
/// Any newly published repository on GitHub automatically appears with its GitHub metadata.
pub fn curated_meta(repo_name: &str) -> Option<CuratedProjectMeta> {
    match repo_name.to_ascii_lowercase().as_str() {
        "portfolio" => Some(CuratedProjectMeta {
            pt: "Portfólio bilíngue com Astro, API de borda em Rust (WASM) no Cloudflare Workers e integração ao vivo com o GitHub.",
            en: "Bilingual portfolio built with Astro, a Rust (WASM) edge API on Cloudflare Workers, and live GitHub integration.",
            is_featured: true,
            sort_rank: 0,
        }),
        "educamais" => Some(CuratedProjectMeta {
            pt: "Plataforma educacional web (React + Firebase) alinhada à BNCC para o Ensino Fundamental II.",
            en: "Educational web platform (React + Firebase) aligned with Brazil's BNCC for middle-school students.",
            is_featured: true,
            sort_rank: 1,
        }),
        "projetoupx" => Some(CuratedProjectMeta {
            pt: "Aplicação web React (UPx) para gestão de modos de irrigação padrão, manual e customizada.",
            en: "Academic UPx React web app for standard, manual, and custom irrigation management.",
            is_featured: false,
            sort_rank: 2,
        }),
        "projeto-sds" => Some(CuratedProjectMeta {
            pt: "Dashboard full-stack de vendas (DSVendas) com backend Java/Spring Boot e frontend React + TypeScript.",
            en: "Full-stack sales dashboard (DSVendas) with a Java/Spring Boot backend and React + TypeScript frontend.",
            is_featured: false,
            sort_rank: 3,
        }),
        "aluraprojetoportfolio" => Some(CuratedProjectMeta {
            pt: "Portfólio estático inicial em HTML, CSS e JavaScript puro com alternância de tema.",
            en: "Early static portfolio in vanilla HTML, CSS, and JavaScript with light/dark theme toggle.",
            is_featured: false,
            sort_rank: 4,
        }),
        _ => None,
    }
}

/// Default language breakdown for this portfolio repository when GitHub has not yet indexed its first push.
pub fn portfolio_default_languages() -> BTreeMap<String, u64> {
    let mut map = BTreeMap::new();
    map.insert("Astro".to_string(), 4200);
    map.insert("Rust".to_string(), 3100);
    map.insert("TypeScript".to_string(), 1600);
    map.insert("CSS".to_string(), 1100);
    map
}

pub fn portfolio_fallback_item() -> ProjectItem {
    let meta = curated_meta("portfolio").expect("portfolio meta exists");
    let languages = compute_language_shares(&portfolio_default_languages());
    ProjectItem {
        name: "portfolio".to_string(),
        html_url: "https://github.com/felipemmarcello/portfolio".to_string(),
        homepage: None,
        summary: LocalizedSummary {
            pt: meta.pt.to_string(),
            en: meta.en.to_string(),
        },
        primary_language: Some("Astro".to_string()),
        languages,
        topics: vec![
            "astro".to_string(),
            "rust".to_string(),
            "cloudflare-workers".to_string(),
            "wasm".to_string(),
        ],
        stars: 0,
        forks: 0,
        updated_at: "2026-12-26T00:00:00Z".to_string(),
        is_fork: false,
        is_featured: true,
    }
}

/// Verified static snapshot used when the GitHub API is unreachable or rate-limited.
pub fn fallback_response(fetched_at: &str) -> ProjectsApiResponse {
    let educamais_langs = BTreeMap::from([("JavaScript".to_string(), 9980_u64)]);
    let upx_langs = BTreeMap::from([
        ("JavaScript".to_string(), 7450_u64),
        ("CSS".to_string(), 1900_u64),
        ("HTML".to_string(), 650_u64),
    ]);
    let sds_langs = BTreeMap::from([
        ("Java".to_string(), 5190_u64),
        ("TypeScript".to_string(), 4020_u64),
        ("HTML".to_string(), 610_u64),
        ("CSS".to_string(), 180_u64),
    ]);
    let alura_langs = BTreeMap::from([
        ("HTML".to_string(), 5950_u64),
        ("CSS".to_string(), 3920_u64),
        ("JavaScript".to_string(), 130_u64),
    ]);

    let make_item = |name: &str,
                     url: &str,
                     primary: &str,
                     langs: BTreeMap<String, u64>,
                     stars: u32,
                     updated_at: &str|
     -> ProjectItem {
        let meta = curated_meta(name).expect("fallback curated meta exists");
        ProjectItem {
            name: name.to_string(),
            html_url: url.to_string(),
            homepage: None,
            summary: LocalizedSummary {
                pt: meta.pt.to_string(),
                en: meta.en.to_string(),
            },
            primary_language: Some(primary.to_string()),
            languages: compute_language_shares(&langs),
            topics: Vec::new(),
            stars,
            forks: 0,
            updated_at: updated_at.to_string(),
            is_fork: false,
            is_featured: meta.is_featured,
        }
    };

    let projects = vec![
        portfolio_fallback_item(),
        make_item(
            "educamais",
            "https://github.com/felipemmarcello/educamais",
            "JavaScript",
            educamais_langs,
            0,
            "2024-11-18T00:56:40Z",
        ),
        make_item(
            "projetoUPx",
            "https://github.com/felipemmarcello/projetoUPx",
            "JavaScript",
            upx_langs,
            0,
            "2022-06-18T22:28:01Z",
        ),
        make_item(
            "projeto-sds",
            "https://github.com/felipemmarcello/projeto-sds",
            "Java",
            sds_langs,
            1,
            "2021-09-11T19:56:19Z",
        ),
        make_item(
            "aluraProjetoPortfolio",
            "https://github.com/felipemmarcello/aluraProjetoPortfolio",
            "HTML",
            alura_langs,
            0,
            "2021-09-24T17:45:11Z",
        ),
    ];

    let available_languages = aggregate_available_languages(&projects);

    ProjectsApiResponse {
        source: "fallback".to_string(),
        fetched_at: fetched_at.to_string(),
        profile: GitHubProfileSummary {
            login: "felipemmarcello".to_string(),
            name: "Felipe Moraes".to_string(),
            bio: Some("Eng. Computação".to_string()),
            public_repos: projects.len() as u32,
            followers: 0,
            html_url: "https://github.com/felipemmarcello".to_string(),
        },
        projects,
        available_languages,
    }
}
