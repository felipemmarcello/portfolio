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
    pub technologies: &'static [&'static str],
}

/// Curated ultra-concise bilingual descriptions for known public repositories.
/// Any newly published repository on GitHub automatically appears with its GitHub metadata.
pub fn curated_meta(repo_name: &str) -> Option<CuratedProjectMeta> {
    match repo_name.to_ascii_lowercase().as_str() {
        "portfolio" => Some(CuratedProjectMeta {
            pt: "Portfólio bilíngue que reúne minha trajetória profissional e projetos atualizados pelo GitHub. Criado com Astro, TypeScript e Rust.",
            en: "Bilingual portfolio featuring my professional background and projects synced with GitHub. Built with Astro, TypeScript and Rust.",
            is_featured: true,
            sort_rank: 0,
            technologies: &["Cloudflare", "GitHub"],
        }),
        "educamais" => Some(CuratedProjectMeta {
            pt: "Plataforma de ensino com conteúdos alinhados à BNCC para alunos do Ensino Fundamental II. Criada com React e Firebase.",
            en: "Learning platform for middle school students with content aligned with Brazil’s national curriculum. Built with React and Firebase.",
            is_featured: true,
            sort_rank: 1,
            technologies: &["Firebase", "GitHub", "Material UI", "React", "Vite"],
        }),
        "sallstudio_arquitetura" => Some(CuratedProjectMeta {
            pt: "Site do Sall Studio que apresenta os projetos de arquitetura do escritório e inclui um painel para gerenciar o portfólio. Criado com React, TypeScript e Rust.",
            en: "Website showcasing Sall Studio’s architecture projects, with an admin panel to manage the portfolio. Built with React, TypeScript and Rust.",
            is_featured: true,
            sort_rank: 2,
            technologies: &["Cloudflare", "GitHub", "React", "Vite"],
        }),
        "projetoupx" => Some(CuratedProjectMeta {
            pt: "Aplicação para controlar a irrigação manualmente ou escolher entre configurações padrão e personalizadas. Criada com React e JavaScript.",
            en: "App for controlling irrigation manually or choosing between default and custom settings. Built with React and JavaScript.",
            is_featured: false,
            sort_rank: 3,
            technologies: &["GitHub", "React"],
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
        technologies: meta.technologies.iter().map(|s| (*s).to_string()).collect(),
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
    let sall_langs = BTreeMap::from([
        ("TypeScript".to_string(), 348737_u64),
        ("Rust".to_string(), 100489_u64),
        ("JavaScript".to_string(), 87115_u64),
        ("CSS".to_string(), 72028_u64),
        ("HTML".to_string(), 993_u64),
    ]);
    let upx_langs = BTreeMap::from([
        ("JavaScript".to_string(), 7450_u64),
        ("CSS".to_string(), 1900_u64),
        ("HTML".to_string(), 650_u64),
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
            technologies: meta.technologies.iter().map(|s| (*s).to_string()).collect(),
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
            "sallstudio_arquitetura",
            "https://github.com/felipemmarcello/sallstudio_arquitetura",
            "TypeScript",
            sall_langs,
            0,
            "2026-12-26T16:58:37Z",
        ),
        make_item(
            "projetoUPx",
            "https://github.com/felipemmarcello/projetoUPx",
            "JavaScript",
            upx_langs,
            0,
            "2022-06-18T22:28:01Z",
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
