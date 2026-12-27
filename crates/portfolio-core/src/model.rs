use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct LanguageShare {
    pub name: String,
    pub icon_key: String,
    pub bytes: u64,
    pub percentage: f32,
    pub color: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct LocalizedSummary {
    pub pt: String,
    pub en: String,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ProjectItem {
    pub name: String,
    pub html_url: String,
    pub homepage: Option<String>,
    pub summary: LocalizedSummary,
    pub primary_language: Option<String>,
    pub languages: Vec<LanguageShare>,
    pub topics: Vec<String>,
    #[serde(default)]
    pub technologies: Vec<String>,
    pub stars: u32,
    pub forks: u32,
    pub updated_at: String,
    pub is_fork: bool,
    pub is_featured: bool,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct GitHubProfileSummary {
    pub login: String,
    pub name: String,
    pub bio: Option<String>,
    pub public_repos: u32,
    pub followers: u32,
    pub html_url: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct AvailableLanguage {
    pub name: String,
    pub icon_key: String,
    pub color: String,
    pub count: usize,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ProjectsApiResponse {
    pub source: String,
    pub fetched_at: String,
    pub profile: GitHubProfileSummary,
    pub projects: Vec<ProjectItem>,
    pub available_languages: Vec<AvailableLanguage>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ContactChannelsResponse {
    pub email: Option<String>,
    pub whatsapp_digits: Option<String>,
}

#[derive(Debug, Clone, Deserialize, Default)]
pub struct RawGitHubUser {
    #[serde(default)]
    pub login: String,
    pub name: Option<String>,
    pub bio: Option<String>,
    #[serde(default)]
    pub public_repos: u32,
    #[serde(default)]
    pub followers: u32,
    #[serde(default)]
    pub html_url: String,
}

#[derive(Debug, Clone, Deserialize, Default)]
pub struct RawGitHubRepo {
    #[serde(default)]
    pub name: String,
    #[serde(default)]
    pub html_url: String,
    pub homepage: Option<String>,
    pub description: Option<String>,
    pub language: Option<String>,
    #[serde(default)]
    pub topics: Vec<String>,
    #[serde(default)]
    pub stargazers_count: u32,
    #[serde(default)]
    pub forks_count: u32,
    #[serde(default)]
    pub pushed_at: Option<String>,
    #[serde(default)]
    pub updated_at: String,
    #[serde(default)]
    pub fork: bool,
    #[serde(default)]
    pub archived: bool,
    #[serde(default)]
    pub private: bool,
}
