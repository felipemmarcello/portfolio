import { projectPresentation } from '../data/project-summaries';
import { createLanguageIconElement } from './language-icons';
import { newestFirst } from './project-order';
import type { AvailableLanguage, ProjectItem, ProjectsApiResponse } from '../i18n/types';

interface LabelsConfig {
  locale: 'pt-br' | 'en';
  dateLocale: string;
  filterAll: string;
  statusLive: string;
  statusFallback: string;
  openRepo: string;
  openDemo: string;
  updatedLabel: string;
  emptyFilter: string;
}

function isSafeHttpsUrl(raw: string | null | undefined): raw is string {
  if (!raw || typeof raw !== 'string') return false;
  try {
    const u = new URL(raw);
    return u.protocol === 'https:';
  } catch {
    return false;
  }
}

function formatMonthYear(iso: string, dateLocale: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return new Intl.DateTimeFormat(dateLocale, {
    year: 'numeric',
    month: 'short',
  }).format(d);
}

function buildProjectCard(
  project: ProjectItem,
  labels: LabelsConfig,
): HTMLElement {
  const article = document.createElement('article');
  article.className = 'project-card';
  article.dataset.projectCard = project.name;
  article.dataset.languages = project.languages.map((l) => l.name).join(',');

  const meta = document.createElement('div');
  meta.className = 'project-meta mono';
  const updatedSpan = document.createElement('span');
  updatedSpan.className = 'visually-hidden';
  updatedSpan.textContent = labels.updatedLabel + ': ';
  meta.append(updatedSpan, formatMonthYear(project.updated_at, labels.dateLocale));

  if (project.stars > 0) {
    const starSpan = document.createElement('span');
    starSpan.textContent = ` · ★ ${project.stars}`;
    meta.appendChild(starSpan);
  }

  const card = projectPresentation(project, labels.locale);
  const content = document.createElement('div');
  content.className = 'project-content';
  const art = document.createElement('img');
  art.className = 'project-art';
  art.src = card.image;
  art.alt = '';
  art.width = art.height = 180;
  content.appendChild(art);
  const copy = document.createElement('div');
  copy.className = 'project-copy';
  content.appendChild(copy);
  article.appendChild(content);

  const heading = document.createElement('h3');
  heading.className = 'project-name';
  if (isSafeHttpsUrl(project.html_url)) {
    const link = document.createElement('a');
    link.href = project.html_url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${card.title} — ${labels.openRepo}`);
    link.textContent = card.title;
    heading.appendChild(link);
  } else {
    heading.textContent = card.title;
  }
  copy.appendChild(heading);

  // Summary
  const summary = document.createElement('p');
  summary.className = 'project-summary';
  summary.textContent = card.summary;
  copy.appendChild(summary);

  // Language chips with self-hosted SVG icons (DOM createElementNS, zero innerHTML)
  if (project.languages.length > 0) {
    const langsWrap = document.createElement('div');
    langsWrap.className = 'project-langs';

    const list = document.createElement('ul');
    list.className = 'lang-chip-list';
    for (const lang of project.languages) {
      const li = document.createElement('li');
      li.className = 'lang-chip';
      li.title = lang.name;
      li.appendChild(createLanguageIconElement(lang.icon_key || lang.name, 22));

      const nameSpan = document.createElement('span');
      nameSpan.className = 'lang-name';
      nameSpan.textContent = lang.name;
      li.appendChild(nameSpan);

      const pctSpan = document.createElement('span');
      pctSpan.className = 'lang-chip-pct';
      pctSpan.textContent = `${lang.percentage.toLocaleString(labels.dateLocale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
      li.appendChild(pctSpan);

      list.appendChild(li);
    }
    langsWrap.appendChild(list);
    copy.appendChild(langsWrap);
  }

  // Actions
  const actions = document.createElement('div');
  actions.className = 'project-actions';
  if (isSafeHttpsUrl(project.html_url)) {
    const repoLink = document.createElement('a');
    repoLink.href = project.html_url;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'inline-action project-github';
    repoLink.setAttribute('aria-label', `${labels.openRepo}: ${card.title}`);

    const textSpan = document.createElement('span');
    textSpan.textContent = 'GitHub';
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    repoLink.appendChild(textSpan);
    repoLink.appendChild(arrow);
    actions.appendChild(repoLink);
  }
  if (isSafeHttpsUrl(project.homepage)) {
    const demoLink = document.createElement('a');
    demoLink.href = project.homepage;
    demoLink.target = '_blank';
    demoLink.rel = 'noopener noreferrer';
    demoLink.className = 'inline-action';
    demoLink.setAttribute('aria-label', `${labels.openDemo}: ${card.title}`);

    const textSpan = document.createElement('span');
    textSpan.textContent = labels.openDemo;
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    demoLink.appendChild(textSpan);
    demoLink.appendChild(arrow);
    actions.appendChild(demoLink);
  }
  actions.appendChild(meta);
  article.appendChild(actions);

  return article;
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
    openRepo: root.dataset.openRepo || 'GitHub',
    openDemo: root.dataset.openDemo || 'Live',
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
    allBtn.className = 'filter-btn mono';
    allBtn.dataset.langFilter = 'ALL';
    allBtn.setAttribute('aria-pressed', activeFilter === 'ALL' ? 'true' : 'false');

    const allLabel = document.createElement('span');
    allLabel.textContent = labels.filterAll;
    const allCount = document.createElement('span');
    allCount.className = 'filter-count';
    allCount.textContent = String(totalCount);
    allBtn.appendChild(allLabel);
    allBtn.appendChild(allCount);
    frag.appendChild(allBtn);

    for (const lang of languages) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn mono';
      btn.dataset.langFilter = lang.name;
      btn.setAttribute('aria-pressed', activeFilter === lang.name ? 'true' : 'false');

      btn.appendChild(createLanguageIconElement(lang.icon_key || lang.name, 14));
      const nameSpan = document.createElement('span');
      nameSpan.textContent = lang.name;
      const countSpan = document.createElement('span');
      countSpan.className = 'filter-count';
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
  fetch('/api/github/projects?v=2', {
    method: 'GET',
    credentials: 'same-origin',
    headers: { Accept: 'application/json' },
  })
    .then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as ProjectsApiResponse;
    })
    .then((data) => {
      if (!Array.isArray(data.projects) || data.projects.length === 0) return;

      const frag = document.createDocumentFragment();
      for (const project of newestFirst(data.projects)) {
        frag.appendChild(buildProjectCard(project, labels));
      }
      grid.replaceChildren(frag);

      if (Array.isArray(data.available_languages)) {
        rebuildFilterBar(data.available_languages, data.projects.length);
      }
      applyFilter(activeFilter);

      if (statusText && statusTag) {
        if (data.source === 'github_live') {
          if (labels.statusLive) {
            statusText.textContent = labels.statusLive;
            statusTag.classList.add('status-tag--ok');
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
