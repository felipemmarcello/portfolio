/**
 * Canonical CSS class names shared between SSR Astro components (`@ui`)
 * and safe client-side DOM hydration (`projects-client.ts`, zero `innerHTML`).
 */
export const UI_CLASSES = {
  // Typography & numbers
  mono: 'mono',
  num: 'ui-num',
  numMono: 'ui-num--mono',
  visuallyHidden: 'visually-hidden',

  // Links & actions
  actionLink: 'ui-action-link',
  actionLinkArrow: 'ui-action-link__arrow',
  actionLinkGithub: 'ui-action-link--github',

  // Status & chips
  statusTag: 'ui-status-tag',
  statusTagOk: 'ui-status-tag--ok',
  statusDot: 'ui-status-dot',
  langChipList: 'ui-lang-chip-list',
  langChip: 'ui-lang-chip',
  langChipPct: 'ui-lang-chip__pct',

  // Filters
  filterGroup: 'ui-filter-group',
  filterBtn: 'ui-filter-btn',
  filterCount: 'ui-filter-count',

  // Project card
  projectCard: 'ui-project-card',
  projectContent: 'ui-project-card__content',
  projectArt: 'ui-project-card__art',
  projectCopy: 'ui-project-card__copy',
  projectName: 'ui-project-card__name',
  projectSummary: 'ui-project-card__summary',
  projectLangs: 'ui-project-card__langs',
  projectActions: 'ui-project-card__actions',
  projectMeta: 'ui-project-card__meta',
} as const;
