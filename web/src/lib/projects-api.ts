import type { ProjectsApiResponse } from '../i18n/types';

let pendingProjects: Promise<ProjectsApiResponse> | null = null;

/**
 * Fetches live project metrics & detected technologies from the Rust Worker.
 * Shares a single in-flight request across multiple hydrated components on the same page.
 */
export function fetchProjects(): Promise<ProjectsApiResponse> {
  if (!pendingProjects) {
    pendingProjects = fetch('/api/github/projects?v=2', {
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<ProjectsApiResponse>;
      })
      .catch((error) => {
        pendingProjects = null;
        throw error;
      });
  }
  return pendingProjects;
}
