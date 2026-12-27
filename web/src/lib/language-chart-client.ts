import { UI_CLASSES } from '@ui/contracts';
import { createLanguageIconElement } from './language-icons';
import { fetchProjects } from './projects-api';
import { languageSlices, type LanguageSlice } from '../ui/language-chart';

const SVG_NS = 'http://www.w3.org/2000/svg';

interface SliceMeta {
  name: string;
  iconKey: string;
  label: string;
}

function readSlicesFromDom(chart: HTMLElement): SliceMeta[] {
  const buttons = chart.querySelectorAll<HTMLButtonElement>('[data-chart-item]');
  return Array.from(buttons, (btn) => ({
    name: btn.dataset.language || '',
    iconKey: btn.dataset.langKey || 'code',
    label: btn.dataset.percentage || '',
  })).filter((s) => s.name.length > 0);
}

function renderCenter(chart: HTMLElement, slice: SliceMeta | undefined): void {
  const center = chart.querySelector<HTMLElement>('[data-chart-center]');
  if (!center || !slice) return;

  center.dataset.langKey = slice.iconKey;
  const iconSlot = center.querySelector<HTMLElement>('[data-chart-center-icon]');
  const valueSlot = center.querySelector<HTMLElement>('[data-chart-center-value]');
  const labelSlot = center.querySelector<HTMLElement>('[data-chart-center-label]');

  if (iconSlot) {
    iconSlot.replaceChildren(createLanguageIconElement(slice.iconKey, 22));
  }
  if (valueSlot) {
    valueSlot.textContent = slice.label;
  }
  if (labelSlot) {
    labelSlot.textContent = slice.name;
  }
}

function rebuildChartDom(chart: HTMLElement, slices: LanguageSlice[]): void {
  const slicesGroup = chart.querySelector<SVGGElement>('[data-chart-slices]');
  const legend = chart.querySelector<HTMLUListElement>('[data-chart-legend]');
  if (!slicesGroup || !legend || !slices.length) return;

  const arcs = document.createDocumentFragment();
  const rows = document.createDocumentFragment();

  for (const slice of slices) {
    const circle = document.createElementNS(SVG_NS, 'circle');
    circle.setAttribute('cx', '60');
    circle.setAttribute('cy', '60');
    circle.setAttribute('r', '46');
    circle.setAttribute('pathLength', '100');
    circle.setAttribute('transform', 'rotate(-90 60 60)');
    circle.setAttribute('class', UI_CLASSES.langChartSlice);
    circle.dataset.chartSlice = '';
    circle.dataset.language = slice.name;
    circle.dataset.langKey = slice.iconKey;
    circle.setAttribute('stroke-dasharray', slice.dash);
    circle.setAttribute('stroke-dashoffset', String(slice.offset));
    arcs.append(circle);

    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = UI_CLASSES.langChartItem;
    button.setAttribute('aria-pressed', 'false');
    button.dataset.chartItem = '';
    button.dataset.language = slice.name;
    button.dataset.langKey = slice.iconKey;
    button.dataset.percentage = slice.label;

    const head = document.createElement('span');
    head.className = UI_CLASSES.langChartItemHead;
    head.appendChild(createLanguageIconElement(slice.iconKey, 20));

    const nameSpan = document.createElement('span');
    nameSpan.className = UI_CLASSES.langChartItemName;
    nameSpan.textContent = slice.name;

    const pctSpan = document.createElement('span');
    pctSpan.className = UI_CLASSES.langChartItemPct;
    pctSpan.textContent = slice.label;

    head.append(nameSpan, pctSpan);
    button.append(head);
    li.appendChild(button);
    rows.append(li);
  }

  slicesGroup.replaceChildren(arcs);
  legend.replaceChildren(rows);
}

function attachChartInteractions(chart: HTMLElement): (slices?: SliceMeta[]) => void {
  let slices = readSlicesFromDom(chart);
  let pinned: string | null = null;
  let hovered: string | null = null;

  function applyVisualState(): void {
    const active = hovered ?? pinned;
    const isFiltering = active !== null;
    chart.dataset.hasActive = isFiltering ? 'true' : 'false';

    const circles = chart.querySelectorAll<SVGCircleElement>('[data-chart-slice]');
    for (const circle of circles) {
      const match = isFiltering && circle.dataset.language === active;
      circle.dataset.active = match ? 'true' : 'false';
    }

    const buttons = chart.querySelectorAll<HTMLButtonElement>('[data-chart-item]');
    for (const button of buttons) {
      const name = button.dataset.language || '';
      const isSelected = isFiltering && name === active;
      const isPinned = pinned !== null && name === pinned;
      button.dataset.active = isSelected ? 'true' : 'false';
      button.setAttribute('aria-pressed', isPinned ? 'true' : 'false');
    }

    const targetSlice =
      (active ? slices.find((s) => s.name === active) : undefined) ?? slices[0];
    renderCenter(chart, targetSlice);
  }

  function findLangFromTarget(target: EventTarget | null): string | null {
    if (!(target instanceof Element)) return null;
    const el = target.closest<HTMLElement | SVGElement>('[data-chart-slice], [data-chart-item]');
    return el?.dataset.language || null;
  }

  chart.addEventListener('pointerover', (event) => {
    if (event.pointerType === 'touch') return;
    const lang = findLangFromTarget(event.target);
    if (lang && lang !== hovered) {
      hovered = lang;
      applyVisualState();
    }
  });

  chart.addEventListener('pointerout', (event) => {
    if (event.pointerType === 'touch') return;
    const fromLang = findLangFromTarget(event.target);
    if (!fromLang) return;
    const nextLang = findLangFromTarget(event.relatedTarget);
    if (nextLang !== hovered) {
      hovered = nextLang;
      applyVisualState();
    }
  });

  chart.addEventListener('click', (event) => {
    const lang = findLangFromTarget(event.target);
    if (!lang) return;
    pinned = pinned === lang ? null : lang;
    hovered = null;
    applyVisualState();
  });

  chart.addEventListener('focusin', (event) => {
    const lang = findLangFromTarget(event.target);
    if (lang) {
      hovered = lang;
      applyVisualState();
    }
  });

  chart.addEventListener('focusout', (event) => {
    if (event.relatedTarget instanceof Node && chart.contains(event.relatedTarget)) {
      return;
    }
    hovered = null;
    applyVisualState();
  });

  chart.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && (pinned !== null || hovered !== null)) {
      pinned = null;
      hovered = null;
      applyVisualState();
    }
  });

  applyVisualState();

  return (nextSlices?: SliceMeta[]) => {
    slices = nextSlices ?? readSlicesFromDom(chart);
    if (pinned && !slices.some((s) => s.name === pinned)) {
      pinned = null;
    }
    if (hovered && !slices.some((s) => s.name === hovered)) {
      hovered = null;
    }
    applyVisualState();
  };
}

export function initLanguageCharts(): void {
  const charts = Array.from(document.querySelectorAll<HTMLElement>('[data-chart-project]'));
  if (!charts.length) return;

  const updaters = new Map<HTMLElement, (slices?: SliceMeta[]) => void>();
  for (const chart of charts) {
    if (chart.dataset.chartBound === 'true') continue;
    chart.dataset.chartBound = 'true';
    updaters.set(chart, attachChartInteractions(chart));
  }

  fetchProjects()
    .then(({ projects }) => {
      for (const chart of charts) {
        const project = projects.find(
          (item) => item.name.toLowerCase() === chart.dataset.chartProject?.toLowerCase(),
        );
        if (!project?.languages.length) continue;

        const slices = languageSlices(project.languages, chart.dataset.locale || 'pt-BR');
        if (!slices.length) continue;

        rebuildChartDom(chart, slices);
        updaters.get(chart)?.(
          slices.map((s) => ({ name: s.name, iconKey: s.iconKey, label: s.label })),
        );
      }
    })
    .catch(() => {
      // Keep the static chart when the API is unavailable.
    });
}
