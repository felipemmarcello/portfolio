export interface IconShape {
  tag: 'path' | 'rect' | 'circle' | 'ellipse' | 'polygon' | 'polyline' | 'line';
  attrs: Record<string, string>;
}

export interface LanguageIconSpec {
  key: string;
  label: string;
  color: string;
  token: string;
  shapes: IconShape[];
}

/**
 * Self-hosted vector icon specs for programming languages (zero external CDN, strict CSP safe).
 * Predominant colors mirror `--lang-*` in `web/src/ui/styles/tokens.css` so icons and charts
 * always share the exact same single source of truth.
 */
export const LANGUAGE_ICONS: Record<string, LanguageIconSpec> = {
  javascript: {
    key: 'javascript',
    label: 'JavaScript',
    color: '#BD8A00',
    token: '--lang-javascript',
    shapes: [
      { tag: 'rect', attrs: { x: '2', y: '2', width: '20', height: '20', rx: '3.5', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M11 11.2V17.4C11 18.7 10.1 19.4 8.8 19.4C7.7 19.4 7 18.9 6.6 18.1', stroke: 'var(--ink-primary)', 'stroke-width': '2', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M18.6 12.8C18.2 11.9 17.3 11.3 16.1 11.3C14.8 11.3 13.9 12 13.9 13.1C13.9 14.2 14.8 14.7 16.3 15.2C17.8 15.8 18.7 16.4 18.7 17.6C18.7 18.8 17.6 19.4 16.1 19.4C14.8 19.4 13.9 18.9 13.4 18', stroke: 'var(--ink-primary)', 'stroke-width': '1.95', 'stroke-linecap': 'round', fill: 'none' } },
    ],
  },
  typescript: {
    key: 'typescript',
    label: 'TypeScript',
    color: '#3178C6',
    token: '--lang-typescript',
    shapes: [
      { tag: 'rect', attrs: { x: '2', y: '2', width: '20', height: '20', rx: '3.5', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M6 11.4H12.2M9.1 11.4V18.8', stroke: 'var(--ink-on-dark)', 'stroke-width': '2', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M18.6 12.8C18.2 11.9 17.3 11.3 16.1 11.3C14.8 11.3 13.9 12 13.9 13.1C13.9 14.2 14.8 14.7 16.3 15.2C17.8 15.8 18.7 16.4 18.7 17.6C18.7 18.8 17.6 19.4 16.1 19.4C14.8 19.4 13.9 18.9 13.4 18', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.95', 'stroke-linecap': 'round', fill: 'none' } },
    ],
  },
  html: {
    key: 'html',
    label: 'HTML',
    color: '#E34F26',
    token: '--lang-html',
    shapes: [
      { tag: 'path', attrs: { d: 'M3.5 2.5L5.1 19.4L12 21.5L18.9 19.4L20.5 2.5H3.5Z', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M16.4 6.8H7.8L8.3 11.4H15.8L15.2 16.3L12 17.3L8.8 16.3L8.6 14.1', stroke: 'var(--ink-on-dark)', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
    ],
  },
  css: {
    key: 'css',
    label: 'CSS',
    color: '#663399',
    token: '--lang-css',
    shapes: [
      { tag: 'rect', attrs: { x: '2', y: '2', width: '20', height: '20', rx: '3.5', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M8.5 13.4C8.1 12.6 7.4 12.2 6.6 12.2C5.2 12.2 4.3 13.4 4.3 15.2C4.3 17 5.2 18.2 6.6 18.2C7.4 18.2 8.1 17.8 8.5 17', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.75', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M13.6 13.1C13.3 12.5 12.7 12.2 11.9 12.2C11 12.2 10.3 12.7 10.3 13.5C10.3 14.3 10.9 14.7 12 15.1C13.1 15.5 13.8 15.9 13.8 16.8C13.8 17.7 13 18.2 11.9 18.2C11 18.2 10.4 17.8 10 17.1', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.7', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M19.1 13.1C18.8 12.5 18.2 12.2 17.4 12.2C16.5 12.2 15.8 12.7 15.8 13.5C15.8 14.3 16.4 14.7 17.5 15.1C18.6 15.5 19.3 15.9 19.3 16.8C19.3 17.7 18.5 18.2 17.4 18.2C16.5 18.2 15.9 17.8 15.5 17.1', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.7', 'stroke-linecap': 'round', fill: 'none' } },
    ],
  },
  java: {
    key: 'java',
    label: 'Java',
    color: '#B73E26',
    token: '--lang-java',
    shapes: [
      { tag: 'path', attrs: { d: 'M6 11H15.5V15C15.5 17.5 13.5 19.2 10.75 19.2C8 19.2 6 17.5 6 15V11Z', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M15.5 12H17.5C18.7 12 19.5 12.8 19.5 14C19.5 15.2 18.7 16 17.5 16H15.5', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M9 8.2C9 6.8 10.6 6.4 10.6 5M12.6 8.2C12.6 6.8 14.2 6.4 14.2 5', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'line', attrs: { x1: '5', y1: '21.2', x2: '17', y2: '21.2', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round' } },
    ],
  },
  python: {
    key: 'python',
    label: 'Python',
    color: '#3776AB',
    token: '--lang-python',
    shapes: [
      { tag: 'path', attrs: { d: 'M12 3.5H8.8C7.1 3.5 6.2 4.4 6.2 6V8.5H12V9.5H5.8C4.2 9.5 3.2 10.6 3.2 12.4V14.2C3.2 15.8 4.2 16.8 5.8 16.8H7.5V14.5C7.5 13 8.6 11.9 10.2 11.9H14.5C15.8 11.9 16.8 10.9 16.8 9.6V6C16.8 4.4 15.6 3.5 12 3.5Z', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M12 20.5H15.2C16.9 20.5 17.8 19.6 17.8 18V15.5H12V14.5H18.2C19.8 14.5 20.8 13.4 20.8 11.6V9.8C20.8 8.2 19.8 7.2 18.2 7.2H16.5', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'circle', attrs: { cx: '9.2', cy: '6.1', r: '0.9', fill: 'currentColor' } },
      { tag: 'circle', attrs: { cx: '14.8', cy: '17.9', r: '0.9', fill: 'currentColor' } },
    ],
  },
  rust: {
    key: 'rust',
    label: 'Rust',
    color: '#3D3532',
    token: '--lang-rust',
    shapes: [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '7.4', stroke: 'currentColor', 'stroke-width': '2.1', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M12 2.2V4.6M12 19.4V21.8M2.2 12H4.6M19.4 12H21.8M5.1 5.1L6.8 6.8M17.2 17.2L18.9 18.9M18.9 5.1L17.2 6.8M6.8 17.2L5.1 18.9', stroke: 'currentColor', 'stroke-width': '2.1', 'stroke-linecap': 'round' } },
      { tag: 'path', attrs: { d: 'M9.4 15.6V8.4H12.7C14 8.4 14.9 9.2 14.9 10.4C14.9 11.6 14 12.3 12.7 12.3H9.4M12.5 12.3L15 15.6', stroke: 'currentColor', 'stroke-width': '1.9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
    ],
  },
  astro: {
    key: 'astro',
    label: 'Astro',
    color: '#E85000',
    token: '--lang-astro',
    shapes: [
      { tag: 'path', attrs: { d: 'M4.6 16.9L9.1 3.5H14.9L19.4 16.9L15.7 15.5L12 5.9L8.3 15.5L4.6 16.9Z', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M9.1 17.3C9.6 19.6 11.4 21.1 14 21.2C12.9 20.1 12.6 18.8 13.1 17.6C11.9 18.2 10.3 18.1 9.1 17.3Z', fill: 'currentColor' } },
    ],
  },
  sql: {
    key: 'sql',
    label: 'SQL',
    color: '#0F766E',
    token: '--lang-sql',
    shapes: [
      { tag: 'path', attrs: { d: 'M5 7C5 5.3 8.1 4 12 4C15.9 4 19 5.3 19 7C19 8.7 15.9 10 12 10C8.1 10 5 8.7 5 7Z', stroke: 'currentColor', 'stroke-width': '1.7', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M5 7V17C5 18.7 8.1 20 12 20C15.9 20 19 18.7 19 17V7', stroke: 'currentColor', 'stroke-width': '1.7', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M5 12C5 13.7 8.1 15 12 15C15.9 15 19 13.7 19 12', stroke: 'currentColor', 'stroke-width': '1.7', fill: 'none' } },
    ],
  },
  powershell: {
    key: 'powershell',
    label: 'PowerShell',
    color: '#0F3A68',
    token: '--lang-powershell',
    shapes: [
      { tag: 'path', attrs: { d: 'M5.2 4H19.8C20.9 4 21.6 5 21.3 6L18.8 18C18.6 19.1 17.6 20 16.5 20H4.2C3.1 20 2.4 19 2.7 18L5.2 6C5.4 4.9 4.2 4 5.2 4Z', fill: 'currentColor' } },
      { tag: 'polyline', attrs: { points: '7.6 9.2 11.4 12 7.6 14.8', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'line', attrs: { x1: '12.6', y1: '14.8', x2: '16.8', y2: '14.8', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.9', 'stroke-linecap': 'round' } },
    ],
  },
  shell: {
    key: 'shell',
    label: 'Shell',
    color: '#2E7D32',
    token: '--lang-shell',
    shapes: [
      { tag: 'rect', attrs: { x: '2', y: '3.5', width: '20', height: '17', rx: '3', fill: 'currentColor' } },
      { tag: 'polyline', attrs: { points: '6.8 9.2 10.4 12 6.8 14.8', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'line', attrs: { x1: '12.2', y1: '14.8', x2: '17.2', y2: '14.8', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.9', 'stroke-linecap': 'round' } },
    ],
  },
  c: {
    key: 'c',
    label: 'C',
    color: '#4B5563',
    token: '--lang-c',
    shapes: [
      { tag: 'polygon', attrs: { points: '12 2.5 20.2 7.2 20.2 16.8 12 21.5 3.8 16.8 3.8 7.2', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M15.2 9.5C14.4 8.5 13.3 8 12 8C9.7 8 8 9.8 8 12C8 14.2 9.7 16 12 16C13.3 16 14.4 15.5 15.2 14.5', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', fill: 'none' } },
    ],
  },
  cpp: {
    key: 'cpp',
    label: 'C++',
    color: '#00599C',
    token: '--lang-cpp',
    shapes: [
      { tag: 'polygon', attrs: { points: '12 2.5 20.2 7.2 20.2 16.8 12 21.5 3.8 16.8 3.8 7.2', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M12.2 9.6C11.6 8.8 10.8 8.4 9.8 8.4C8.1 8.4 6.8 10 6.8 12C6.8 14 8.1 15.6 9.8 15.6C10.8 15.6 11.6 15.2 12.2 14.4', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M13.8 12H16.4M15.1 10.7V13.3M17.2 12H19M18.1 11.1V12.9', stroke: 'currentColor', 'stroke-width': '1.5', 'stroke-linecap': 'round' } },
    ],
  },
  csharp: {
    key: 'csharp',
    label: 'C#',
    color: '#512BD4',
    token: '--lang-csharp',
    shapes: [
      { tag: 'polygon', attrs: { points: '12 2.5 20.2 7.2 20.2 16.8 12 21.5 3.8 16.8 3.8 7.2', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M12.2 9.5C11.6 8.7 10.8 8.3 9.8 8.3C8.1 8.3 6.8 9.9 6.8 12C6.8 14.1 8.1 15.7 9.8 15.7C10.8 15.7 11.6 15.3 12.2 14.5', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M14.8 9.8L14.2 14.2M17.2 9.8L16.6 14.2M13.6 11.2H17.8M13.4 13H17.6', stroke: 'currentColor', 'stroke-width': '1.4', 'stroke-linecap': 'round' } },
    ],
  },
  docker: {
    key: 'docker',
    label: 'Docker',
    color: '#1D78C4',
    token: '--lang-docker',
    shapes: [
      { tag: 'rect', attrs: { x: '4', y: '10', width: '3.5', height: '3.5', stroke: 'currentColor', 'stroke-width': '1.5', fill: 'none' } },
      { tag: 'rect', attrs: { x: '8.5', y: '10', width: '3.5', height: '3.5', stroke: 'currentColor', 'stroke-width': '1.5', fill: 'none' } },
      { tag: 'rect', attrs: { x: '13', y: '10', width: '3.5', height: '3.5', stroke: 'currentColor', 'stroke-width': '1.5', fill: 'none' } },
      { tag: 'rect', attrs: { x: '8.5', y: '5.5', width: '3.5', height: '3.5', stroke: 'currentColor', 'stroke-width': '1.5', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M3 15H20.5C20 18 17.5 19.8 12 19.8C6.5 19.8 3.5 18 3 15Z', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linejoin': 'round', fill: 'none' } },
    ],
  },
  go: {
    key: 'go',
    label: 'Go',
    color: '#0086A8',
    token: '--lang-go',
    shapes: [
      { tag: 'path', attrs: { d: 'M11.5 9.2C10.8 8.3 9.7 7.8 8.4 7.8C6 7.8 4.2 9.7 4.2 12C4.2 14.3 6 16.2 8.4 16.2C10.6 16.2 12.1 14.7 12.1 12.5H8.8', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'circle', attrs: { cx: '16.8', cy: '12', r: '3.6', stroke: 'currentColor', 'stroke-width': '1.75', fill: 'none' } },
    ],
  },
  code: {
    key: 'code',
    label: 'Code',
    color: '#50596B',
    token: '--lang-code',
    shapes: [
      { tag: 'polyline', attrs: { points: '8.5 7.5 3.5 12 8.5 16.5', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'polyline', attrs: { points: '15.5 7.5 20.5 12 15.5 16.5', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'line', attrs: { x1: '13.5', y1: '5.5', x2: '10.5', y2: '18.5', stroke: 'currentColor', 'stroke-width': '1.65', 'stroke-linecap': 'round' } },
    ],
  },
};

export function resolveLanguageIcon(keyOrName: string): LanguageIconSpec {
  const normalized = keyOrName.trim().toLowerCase();
  if (LANGUAGE_ICONS[normalized]) {
    return LANGUAGE_ICONS[normalized];
  }
  if (normalized === 'scss' || normalized === 'sass') return LANGUAGE_ICONS.css;
  if (normalized === 'c++') return LANGUAGE_ICONS.cpp;
  if (normalized === 'c#') return LANGUAGE_ICONS.csharp;
  if (normalized === 'powershell') return LANGUAGE_ICONS.powershell;
  if (normalized === 'bash' || normalized === 'sh' || normalized === 'zsh') return LANGUAGE_ICONS.shell;
  if (normalized === 'plpgsql' || normalized === 'tsql') return LANGUAGE_ICONS.sql;
  if (normalized === 'dockerfile') return LANGUAGE_ICONS.docker;
  return LANGUAGE_ICONS.code;
}

/**
 * Creates a safe inline `<svg>` element via DOM `createElementNS` (never uses innerHTML).
 */
export function createLanguageIconElement(keyOrName: string, size = 15): SVGSVGElement {
  const spec = resolveLanguageIcon(keyOrName);
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.style.color = `var(${spec.token}, ${spec.color})`;
  svg.style.flexShrink = '0';

  for (const shape of spec.shapes) {
    const el = document.createElementNS(svgNS, shape.tag);
    for (const [attr, val] of Object.entries(shape.attrs)) {
      el.setAttribute(attr, val);
    }
    svg.appendChild(el);
  }
  return svg;
}
