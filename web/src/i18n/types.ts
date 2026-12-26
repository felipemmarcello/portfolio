export type Locale = 'pt-br' | 'en';

export type RouteKey = 'home' | 'projects' | 'hardware' | 'experience';

export interface LanguageShare {
  name: string;
  icon_key: string;
  bytes: number;
  percentage: number;
  color: string;
}

export interface LocalizedSummary {
  pt: string;
  en: string;
}

export interface ProjectItem {
  name: string;
  html_url: string;
  homepage: string | null;
  summary: LocalizedSummary;
  primary_language: string | null;
  languages: LanguageShare[];
  topics: string[];
  stars: number;
  forks: number;
  updated_at: string;
  is_fork: boolean;
  is_featured: boolean;
}

export interface AvailableLanguage {
  name: string;
  icon_key: string;
  color: string;
  count: number;
}

export interface ProjectsApiResponse {
  source: 'github_live' | 'fallback';
  fetched_at: string;
  profile: {
    login: string;
    name: string;
    bio: string | null;
    public_repos: number;
    followers: number;
    html_url: string;
  };
  projects: ProjectItem[];
  available_languages: AvailableLanguage[];
}

export interface HardwareServiceItem {
  code: string;
  title: string;
  summary: string;
  checklist: string[];
  target: string;
}

export interface ExperienceRole {
  title: string;
  employmentType: string;
  period: string;
  location: string;
  summary: string;
  focusAreas: string[];
}

export interface ExperienceCompany {
  company: string;
  totalSpan: string;
  location: string;
  roles: ExperienceRole[];
}

export interface SkillGroup {
  code: string;
  title: string;
  items: Array<{ label: string; iconKey?: string }>;
}

export interface SiteDictionary {
  locale: Locale;
  htmlLang: string;
  dateLocale: string;
  meta: Record<RouteKey, { title: string; description: string }>;
  nav: {
    skipToContent: string;
    primaryLabel: string;
    openMenu: string;
    closeMenu: string;
    switchLangLabel: string;
    items: Record<RouteKey, { index: string; label: string }>;
  };
  home: {
    kicker: string;
    headline: string;
    lead: string;
    ctaProjects: string;
    ctaHardware: string;
    specTitle: string;
    specCode: string;
    specs: Array<{ label: string; value: string }>;
    featuredKicker: string;
    featuredTitle: string;
    featuredLead: string;
    viewAllProjects: string;
    hardwareKicker: string;
    hardwareTitle: string;
    hardwareLead: string;
    viewHardwarePage: string;
    careerKicker: string;
    careerTitle: string;
    careerLead: string;
    viewExperiencePage: string;
  };
  projects: {
    kicker: string;
    title: string;
    lead: string;
    filterLabel: string;
    filterAll: string;
    statusSyncing: string;
    statusLive: string;
    statusFallback: string;
    featuredBadge: string;
    openRepo: string;
    openDemo: string;
    updatedLabel: string;
    starsLabel: string;
    countAnnouncement: (shown: number, total: number, filter: string) => string;
    emptyFilter: string;
    githubProfileCta: string;
  };
  hardware: {
    kicker: string;
    title: string;
    lead: string;
    serviceAreaBadge: string;
    services: HardwareServiceItem[];
    checklistHeading: string;
    targetLabel: string;
    processKicker: string;
    processTitle: string;
    processSteps: Array<{ step: string; title: string; detail: string }>;
    ctaTitle: string;
    ctaLead: string;
    whatsappButton: string;
    emailButton: string;
    copyEmailButton: string;
    whatsappPrefill: string;
    emailSubject: string;
  };
  experience: {
    kicker: string;
    title: string;
    lead: string;
    workKicker: string;
    workTitle: string;
    companies: ExperienceCompany[];
    educationKicker: string;
    educationTitle: string;
    education: Array<{
      institution: string;
      degree: string;
      period: string;
      location: string;
      notes: string;
    }>;
    skillsKicker: string;
    skillsTitle: string;
    skillsLead: string;
    skillGroups: SkillGroup[];
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    whatsappLabel: string;
    emailLabel: string;
    copyEmailLabel: string;
    copiedFeedback: string;
    loadingFeedback: string;
    unavailableFeedback: string;
    whatsappGeneralPrefill: string;
    emailGeneralSubject: string;
    colophon: string;
    privacyNote: string;
  };
  notFound: {
    code: string;
    title: string;
    lead: string;
    backPt: string;
    backEn: string;
  };
}
