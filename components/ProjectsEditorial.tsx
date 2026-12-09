import React, { useState, useRef, useEffect } from 'react';
import ContentModal from './ui/ContentModal';
import { ProjectDetailContent } from './ProjectDetailContent';
import { ArchiveLine } from './ui/ArchiveLine';
import { ScrollTextReveal } from './ui/TextReveal';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface EditorialProjectItem {
  title: string;
  city: string;
  tag: string;
  category: string;
  year: string;
  gridClass: string;
  aspect: string;
  description: string;
  tags: string[];
  image: string;
  gallery: string[];
  link: string;
  caseStudy: {
    challenge: string;
    solution: string;
    result: string;
  };
}

/**
 * 5 PROJETOS NO RITMO EM ZIGUE-ZAGUE EXATO DA PDA ARCHITECTURE (Grid de 12 Colunas)
 * 1. Item 1 (49 Champs-Élysées): md:col-start-5 md:col-span-7 (Colunas 5 a 11 — Centro-direita)
 * 2. Item 2 (68 Faubourg Saint-Honoré): md:col-start-1 md:col-span-6 (Colunas 1 a 6 — Extrema esquerda)
 * 3. Item 3 (118 Champs-Élysées): md:col-start-6 md:col-span-7 (Colunas 6 a 12 — Direita com leve overlap horizontal)
 * 4. Item 4 (Virtuose): md:col-start-2 md:col-span-5 (Colunas 2 a 6 — Esquerda/centro-esquerda compacta)
 * 5. Item 5 (Volney): md:col-start-7 md:col-span-6 (Colunas 7 a 12 — Direita, fechando o zigue-zague)
 */
const EDITORIAL_PROJECTS: EditorialProjectItem[] = [
  {
    title: 'Lumina Architecture',
    city: 'São Paulo · Paris',
    tag: 'SAAS / CLOUD',
    category: 'SaaS / Plataforma',
    year: '2024',
    gridClass: 'md:col-start-5 md:col-span-7',
    aspect: 'aspect-[16/10]',
    description:
      'Sistema completo de gestão de ativos digitais para arquitetos, incluindo renderização na nuvem e vitrine de projetos.',
    tags: ['Next.js 14', 'AWS S3', 'Stripe Connect', 'Tailwind'],
    image:
      'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=85&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    ],
    link: '#',
    caseStudy: {
      challenge:
        'O cliente enfrentava alta latência ao carregar portfólios 4K para leads internacionais.',
      solution:
        'Reescrevi a arquitetura usando Next.js com Image Optimization na borda (Edge).',
      result: 'Tempo de carregamento (LCP) reduzido de 4.2s para 0.8s (81%).',
    },
  },
  {
    title: 'Velvet Flagship Commerce',
    city: 'Paris · São Paulo',
    tag: 'COMMERCE',
    category: 'Headless Commerce',
    year: '2024',
    gridClass: 'md:col-start-1 md:col-span-6',
    aspect: 'aspect-[4/3]',
    description:
      'Loja conceito para marca de luxo, focada em animações fluidas, espaço negativo editorial e transições instantâneas.',
    tags: ['Shopify Headless', 'Motion', 'WebGL', 'Edge Caching'],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=85&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200',
    ],
    link: '#',
    caseStudy: {
      challenge:
        'A marca desejava uma experiência de galeria física na web sem a lentidão de templates tradicionais.',
      solution:
        'Desenvolvi um storefront Headless com pré-carregamento preditivo de rotas e cache distribuído.',
      result: 'Aumento de 25% no ticket médio e 42% no tempo de sessão.',
    },
  },
  {
    title: 'Apex Finance Dashboard',
    city: 'São Paulo',
    tag: 'FINTECH',
    category: 'Fintech / Dashboard',
    year: '2023',
    gridClass: 'md:col-start-6 md:col-span-7',
    aspect: 'aspect-[16/10]',
    description:
      'Painel de controle financeiro em tempo real para traders institucionais com ingestão de eventos em baixíssima latência.',
    tags: ['WebSockets', 'D3.js', 'Node.js', 'Redis'],
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=85&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=1200',
    ],
    link: '#',
    caseStudy: {
      challenge:
        'A versão anterior sofria com "stale data" e travamentos de interface durante aberturas de mercado.',
      solution:
        'Implementei WebSockets com buffer circular em memória para streaming de dados em tempo real a 60fps.',
      result: 'Capacidade de processar 5x mais dados (500%) sem lag.',
    },
  },
  {
    title: 'SIGO Enterprise Core',
    city: 'São Paulo',
    tag: 'SYSTEMS',
    category: 'Sistemas / Integração',
    year: '2025',
    gridClass: 'md:col-start-2 md:col-span-5',
    aspect: 'aspect-[4/3]',
    description:
      'Arquitetura de integração sistêmica, governança SQL e Base de Conhecimento (KB) corporativa para operações de missão crítica.',
    tags: ['SQL Server', 'Node.js', 'REST APIs', 'KB Architecture'],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=85&w=1400',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200',
    ],
    link: '#',
    caseStudy: {
      challenge:
        'Gargalos operacionais na resolução de incidentes complexos de banco de dados e integração entre sistemas legados e web.',
      solution:
        'Estruturei diagnósticos SQL padronizados, revisão estrutural de código e uma Base de Conhecimento (KB) unificada.',
      result: 'Redução de 64% no tempo médio de resolução (SLA).',
    },
  },
  {
    title: 'Nexus Spatial Engine',
    city: 'São Paulo · Remote Lab',
    tag: 'WEBGL / MOTION',
    category: 'Design Engineering',
    year: '2025',
    gridClass: 'md:col-start-7 md:col-span-6',
    aspect: 'aspect-[16/10]',
    description:
      'Sistema de design de movimento e motor de visualização interativa combinando inércia física, shaders e tipografia cinética.',
    tags: ['React 19', 'GSAP ScrollTrigger', 'Lenis', 'WebGL'],
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=85&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600573472589-003525b2b729?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
    ],
    link: '#',
    caseStudy: {
      challenge:
        'Sincronizar animações complexas acopladas ao scroll e micro-interações físicas mantendo 60fps constantes em desktop e mobile.',
      solution:
        'Isolei animações exclusivamente no compositor GPU com GSAP ScrollTrigger e MotionValues sem re-renders do React.',
      result: 'Performance de 100% no Lighthouse com 0.00 Cumulative Layout Shift.',
    },
  },
];

/**
 * COMPONENTE PRINCIPAL: ProjectsEditorial (Segunda Galeria — Estilo PDA Architecture)
 * -----------------------------------------------------------------------------------
 * - Grid editorial assimétrico de 12 colunas (`grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-24 md:gap-y-28 lg:gap-y-40`)
 * - 5 projetos em ritmo de zigue-zague com amplo espaço negativo (~50% vazio por faixa)
 * - Ao clicar em qualquer card, abre exatamente o mesmo `<ContentModal>` + `<ProjectDetailContent />`
 *   utilizado na primeira galeria de projetos.
 */
const ProjectsEditorial: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<EditorialProjectItem | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        const profiles = [
          { from: -8, to: 8, scrub: 1.2 },
          { from: -12, to: 12, scrub: 1.5 },
          { from: -6, to: 14, scrub: 0.9 },
        ];

        gsap.utils.toArray<HTMLElement>('.parallax-img').forEach((img, idx) => {
          const profile = profiles[idx % profiles.length];
          gsap.fromTo(
            img,
            { yPercent: profile.from },
            {
              yPercent: profile.to,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: profile.scrub,
              },
            }
          );
        });
      }, containerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = EDITORIAL_PROJECTS.findIndex(
      (p) => p.title === selectedProject.title
    );
    const nextIndex = (currentIndex + 1) % EDITORIAL_PROJECTS.length;
    setSelectedProject(EDITORIAL_PROJECTS[nextIndex]);
  };

  return (
    <section
      ref={containerRef}
      id="projects"
      className="w-full bg-paper text-petrol-base px-5 sm:px-8 md:px-10 lg:px-12 2xl:px-20 3xl:px-28 py-20 md:py-32 2xl:py-40 3xl:py-48 border-b border-black/10 relative z-10"
    >
      <div className="max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto">
        <ArchiveLine
          index="01"
          label="Obras Selecionadas · Swiss Editorial Broken Grid"
          className="mb-10 2xl:mb-14"
        />

        {/* Cabeçalho Minimalista */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-16 md:mb-28 2xl:mb-32">
          <div className="md:col-span-7">
            <ScrollTextReveal
              as="h2"
              className="text-petrol-base tracking-[-0.03em] leading-[1.04]"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 4.1rem)' }}
              segments={[
                {
                  text: 'Selected Works.',
                  className: 'font-sans font-semibold',
                },
                {
                  text: 'Ritmo assimétrico em 12 colunas e espaço negativo.',
                  className: 'font-serif font-normal text-[1.06em]',
                },
              ]}
            />
          </div>
          <div className="md:col-span-5 md:text-right">
            <p className="text-xs md:text-sm 2xl:text-[15px] font-sans text-black/60 leading-relaxed max-w-[42ch] md:ml-auto">
              Selecione qualquer obra para explorar a arquitetura técnica, desafios e galeria interativa do projeto.
            </p>
          </div>
        </div>

        {/* =================================================================
            GRID EDITORIAL ASSIMÉTRICO DE 12 COLUNAS (Ritmo em Zigue-Zague PDA)
            Mobile-First: 1 coluna com gap-y-16 -> Desktop: 12 colunas com gap-y-40/48
           ================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 2xl:gap-x-10 gap-y-16 sm:gap-y-24 md:gap-y-28 lg:gap-y-40 3xl:gap-y-48">
          {EDITORIAL_PROJECTS.map((project, index) => (
            <article
              key={index}
              onClick={() => setSelectedProject(project)}
              className={`group cursor-pointer ${project.gridClass}`}
            >
              {/* Container da Imagem Retangular (cantos retos rounded-none, overflow-hidden) */}
              <div
                className={`relative w-full overflow-hidden rounded-none bg-[#E5E4DF] ${project.aspect}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="parallax-img h-[120%] w-full -mt-[10%] object-cover rounded-none will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />

                {/* Sutil feedback no hover indicando abertura do modal */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-500 pointer-events-none" />
                <div className="absolute bottom-3.5 right-3.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 bg-paper/95 backdrop-blur-sm text-petrol-base px-3.5 py-2 text-[10px] font-mono uppercase tracking-[0.12em] flex items-center gap-1.5">
                  <span>Estudo de Caso</span>
                  <ArrowUpRight size={12} />
                </div>
              </div>

              {/* Legenda e Tag (Anatomia exata PDA: mt-3.5, Título + Cidade à esquerda, Pílula discreta à direita) */}
              <div className="mt-3.5 flex items-start justify-between gap-4 min-h-[44px]">
                <div className="leading-[1.2] min-w-0">
                  <h3 className="text-lg md:text-[20px] 2xl:text-[22px] font-sans font-normal tracking-tight text-petrol-base group-hover:opacity-70 transition-opacity truncate">
                    {project.title}
                  </h3>
                  <p className="text-sm md:text-base font-sans font-normal text-petrol-base/75 mt-0.5">
                    {project.city}
                  </p>
                </div>

                <span className="mt-0.5 shrink-0 rounded-[4px] bg-petrol-accent px-2.5 py-1 text-[10px] font-sans font-medium uppercase tracking-[0.06em] text-petrol-base/80 group-hover:bg-petrol-base group-hover:text-white transition-colors duration-300">
                  {project.tag}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal idêntico ao da primeira galeria de projetos (ContentModal + ProjectDetailContent) */}
      <ContentModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
        category={selectedProject?.category}
      >
        {selectedProject && (
          <ProjectDetailContent
            project={selectedProject}
            onNext={handleNextProject}
          />
        )}
      </ContentModal>
    </section>
  );
};

export default ProjectsEditorial;
