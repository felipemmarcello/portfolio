import type { IconShape } from './language-icons';

export interface TechnologyIconSpec {
  key: string;
  label: string;
  color: string;
  token: string;
  shapes: IconShape[];
}

/**
 * Self-hosted vector icon specs for frameworks, build tools, and platforms
 * (zero external CDN, strict CSP safe). Predominant colors mirror `--tech-*`
 * in `web/src/ui/styles/tokens.css`.
 */
export const TECHNOLOGY_ICONS: Record<string, TechnologyIconSpec> = {
  react: {
    key: 'react',
    label: 'React',
    color: '#087EA4',
    token: '--tech-react',
    shapes: [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '2.1', fill: 'currentColor' } },
      { tag: 'ellipse', attrs: { cx: '12', cy: '12', rx: '9.8', ry: '3.9', stroke: 'currentColor', 'stroke-width': '1.6', fill: 'none' } },
      { tag: 'ellipse', attrs: { cx: '12', cy: '12', rx: '9.8', ry: '3.9', stroke: 'currentColor', 'stroke-width': '1.6', fill: 'none', transform: 'rotate(60 12 12)' } },
      { tag: 'ellipse', attrs: { cx: '12', cy: '12', rx: '9.8', ry: '3.9', stroke: 'currentColor', 'stroke-width': '1.6', fill: 'none', transform: 'rotate(-60 12 12)' } },
    ],
  },
  vite: {
    key: 'vite',
    label: 'Vite',
    color: '#646CFF',
    token: '--tech-vite',
    shapes: [
      { tag: 'path', attrs: { d: 'M21 5.1L12.6 20.4C12.3 20.9 11.7 20.9 11.4 20.4L3 5.1C2.7 4.5 3.2 3.8 3.9 4L12 5.4L20.1 4C20.8 3.8 21.3 4.5 21 5.1Z', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M15.4 2.6L9.6 3.7L8.8 11.2L11.8 10.4L10.9 16.4L16.3 8.8L13.1 9.6L15.4 2.6Z', fill: 'var(--tech-vite-accent)' } },
    ],
  },
  cloudflare: {
    key: 'cloudflare',
    label: 'Cloudflare',
    color: '#E06A10',
    token: '--tech-cloudflare',
    shapes: [
      { tag: 'path', attrs: { d: 'M17.4 17.6H6.2C4.3 17.6 2.8 16.1 2.8 14.3C2.8 12.6 4 11.3 5.6 11C6.2 8.1 8.8 6 11.9 6C14.8 6 17.3 8 18 10.8C19.8 11 21.2 12.5 21.2 14.3C21.2 16.1 19.6 17.6 17.4 17.6Z', fill: 'currentColor' } },
    ],
  },
  mui: {
    key: 'mui',
    label: 'Material UI',
    color: '#007FFF',
    token: '--tech-mui',
    shapes: [
      { tag: 'path', attrs: { d: 'M2.5 5.2V14.4L5.5 16.1V10.4L10.5 13.3L15.5 10.4V13.8L10.5 16.7V20.1L18.5 15.5V12.1L21.5 10.4V7L18.5 8.7V5.2L10.5 9.8L2.5 5.2Z', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M18.5 17.2L21.5 15.5V18.9L18.5 20.6V17.2Z', fill: 'currentColor' } },
    ],
  },
  firebase: {
    key: 'firebase',
    label: 'Firebase',
    color: '#DD2C00',
    token: '--tech-firebase',
    shapes: [
      { tag: 'path', attrs: { d: 'M5 17.4L7.9 3.5C8.1 2.8 9 2.7 9.4 3.3L12.4 8.9L5 17.4Z', fill: 'var(--tech-firebase-accent)' } },
      { tag: 'path', attrs: { d: 'M5 17.4L16 6.8C16.5 6.3 17.3 6.6 17.4 7.3L19 17.4L12.5 20.9C12.2 21.1 11.8 21.1 11.5 20.9L5 17.4Z', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M5 17.4L11.8 11.2L14.2 15.5L12 21C11.8 21 11.6 21 11.5 20.9L5 17.4Z', fill: 'var(--tech-firebase-accent)' } },
    ],
  },
  github: {
    key: 'github',
    label: 'GitHub',
    color: '#181717',
    token: '--tech-github',
    shapes: [
      { tag: 'path', attrs: { d: 'M12 1.5A10.7 10.7 0 0 0 8.6 22.4c.5.1.7-.2.7-.5v-2.1c-3 .7-3.6-1.3-3.6-1.3-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1 1 1.6 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.5-2.4-.3-5-1.2-5-5.4 0-1.2.4-2.2 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.2 10.2 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.7 1.1 1.7 1.1 2.9 0 4.2-2.6 5.1-5 5.4.4.3.7 1 .7 2v3c0 .3.2.6.7.5A10.7 10.7 0 0 0 12 1.5Z', fill: 'currentColor' } },
    ],
  },
  astro: {
    key: 'astro',
    label: 'Astro',
    color: '#E85000',
    token: '--tech-astro',
    shapes: [
      { tag: 'path', attrs: { d: 'M4.6 16.9L9.1 3.5H14.9L19.4 16.9L15.7 15.5L12 5.9L8.3 15.5L4.6 16.9Z', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M9.1 17.3C9.6 19.6 11.4 21.1 14 21.2C12.9 20.1 12.6 18.8 13.1 17.6C11.9 18.2 10.3 18.1 9.1 17.3Z', fill: 'currentColor' } },
    ],
  },
  nextjs: {
    key: 'nextjs',
    label: 'Next.js',
    color: '#111523',
    token: '--tech-nextjs',
    shapes: [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9.5', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M8.5 16V8L16.8 18.5M15.5 8V13', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
    ],
  },
  nodejs: {
    key: 'nodejs',
    label: 'Node.js',
    color: '#3C873A',
    token: '--tech-nodejs',
    shapes: [
      { tag: 'polygon', attrs: { points: '12 2.5 20.2 7.2 20.2 16.8 12 21.5 3.8 16.8 3.8 7.2', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M9 15.2V8.8L15 15.2V8.8', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
    ],
  },
  tailwind: {
    key: 'tailwind',
    label: 'Tailwind CSS',
    color: '#0284C7',
    token: '--tech-tailwind',
    shapes: [
      { tag: 'path', attrs: { d: 'M12 6.5C9.3 6.5 7.7 7.8 7 10.5C8 9.2 9.1 8.7 10.4 9C11.1 9.2 11.6 9.7 12.2 10.3C13.1 11.2 14.2 12.3 16.5 12.3C19.2 12.3 20.8 11 21.5 8.3C20.5 9.6 19.4 10.1 18.1 9.8C17.4 9.6 16.9 9.1 16.3 8.5C15.4 7.6 14.3 6.5 12 6.5Z', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M7.5 12.3C4.8 12.3 3.2 13.6 2.5 16.3C3.5 15 4.6 14.5 5.9 14.8C6.6 15 7.1 15.5 7.7 16.1C8.6 17 9.7 18.1 12 18.1C14.7 18.1 16.3 16.8 17 14.1C16 15.4 14.9 15.9 13.6 15.6C12.9 15.4 12.4 14.9 11.8 14.3C10.9 13.4 9.8 12.3 7.5 12.3Z', fill: 'currentColor' } },
    ],
  },
  docker: {
    key: 'docker',
    label: 'Docker',
    color: '#1D78C4',
    token: '--tech-docker',
    shapes: [
      { tag: 'rect', attrs: { x: '4', y: '10', width: '3.5', height: '3.5', fill: 'currentColor' } },
      { tag: 'rect', attrs: { x: '8.5', y: '10', width: '3.5', height: '3.5', fill: 'currentColor' } },
      { tag: 'rect', attrs: { x: '13', y: '10', width: '3.5', height: '3.5', fill: 'currentColor' } },
      { tag: 'rect', attrs: { x: '8.5', y: '5.5', width: '3.5', height: '3.5', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M3 15H20.5C20 18 17.5 19.8 12 19.8C6.5 19.8 3.5 18 3 15Z', fill: 'currentColor' } },
    ],
  },
  postgresql: {
    key: 'postgresql',
    label: 'PostgreSQL',
    color: '#336791',
    token: '--tech-postgresql',
    shapes: [
      { tag: 'path', attrs: { d: 'M5 7C5 5.3 8.1 4 12 4C15.9 4 19 5.3 19 7C19 8.7 15.9 10 12 10C8.1 10 5 8.7 5 7Z', stroke: 'currentColor', 'stroke-width': '1.8', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M5 7V17C5 18.7 8.1 20 12 20C15.9 20 19 18.7 19 17V7', stroke: 'currentColor', 'stroke-width': '1.8', fill: 'none' } },
      { tag: 'path', attrs: { d: 'M5 12C5 13.7 8.1 15 12 15C15.9 15 19 13.7 19 12', stroke: 'currentColor', 'stroke-width': '1.8', fill: 'none' } },
    ],
  },
  supabase: {
    key: 'supabase',
    label: 'Supabase',
    color: '#1F9D63',
    token: '--tech-supabase',
    shapes: [
      { tag: 'path', attrs: { d: 'M13.4 20.6C12.8 21.3 11.6 20.9 11.6 20V13.4H5.3C4.3 13.4 3.8 12.2 4.5 11.5L11.6 3.4C12.2 2.7 13.4 3.1 13.4 4V10.6H18.7C19.7 10.6 20.2 11.8 19.5 12.5L13.4 20.6Z', fill: 'currentColor' } },
    ],
  },
  vercel: {
    key: 'vercel',
    label: 'Vercel',
    color: '#111523',
    token: '--tech-vercel',
    shapes: [
      { tag: 'polygon', attrs: { points: '12 3.8 21.2 19.8 2.8 19.8', fill: 'currentColor' } },
    ],
  },
  spring: {
    key: 'spring',
    label: 'Spring Boot',
    color: '#539E43',
    token: '--tech-spring',
    shapes: [
      { tag: 'path', attrs: { d: 'M19.2 4.6C13.6 4.4 8.2 6.8 5.8 11.6C4.7 13.8 4.7 16.5 5.9 18.4C8.4 19.7 11.9 19.7 14.7 18C18.5 15.8 20.2 11.2 19.2 4.6Z', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M7 17.5C10.2 14.6 13.4 11.8 16.6 8.4', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.7', 'stroke-linecap': 'round', fill: 'none' } },
    ],
  },
  azure: {
    key: 'azure',
    label: 'Azure',
    color: '#0078D4',
    token: '--tech-azure',
    shapes: [
      { tag: 'path', attrs: { d: 'M13.2 4L6.2 18.4H2.8L9.6 6.8L13.2 4Z', fill: 'currentColor' } },
      { tag: 'path', attrs: { d: 'M14 4.8L21.2 18.4H8.6L16.2 16.8L11.8 11.4L14 4.8Z', fill: 'currentColor' } },
    ],
  },
  linux: {
    key: 'linux',
    label: 'Linux',
    color: '#3D3532',
    token: '--tech-linux',
    shapes: [
      { tag: 'rect', attrs: { x: '2.5', y: '4', width: '19', height: '16', rx: '3', fill: 'currentColor' } },
      { tag: 'polyline', attrs: { points: '7 9.5 10.5 12 7 14.5', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'line', attrs: { x1: '12.5', y1: '14.5', x2: '17', y2: '14.5', stroke: 'var(--ink-on-dark)', 'stroke-width': '1.9', 'stroke-linecap': 'round' } },
    ],
  },
  default: {
    key: 'default',
    label: 'Technology',
    color: '#50596B',
    token: '--tech-default',
    shapes: [
      { tag: 'polygon', attrs: { points: '12 3 21 7.8 12 12.6 3 7.8', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'polyline', attrs: { points: '3 12.4 12 17.2 21 12.4', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
      { tag: 'polyline', attrs: { points: '3 16.8 12 21.6 21 16.8', stroke: 'currentColor', 'stroke-width': '1.75', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' } },
    ],
  },
};

export function resolveTechnologyIcon(keyOrName: string): TechnologyIconSpec {
  const normalized = keyOrName.trim().toLowerCase();
  if (TECHNOLOGY_ICONS[normalized]) {
    return TECHNOLOGY_ICONS[normalized];
  }
  if (normalized === 'material ui' || normalized === 'material-ui' || normalized === 'materialui') {
    return TECHNOLOGY_ICONS.mui;
  }
  if (normalized === 'next.js' || normalized === 'next-js' || normalized === 'next') {
    return TECHNOLOGY_ICONS.nextjs;
  }
  if (normalized === 'node.js' || normalized === 'node-js' || normalized === 'node') {
    return TECHNOLOGY_ICONS.nodejs;
  }
  if (normalized === 'tailwind css' || normalized === 'tailwindcss' || normalized === 'tailwind-css') {
    return TECHNOLOGY_ICONS.tailwind;
  }
  if (normalized === 'postgres' || normalized === 'mysql' || normalized === 'sqlite' || normalized === 'mongodb') {
    return TECHNOLOGY_ICONS.postgresql;
  }
  if (normalized === 'spring boot' || normalized === 'spring-boot' || normalized === 'springboot') {
    return TECHNOLOGY_ICONS.spring;
  }
  return TECHNOLOGY_ICONS.default;
}

/**
 * Creates a safe inline `<svg>` element via DOM `createElementNS` (never uses innerHTML).
 */
export function createTechnologyIconElement(keyOrName: string, size = 20): SVGSVGElement {
  const spec = resolveTechnologyIcon(keyOrName);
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
