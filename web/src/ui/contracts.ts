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
  langChipPct: 'ui-lang-chip__pct ui-num',

  // Filters
  filterGroup: 'ui-filter-group',
  filterBtn: 'ui-filter-btn',
  filterCount: 'ui-filter-count ui-num',

  // Project card
  projectCard: 'ui-project-card',
  projectContent: 'ui-project-card__content',
  projectArt: 'ui-project-card__art',
  projectCopy: 'ui-project-card__copy',
  projectName: 'ui-project-card__name',
  projectSummary: 'ui-project-card__summary',
  projectLangs: 'ui-project-card__langs',
  projectMeta: 'ui-project-card__meta ui-num--mono',

  // Language chart
  langChart: 'ui-language-chart',
  langChartBody: 'ui-language-chart__body',
  langChartStage: 'ui-language-chart__stage',
  langChartRing: 'ui-language-chart__ring',
  langChartTrack: 'ui-language-chart__track',
  langChartSlice: 'ui-language-chart__slice',
  langChartCenter: 'ui-language-chart__center',
  langChartCenterIcon: 'ui-language-chart__center-icon',
  langChartCenterValue: 'ui-language-chart__center-value ui-num--mono',
  langChartCenterLabel: 'ui-language-chart__center-label',
  langChartLegend: 'ui-language-chart__legend',
  langChartItem: 'ui-language-chart__item',
  langChartItemHead: 'ui-language-chart__item-head',
  langChartItemName: 'ui-language-chart__item-name',
  langChartItemPct: 'ui-language-chart__item-pct ui-num--mono',

  // Technology list
  techList: 'ui-tech-list',
  techItem: 'ui-tech-item',
  techIconWrap: 'ui-tech-item__icon',
  techName: 'ui-tech-item__name',

  // Project gallery & lightbox
  gallery: 'ui-gallery',
  galleryGrid: 'ui-gallery__grid',
  galleryTrigger: 'ui-gallery__trigger',
  galleryDialog: 'ui-gallery__dialog',
  galleryDialogFrame: 'ui-gallery__dialog-frame',
  galleryDialogHead: 'ui-gallery__dialog-head',
  galleryDialogCaption: 'ui-gallery__dialog-caption',
  galleryDialogStage: 'ui-gallery__dialog-stage',
  galleryDialogImage: 'ui-gallery__dialog-image',
  galleryDialogActions: 'ui-gallery__dialog-actions',
} as const;
