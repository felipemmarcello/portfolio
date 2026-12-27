import { UI_CLASSES } from '@ui/contracts';
import { countLanguages, FALLBACK_PROJECTS } from '../data/fallback-projects';
import { fetchProjects } from './projects-api';
import type { AvailableLanguage, ProjectItem } from '../i18n/types';
import { createLanguageIconElement } from './language-icons';
import { alphabeticalLanguages, newestFirst } from './project-order';

interface LabelsConfig {
  locale: 'pt-br' | 'en';
  dateLocale: string;
  filterAll: string;
  statusLive: string;
  statusFallback: string;
  updatedLabel: string;
  emptyFilter: string;
}

function formatMonthYear(iso: string, dateLocale: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return new Intl.DateTimeFormat(dateLocale, {
    year: 'numeric',
    month: 'short',
  }).format(d);
}

function updateProjectCard(article: HTMLElement, project: ProjectItem, labels: LabelsConfig) {
  article.dataset.languages = project.languages.map((l) => l.name).join(',');
  const meta = article.querySelector('[data-project-meta]')!;
  meta.replaceChildren();
  const updatedSpan = document.createElement('span');
  updatedSpan.className = UI_CLASSES.visuallyHidden;
  updatedSpan.textContent = labels.updatedLabel + ': ';
  meta.append(updatedSpan, formatMonthYear(project.updated_at, labels.dateLocale));

  if (project.stars > 0) {
    const starSpan = document.createElement('span');
    starSpan.textContent = ` · ★ ${project.stars}`;
    meta.appendChild(starSpan);
  }

  const list = article.querySelector('[data-project-languages]')!;
  list.replaceChildren();
  for (const lang of project.languages) {
    const li = document.createElement('li');
    li.className = UI_CLASSES.langChip;
    li.title = lang.name;
    li.appendChild(createLanguageIconElement(lang.icon_key || lang.name, 20));

    const nameSpan = document.createElement('span');
    nameSpan.className = 'lang-name';
    nameSpan.textContent = lang.name;
    li.appendChild(nameSpan);

    const pctSpan = document.createElement('span');
    pctSpan.className = UI_CLASSES.langChipPct;
    pctSpan.textContent = `${lang.percentage.toLocaleString(labels.dateLocale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
    li.appendChild(pctSpan);

    list.appendChild(li);
  }
}

export function initProjectsBrowser(): void {
  const root = document.querySelector<HTMLElement>('[data-projects-browser]');
  if (!root) return;

  const labels: LabelsConfig = {
    locale: (root.dataset.locale as 'pt-br' | 'en') || 'pt-br',
    dateLocale: root.dataset.dateLocale || 'pt-BR',
    filterAll: root.dataset.filterAll || 'All',
    statusLive: root.dataset.statusLive || '',
    statusFallback: root.dataset.statusFallback || 'Fallback',
    updatedLabel: root.dataset.updatedLabel || 'Updated',
    emptyFilter: root.dataset.emptyFilter || 'No projects found.',
  };

  const filterBar = root.querySelector<HTMLElement>('[data-filter-bar]');
  const grid = root.querySelector<HTMLElement>('[data-projects-grid]');
  const statusTag = root.querySelector<HTMLElement>('[data-sync-status]');
  const statusText = root.querySelector<HTMLElement>('[data-sync-text]');
  const liveAnnouncer = root.querySelector<HTMLElement>('[data-filter-announcement]');

  if (!filterBar || !grid) return;

  let activeFilter = 'ALL';

  function applyFilter(langName: string): void {
    activeFilter = langName;
    const buttons = filterBar!.querySelectorAll<HTMLButtonElement>('[data-lang-filter]');
    for (const btn of buttons) {
      const pressed = btn.dataset.langFilter === activeFilter;
      btn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }

    const cards = grid!.querySelectorAll<HTMLElement>('[data-project-card]');
    let shown = 0;
    for (const card of cards) {
      const langs = (card.dataset.languages || '').split(',').filter(Boolean);
      const visible = activeFilter === 'ALL' || langs.includes(activeFilter);
      card.hidden = !visible;
      if (visible) shown += 1;
    }

    if (liveAnnouncer) {
      const label = activeFilter === 'ALL' ? labels.filterAll : activeFilter;
      liveAnnouncer.textContent =
        shown === 0
          ? labels.emptyFilter
          : labels.locale === 'pt-br'
            ? `Exibindo ${shown} de ${cards.length} projetos (${label}).`
            : `Showing ${shown} of ${cards.length} projects (${label}).`;
    }
  }

  function bindFilterButtons(): void {
    const buttons = filterBar!.querySelectorAll<HTMLButtonElement>('[data-lang-filter]');
    for (const btn of buttons) {
      if (btn.dataset.bound === 'true') continue;
      btn.dataset.bound = 'true';
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.langFilter || 'ALL');
      });
    }
  }

  function rebuildFilterBar(languages: AvailableLanguage[], totalCount: number): void {
    const frag = document.createDocumentFragment();

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = UI_CLASSES.filterBtn;
    allBtn.dataset.langFilter = 'ALL';
    allBtn.setAttribute('aria-pressed', activeFilter === 'ALL' ? 'true' : 'false');

    const allLabel = document.createElement('span');
    allLabel.textContent = labels.filterAll;
    const allCount = document.createElement('span');
    allCount.className = UI_CLASSES.filterCount;
    allCount.textContent = String(totalCount);
    allBtn.appendChild(allLabel);
    allBtn.appendChild(allCount);
    frag.appendChild(allBtn);

    for (const lang of alphabeticalLanguages(languages, labels.locale)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = UI_CLASSES.filterBtn;
      btn.dataset.langFilter = lang.name;
      btn.setAttribute('aria-pressed', activeFilter === lang.name ? 'true' : 'false');

      btn.appendChild(createLanguageIconElement(lang.icon_key || lang.name, 17));
      const nameSpan = document.createElement('span');
      nameSpan.textContent = lang.name;
      const countSpan = document.createElement('span');
      countSpan.className = UI_CLASSES.filterCount;
      countSpan.textContent = String(lang.count);

      btn.appendChild(nameSpan);
      btn.appendChild(countSpan);
      frag.appendChild(btn);
    }

    filterBar!.replaceChildren(frag);
    bindFilterButtons();
  }

  bindFilterButtons();

  // Refresh live repository & language metrics from the Rust Cloudflare Worker
  fetchProjects()
    .then((data) => {
      if (!Array.isArray(data.projects) || data.projects.length === 0) return;

      // Only catalogued projects have static detail pages.
      const live = new Map(data.projects.map((p) => [p.name.toLowerCase(), p]));
      const projects = FALLBACK_PROJECTS.projects.map((p) => live.get(p.name.toLowerCase()) ?? p);
      const cards = new Map(Array.from(grid.querySelectorAll<HTMLElement>('[data-project-card]'),
        (card) => [card.dataset.projectCard?.toLowerCase(), card] as const));
      for (const project of newestFirst(projects)) {
        const card = cards.get(project.name.toLowerCase());
        if (!card) continue;
        updateProjectCard(card, project, labels);
        grid.appendChild(card);
      }
      rebuildFilterBar(countLanguages(projects), projects.length);
      applyFilter(activeFilter);

      if (statusText && statusTag) {
        if (data.source === 'github_live') {
          if (labels.statusLive) {
            statusText.textContent = labels.statusLive;
            statusTag.classList.add(UI_CLASSES.statusTagOk);
          } else {
            statusTag.closest('.toolbar-status')?.remove();
          }
        } else {
          statusText.textContent = labels.statusFallback;
        }
      }
    })
    .catch(() => {
      if (statusText) {
        statusText.textContent = labels.statusFallback;
      }
    });
}
