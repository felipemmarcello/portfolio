import { projectSummaries } from './project-summaries';
import type { ProjectsApiResponse } from '../i18n/types';

/**
 * Verified snapshot rendered statically at build time for instant LCP and zero CLS.
 * Automatically refreshed in the background by `/api/github/projects` (Rust Worker).
 */
export const FALLBACK_PROJECTS: ProjectsApiResponse = {
  source: 'fallback',
  fetched_at: '2026-12-26T00:00:00Z',
  profile: {
    login: 'felipemmarcello',
    name: 'Felipe Moraes',
    bio: 'Eng. Computação',
    public_repos: 4,
    followers: 0,
    html_url: 'https://github.com/felipemmarcello',
  },
  projects: [
    {
      name: 'portfolio',
      html_url: 'https://github.com/felipemmarcello/portfolio',
      homepage: null,
      summary: projectSummaries['portfolio'],
      primary_language: 'Astro',
      languages: [
        { name: 'Astro', icon_key: 'astro', bytes: 4200, percentage: 42.0, color: '#A63D1F' },
        { name: 'Rust', icon_key: 'rust', bytes: 3100, percentage: 31.0, color: '#8F3D1E' },
        { name: 'TypeScript', icon_key: 'typescript', bytes: 1600, percentage: 16.0, color: '#24578A' },
        { name: 'CSS', icon_key: 'css', bytes: 1100, percentage: 11.0, color: '#34548A' },
      ],
      topics: ['astro', 'rust', 'cloudflare-workers', 'wasm'],
      stars: 0,
      forks: 0,
      updated_at: '2026-12-26T00:00:00Z',
      is_fork: false,
      is_featured: true,
    },
    {
      name: 'educamais',
      html_url: 'https://github.com/felipemmarcello/educamais',
      homepage: null,
      summary: projectSummaries['educamais'],
      primary_language: 'JavaScript',
      languages: [
        { name: 'JavaScript', icon_key: 'javascript', bytes: 9980, percentage: 100.0, color: '#9A7B16' },
      ],
      topics: [],
      stars: 0,
      forks: 0,
      updated_at: '2024-11-18T00:56:40Z',
      is_fork: false,
      is_featured: true,
    },
    {
      name: 'sallstudio_arquitetura',
      html_url: 'https://github.com/felipemmarcello/sallstudio_arquitetura',
      homepage: null,
      summary: projectSummaries['sallstudio_arquitetura'],
      primary_language: 'TypeScript',
      languages: [
        { name: 'TypeScript', icon_key: 'typescript', bytes: 348737, percentage: 57.2, color: '#24578A' },
        { name: 'Rust', icon_key: 'rust', bytes: 100489, percentage: 16.5, color: '#8F3D1E' },
        { name: 'JavaScript', icon_key: 'javascript', bytes: 87115, percentage: 14.3, color: '#9A7B16' },
        { name: 'CSS', icon_key: 'css', bytes: 72028, percentage: 11.8, color: '#34548A' },
        { name: 'HTML', icon_key: 'html', bytes: 993, percentage: 0.2, color: '#B8431B' },
      ],
      topics: [],
      stars: 0,
      forks: 0,
      updated_at: '2026-12-26T16:58:37Z',
      is_fork: false,
      is_featured: true,
    },
    {
      name: 'projetoUPx',
      html_url: 'https://github.com/felipemmarcello/projetoUPx',
      homepage: null,
      summary: projectSummaries['projetoUPx'],
      primary_language: 'JavaScript',
      languages: [
        { name: 'JavaScript', icon_key: 'javascript', bytes: 7450, percentage: 74.5, color: '#9A7B16' },
        { name: 'CSS', icon_key: 'css', bytes: 1900, percentage: 19.0, color: '#34548A' },
        { name: 'HTML', icon_key: 'html', bytes: 650, percentage: 6.5, color: '#B8431B' },
      ],
      topics: [],
      stars: 0,
      forks: 0,
      updated_at: '2022-06-18T22:28:01Z',
      is_fork: false,
      is_featured: false,
    },
  ],
  available_languages: [],
};

// Keep filter totals in sync with the offline cards.
const totals = new Map<string, ProjectsApiResponse['available_languages'][number]>();
for (const project of FALLBACK_PROJECTS.projects) {
  for (const { name, icon_key, color } of project.languages) {
    totals.set(name, { name, icon_key, color, count: (totals.get(name)?.count ?? 0) + 1 });
  }
}
FALLBACK_PROJECTS.available_languages = [...totals.values()].sort(
  (a, b) => b.count - a.count || a.name.localeCompare(b.name),
);
