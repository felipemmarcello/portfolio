import { UI_CLASSES } from '@ui/contracts';
import { fetchProjects } from './projects-api';
import { createTechnologyIconElement, resolveTechnologyIcon } from './technology-icons';

function renderTechnologyList(list: HTMLUListElement, technologies: string[], locale: string): void {
  const unique = Array.from(new Set(technologies.map((item) => item.trim()).filter(Boolean)));
  if (!unique.length) return;

  const sorted = unique.sort((a, b) => a.localeCompare(b, locale, { sensitivity: 'base' }));
  const frag = document.createDocumentFragment();

  for (const name of sorted) {
    const spec = resolveTechnologyIcon(name);
    const li = document.createElement('li');
    li.className = UI_CLASSES.techItem;
    li.dataset.techKey = spec.key;

    const iconWrap = document.createElement('span');
    iconWrap.className = UI_CLASSES.techIconWrap;
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.appendChild(createTechnologyIconElement(spec.key, 16));

    const nameSpan = document.createElement('span');
    nameSpan.className = UI_CLASSES.techName;
    nameSpan.textContent = name;

    li.append(iconWrap, nameSpan);
    frag.appendChild(li);
  }

  list.replaceChildren(frag);
}

export function initTechnologyLists(): void {
  const lists = Array.from(document.querySelectorAll<HTMLUListElement>('[data-tech-project]'));
  if (!lists.length) return;

  fetchProjects()
    .then(({ projects }) => {
      for (const list of lists) {
        const project = projects.find(
          (item) => item.name.toLowerCase() === list.dataset.techProject?.toLowerCase(),
        );
        if (!project?.technologies?.length) continue;

        renderTechnologyList(list, project.technologies, list.dataset.locale || 'pt-BR');
      }
    })
    .catch(() => {
      // Keep static SSR technologies when the API is unavailable.
    });
}
