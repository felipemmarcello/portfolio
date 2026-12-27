import { getRoutePath } from '../i18n/routes';
import type { ProjectItem } from '../i18n/types';

export const projectSummaries = {
  portfolio: {
    pt: 'Minha trajetória profissional e meus projetos em português e inglês.',
    en: 'My work experience and projects in Portuguese and English.',
  },
  educamais: {
    pt: 'Plataforma de ensino com conteúdos da BNCC para o Ensino Fundamental II.',
    en: 'Learning platform for middle school students aligned with Brazil’s national curriculum.',
  },
  sallstudio_arquitetura: {
    pt: 'O escritório publica projetos de arquitetura e gerencia o portfólio em um painel próprio.',
    en: 'The studio publishes architecture projects and manages its portfolio in a custom dashboard.',
  },
  projetoUPx: {
    pt: 'Controle de irrigação com acionamento manual e programas personalizados.',
    en: 'Irrigation controls with manual operation and custom presets.',
  },
};

export function projectSlug(name: string) {
  return name.toLowerCase().replaceAll('_', '-');
}

const cards = new Map([
  ['portfolio', { title: 'Portfolio', art: 'portfolio', summary: projectSummaries.portfolio }],
  ['educamais', { title: 'EducaMais', art: 'education', summary: projectSummaries.educamais }],
  ['sallstudio_arquitetura', { title: 'Sall Studio', art: 'studio', summary: projectSummaries.sallstudio_arquitetura }],
  ['projetoupx', { title: 'UPx', art: 'irrigation', summary: projectSummaries.projetoUPx }],
]);

export function projectPresentation(project: ProjectItem, locale: 'pt-br' | 'en') {
  const key = project.name.toLowerCase();
  const card = cards.get(key);
  const summary = card?.summary ?? project.summary;
  const pt = locale === 'pt-br';
  return {
    href: getRoutePath(locale, 'projects') + '/' + projectSlug(key),
    title: pt && key === 'portfolio' ? 'Portfólio' : card?.title ?? project.name,
    image: '/projects/' + (card?.art ?? 'default') + '.svg',
    summary: pt ? summary.pt : summary.en,
  };
}
