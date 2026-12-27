import { fetchProjects } from './projects-api';

function isSafeHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function initProjectSiteLinks(): void {
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-project-site]');
  if (!links.length) return;

  fetchProjects()
    .then(({ projects }) => {
      for (const link of links) {
        const project = projects.find(
          (item) => item.name.toLowerCase() === link.dataset.projectSite?.toLowerCase(),
        );
        const homepage = project?.homepage?.trim();
        if (homepage && isSafeHttpsUrl(homepage)) {
          link.href = homepage;
          link.hidden = false;
        }
      }
    })
    .catch(() => {
      // Keep static visibility when the API is unavailable.
    });
}
