import { FALLBACK_PROJECTS } from './fallback-projects';
import { projectSlug } from './project-summaries';

interface ProjectDetailCopy {
  description: string;
}

interface ProjectDetail {
  pt: ProjectDetailCopy;
  en: ProjectDetailCopy;
  technologies: string[];
  siteUrl?: string;
}

const details: Record<string, ProjectDetail> = {
  portfolio: {
    pt: {
      description: 'Neste portfólio em português e inglês, apresento minha formação, as experiências que marcaram minha carreira e os trabalhos que desenvolvi. Você pode filtrar os projetos por linguagem, conhecer cada um deles e consultar a configuração da minha estação de trabalho.',
    },
    en: {
      description: 'Available in Portuguese and English, this portfolio brings together my education, career highlights and projects. You can filter projects by language, explore each one and see my workstation setup.',
    },
    technologies: ['Cloudflare', 'GitHub'],
  },
  educamais: {
    pt: {
      description: 'No EducaMais, estudantes dos anos finais do Ensino Fundamental exploram conteúdos de Linguagens, Matemática e Ciências Humanas. As atividades seguem a Base Nacional Comum Curricular (BNCC), e as ilustrações originais ajudam a identificar cada disciplina.',
    },
    en: {
      description: 'EducaMais helps middle school students explore language arts, math and humanities. Activities follow Brazil’s national curriculum, and original illustrations help students identify each subject.',
    },
    technologies: ['Firebase', 'GitHub', 'Material UI', 'React', 'Vite'],
  },
  sallstudio_arquitetura: {
    pt: {
      description: 'Quem visita o site do Sall Studio pode conhecer os trabalhos do escritório de arquitetura por meio de fotos e descrições. Em um painel próprio, a equipe organiza as imagens, revisa os projetos antes da publicação e mantém o portfólio atualizado.',
    },
    en: {
      description: 'Visitors can explore Sall Studio’s architectural work through photos and project descriptions. The team uses a dashboard to organize images, preview projects before publishing and keep the portfolio up to date.',
    },
    technologies: ['Cloudflare', 'GitHub', 'React', 'Vite'],
    siteUrl: 'https://arquitetura.sallstudio.workers.dev/',
  },
  projetoUPx: {
    pt: {
      description: 'O UPx permite controlar a irrigação pelo navegador. Para uma rega pontual, basta acionar o sistema manualmente. Para regas recorrentes, é possível criar programas personalizados de acordo com a rotina de cada cultivo.',
    },
    en: {
      description: 'UPx lets users control irrigation from a browser. They can start watering manually for a single session or create custom programs for the regular watering needs of each crop.',
    },
    technologies: ['GitHub', 'React'],
  },
};

export function projectPaths() {
  return FALLBACK_PROJECTS.projects.map((project) => {
    const detail = details[project.name];
    if (!detail) throw new Error('Missing project details for ' + project.name);
    return { params: { slug: projectSlug(project.name) }, props: { project, detail } };
  });
}
