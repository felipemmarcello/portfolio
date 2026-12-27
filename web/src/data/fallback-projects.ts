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
        { name: 'Astro', icon_key: 'astro', bytes: 4200, percentage: 42.0, color: '#E85000' },
        { name: 'Rust', icon_key: 'rust', bytes: 3100, percentage: 31.0, color: '#3D3532' },
        { name: 'TypeScript', icon_key: 'typescript', bytes: 1600, percentage: 16.0, color: '#3178C6' },
        { name: 'CSS', icon_key: 'css', bytes: 1100, percentage: 11.0, color: '#663399' },
      ],
      topics: ['astro', 'rust', 'cloudflare-workers', 'wasm'],
      technologies: ['Cloudflare', 'GitHub'],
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
        { name: 'JavaScript', icon_key: 'javascript', bytes: 9980, percentage: 100.0, color: '#BD8A00' },
      ],
      topics: [],
      technologies: ['Firebase', 'GitHub', 'Material UI', 'React', 'Vite'],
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
        { name: 'TypeScript', icon_key: 'typescript', bytes: 348737, percentage: 57.2, color: '#3178C6' },
        { name: 'Rust', icon_key: 'rust', bytes: 100489, percentage: 16.5, color: '#3D3532' },
        { name: 'JavaScript', icon_key: 'javascript', bytes: 87115, percentage: 14.3, color: '#BD8A00' },
        { name: 'CSS', icon_key: 'css', bytes: 72028, percentage: 11.8, color: '#663399' },
        { name: 'HTML', icon_key: 'html', bytes: 993, percentage: 0.2, color: '#E34F26' },
      ],
      topics: [],
      technologies: ['Cloudflare', 'GitHub', 'React', 'Vite'],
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
        { name: 'JavaScript', icon_key: 'javascript', bytes: 7450, percentage: 74.5, color: '#BD8A00' },
        { name: 'CSS', icon_key: 'css', bytes: 1900, percentage: 19.0, color: '#663399' },
        { name: 'HTML', icon_key: 'html', bytes: 650, percentage: 6.5, color: '#E34F26' },
      ],
      topics: [],
      technologies: ['GitHub', 'React'],
      stars: 0,
      forks: 0,
      updated_at: '2022-06-18T22:28:01Z',
      is_fork: false,
      is_featured: false,
    },
  ],
  available_languages: [],
};

export function countLanguages(projects: ProjectsApiResponse['projects']) {
  const totals = new Map<string, ProjectsApiResponse['available_languages'][number]>();
  for (const project of projects) {
    for (const { name, icon_key, color } of project.languages) {
      totals.set(name, { name, icon_key, color, count: (totals.get(name)?.count ?? 0) + 1 });
    }
  }
  return [...totals.values()];
}

FALLBACK_PROJECTS.available_languages = countLanguages(FALLBACK_PROJECTS.projects);
