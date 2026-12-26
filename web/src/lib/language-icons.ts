export interface IconShape {
  tag: 'path' | 'rect' | 'circle' | 'polygon' | 'polyline' | 'line';
  attrs: Record<string, string>;
}

export interface LanguageIconSpec {
  key: string;
  label: string;
  color: string;
  shapes: IconShape[];
}

/**
 * Self-hosted vector icon specs for programming languages (zero external CDN, strict CSP safe).
 * Used both in static Astro rendering and safe DOM `createElementNS` client updates (zero innerHTML).
 */
export const LANGUAGE_ICONS: Record<string, LanguageIconSpec> = {
  javascript: {
    key: 'javascript',
    label: 'JavaScript',
    color: '#9A7B16',
    shapes: [
      { tag: 'rect', attrs: { x: '2.5', y: '2.5', width: '19', height: '19', rx: '2', stroke: 'currentColor', 'stroke-width': '1.75', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M10.5 9.5V16.2C10.5 17.5 9.6 18.2 8.4 18.2C7.4 18.2 6.8 17.7 6.4 17', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M17.4 11C17 10.1 16.2 9.6 15.1 9.6C13.9 9.6 13.1 10.3 13.1 11.3C13.1 12.4 13.9 12.9 15.3 13.5C16.8 14.1 17.7 14.8 17.7 16.1C17.7 17.4 16.6 18.2 15.1 18.2C13.8 18.2 12.9 17.6 12.4 16.6', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', fill: 'none' } },
    ],
  },
  typescript: {
    key: 'typescript',
    label: 'TypeScript',
    color: '#24578A',
    shapes: [
      { tag: 'rect', attrs: { x: '2.5', y: '2.5', width: '19', height: '19', rx: '2', stroke: 'currentColor', 'stroke-width': '1.75', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M6 10H11.6M8.8 10V18', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M17.8 11.2C17.4 10.4 16.6 10 15.6 10C14.4 10 13.6 10.6 13.6 11.6C13.6 12.6 14.4 13.1 15.7 13.6C17.1 14.2 17.9 14.8 17.9 16.1C17.9 17.4 16.9 18.1 15.5 18.1C14.3 18.1 13.5 17.6 13 16.7', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', fill: 'none' } },
    ],
  },
  html: {
    key: 'html',
    label: 'HTML',
    color: '#B8431B',
    shapes: [
      { tag: 'path', attrs: { d: 'M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M15.8 7.5H8.5L8.9 11.5H15.3L14.8 16L12 16.9L9.2 16L9 14', stroke: 'currentColor', 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
    ],
  },
  css: {
    key: 'css',
    label: 'CSS',
    color: '#34548A',
    shapes: [
      { tag: 'path', attrs: { d: 'M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M8.2 7.6H15.8L15.1 11.5H9.4M15.1 11.5L14.7 15.9L12 16.8L9.3 15.9L9.1 14.2', stroke: 'currentColor', 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
    ],
  },
  java: {
    key: 'java',
    label: 'Java',
    color: '#9E3B24',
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
    color: '#2E5B88',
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
    color: '#8F3D1E',
    shapes: [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '7.2', stroke: 'currentColor', 'stroke-width': '1.75', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M12 2.5V4.8M12 19.2V21.5M2.5 12H4.8M19.2 12H21.5M5.3 5.3L6.9 6.9M17.1 17.1L18.7 18.7M18.7 5.3L17.1 6.9M6.9 17.1L5.3 18.7', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round' } },
      { tag: 'path', attrs: { d: 'M9.5 15.2V8.8H12.7C13.9 8.8 14.7 9.5 14.7 10.6C14.7 11.7 13.9 12.3 12.7 12.3H9.5M12.6 12.3L14.8 15.2', stroke: 'currentColor', 'stroke-width': '1.65', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
    ],
  },
  astro: {
    key: 'astro',
    label: 'Astro',
    color: '#A63D1F',
    shapes: [
      { tag: 'path', attrs: { d: 'M5.2 16.8L9.6 4.5H14.4L18.8 16.8L15.4 15.6L12 7.2L8.6 15.6L5.2 16.8Z', stroke: 'currentColor', 'stroke-width': '1.65', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M9.5 17.4C10.1 19.2 11.5 20.4 13.6 20.5C12.6 19.5 12.4 18.3 12.8 17.4', stroke: 'currentColor', 'stroke-width': '1.65', 'stroke-linecap': 'round', fill: 'none' } },
    ],
  },
  sql: {
    key: 'sql',
    label: 'SQL',
    color: '#2B6B63',
    shapes: [
      { tag: 'path', attrs: { d: 'M5 7C5 5.3 8.1 4 12 4C15.9 4 19 5.3 19 7C19 8.7 15.9 10 12 10C8.1 10 5 8.7 5 7Z', stroke: 'currentColor', 'stroke-width': '1.7', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M5 7V17C5 18.7 8.1 20 12 20C15.9 20 19 18.7 19 17V7', stroke: 'currentColor', 'stroke-width': '1.7', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M5 12C5 13.7 8.1 15 12 15C15.9 15 19 13.7 19 12', stroke: 'currentColor', 'stroke-width': '1.7', fill: 'none' } },
    ],
  },
  shell: {
    key: 'shell',
    label: 'Shell',
    color: '#2E5F3E',
    shapes: [
      { tag: 'rect', attrs: { x: '2.5', y: '4', width: '19', height: '16', rx: '2', stroke: 'currentColor', 'stroke-width': '1.75', fill: 'none' } },
      { tag: 'polyline', attrs: { points: '6.8 9.2 10.2 12 6.8 14.8', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'line', attrs: { x1: '12.2', y1: '14.8', x2: '17.2', y2: '14.8', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round' } },
    ],
  },
  c: {
    key: 'c',
    label: 'C',
    color: '#4B5563',
    shapes: [
      { tag: 'polygon', attrs: { points: '12 2.5 20.2 7.2 20.2 16.8 12 21.5 3.8 16.8 3.8 7.2', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M15.2 9.5C14.4 8.5 13.3 8 12 8C9.7 8 8 9.8 8 12C8 14.2 9.7 16 12 16C13.3 16 14.4 15.5 15.2 14.5', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', fill: 'none' } },
    ],
  },
  cpp: {
    key: 'cpp',
    label: 'C++',
    color: '#28507A',
    shapes: [
      { tag: 'polygon', attrs: { points: '12 2.5 20.2 7.2 20.2 16.8 12 21.5 3.8 16.8 3.8 7.2', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M12.2 9.6C11.6 8.8 10.8 8.4 9.8 8.4C8.1 8.4 6.8 10 6.8 12C6.8 14 8.1 15.6 9.8 15.6C10.8 15.6 11.6 15.2 12.2 14.4', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M13.8 12H16.4M15.1 10.7V13.3M17.2 12H19M18.1 11.1V12.9', stroke: 'currentColor', 'stroke-width': '1.5', 'stroke-linecap': 'round' } },
    ],
  },
  csharp: {
    key: 'csharp',
    label: 'C#',
    color: '#4A3B8C',
    shapes: [
      { tag: 'polygon', attrs: { points: '12 2.5 20.2 7.2 20.2 16.8 12 21.5 3.8 16.8 3.8 7.2', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M12.2 9.5C11.6 8.7 10.8 8.3 9.8 8.3C8.1 8.3 6.8 9.9 6.8 12C6.8 14.1 8.1 15.7 9.8 15.7C10.8 15.7 11.6 15.3 12.2 14.5', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M14.8 9.8L14.2 14.2M17.2 9.8L16.6 14.2M13.6 11.2H17.8M13.4 13H17.6', stroke: 'currentColor', 'stroke-width': '1.4', 'stroke-linecap': 'round' } },
    ],
  },
  docker: {
    key: 'docker',
    label: 'Docker',
    color: '#1F628E',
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
    color: '#1F6F82',
    shapes: [
      { tag: 'path', attrs: { d: 'M11.5 9.2C10.8 8.3 9.7 7.8 8.4 7.8C6 7.8 4.2 9.7 4.2 12C4.2 14.3 6 16.2 8.4 16.2C10.6 16.2 12.1 14.7 12.1 12.5H8.8', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'circle', attrs: { cx: '16.8', cy: '12', r: '3.6', stroke: 'currentColor', 'stroke-width': '1.75', fill: 'none' } },
    ],
  },
  code: {
    key: 'code',
    label: 'Code',
    color: '#4F4D46',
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
  if (normalized === 'bash' || normalized === 'powershell') return LANGUAGE_ICONS.shell;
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
  svg.style.color = spec.color;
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
