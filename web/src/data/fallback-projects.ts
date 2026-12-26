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
    public_repos: 5,
    followers: 0,
    html_url: 'https://github.com/felipemmarcello',
  },
  projects: [
    {
      name: 'portfolio',
      html_url: 'https://github.com/felipemmarcello/portfolio',
      homepage: null,
      summary: {
        pt: 'Portfólio bilíngue com Astro, API de borda em Rust (WASM) no Cloudflare Workers e integração ao vivo com o GitHub.',
        en: 'Bilingual portfolio built with Astro, a Rust (WASM) edge API on Cloudflare Workers, and live GitHub integration.',
      },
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
      summary: {
        pt: 'Plataforma educacional web (React + Firebase) alinhada à BNCC para o Ensino Fundamental II.',
        en: "Educational web platform (React + Firebase) aligned with Brazil's BNCC for middle-school students.",
      },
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
      name: 'projetoUPx',
      html_url: 'https://github.com/felipemmarcello/projetoUPx',
      homepage: null,
      summary: {
        pt: 'Aplicação web React (UPx) para gestão de modos de irrigação padrão, manual e customizada.',
        en: 'Academic UPx React web app for standard, manual, and custom irrigation management.',
      },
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
    {
      name: 'projeto-sds',
      html_url: 'https://github.com/felipemmarcello/projeto-sds',
      homepage: null,
      summary: {
        pt: 'Dashboard full-stack de vendas (DSVendas) com backend Java/Spring Boot e frontend React + TypeScript.',
        en: 'Full-stack sales dashboard (DSVendas) with a Java/Spring Boot backend and React + TypeScript frontend.',
      },
      primary_language: 'Java',
      languages: [
        { name: 'Java', icon_key: 'java', bytes: 5190, percentage: 51.9, color: '#9E3B24' },
        { name: 'TypeScript', icon_key: 'typescript', bytes: 4020, percentage: 40.2, color: '#24578A' },
        { name: 'HTML', icon_key: 'html', bytes: 610, percentage: 6.1, color: '#B8431B' },
        { name: 'CSS', icon_key: 'css', bytes: 180, percentage: 1.8, color: '#34548A' },
      ],
      topics: [],
      stars: 1,
      forks: 0,
      updated_at: '2021-09-11T19:56:19Z',
      is_fork: false,
      is_featured: false,
    },
    {
      name: 'aluraProjetoPortfolio',
      html_url: 'https://github.com/felipemmarcello/aluraProjetoPortfolio',
      homepage: null,
      summary: {
        pt: 'Portfólio estático inicial em HTML, CSS e JavaScript puro com alternância de tema.',
        en: 'Early static portfolio in vanilla HTML, CSS, and JavaScript with light/dark theme toggle.',
      },
      primary_language: 'HTML',
      languages: [
        { name: 'HTML', icon_key: 'html', bytes: 5950, percentage: 59.5, color: '#B8431B' },
        { name: 'CSS', icon_key: 'css', bytes: 3920, percentage: 39.2, color: '#34548A' },
        { name: 'JavaScript', icon_key: 'javascript', bytes: 130, percentage: 1.3, color: '#9A7B16' },
      ],
      topics: [],
      stars: 0,
      forks: 0,
      updated_at: '2021-09-24T17:45:11Z',
      is_fork: false,
      is_featured: false,
    },
  ],
  available_languages: [
    { name: 'CSS', icon_key: 'css', color: '#34548A', count: 4 },
    { name: 'HTML', icon_key: 'html', color: '#B8431B', count: 3 },
    { name: 'JavaScript', icon_key: 'javascript', color: '#9A7B16', count: 3 },
    { name: 'TypeScript', icon_key: 'typescript', color: '#24578A', count: 2 },
    { name: 'Astro', icon_key: 'astro', color: '#A63D1F', count: 1 },
    { name: 'Java', icon_key: 'java', color: '#9E3B24', count: 1 },
    { name: 'Rust', icon_key: 'rust', color: '#8F3D1E', count: 1 },
  ],
};
