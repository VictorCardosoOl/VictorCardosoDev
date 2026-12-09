import React, { useState, useRef, useEffect } from 'react';
import { ArchiveLine } from './ui/ArchiveLine';
import { Magnetic } from './ui/Magnetic';
import { usePageTransition } from './ui/PageTransition';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface NarrativeChapter {
  id: string;
  tabLabel: string;
  title: string;
  lead: string;
  body: string;
  image: string;
  caption: string;
}

const NARRATIVE_CHAPTERS: NarrativeChapter[] = [
  {
    id: '01',
    tabLabel: 'O Estúdio',
    title: 'Victor',
    lead: 'Prática independente de engenharia de software, arquitetura de sistemas e interfaces de alta precisão.',
    body: 'À frente do estúdio, conduzo projetos onde tecnologia e operação se encontram. Mais do que desenvolver interfaces isoladas, desenho a estrutura completa — do banco de dados e integrações críticas até a experiência final do usuário.',
    image: '/profile.jpg',
    caption: '01 / DIREÇÃO TÉCNICA — SÃO PAULO, BRASIL',
  },
  {
    id: '02',
    tabLabel: 'Arquitetura',
    title: 'Sistemas',
    lead: 'Fundações sólidas para plataformas SaaS, ecossistemas integrados e operações de missão crítica.',
    body: 'Cada decisão técnica nasce do entendimento real da regra de negócio. Estruturo APIs resilientes, governança de dados e frontends velozes que eliminam gargalos operacionais e sustentam o crescimento de longo prazo.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=85&w=1400',
    caption: '02 / ENGENHARIA & INFRAESTRUTURA — ESCALA CORPORATIVA',
  },
  {
    id: '03',
    tabLabel: 'Filosofia',
    title: 'Rigor',
    lead: 'Clareza estrutural, código proprietário e execução direta sem camadas intermediárias.',
    body: 'Acredito em software silencioso na operação e impecável na forma. Todo projeto é entregue com arquitetura limpa, documentação estruturada e performance auditável do primeiro ao último frame.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=85&w=1400',
    caption: '03 / PRINCÍPIOS DE EXECUÇÃO — ARQUITETURA PERENE',
  },
];

const EDITORIAL_PILLARS = [
  {
    index: 'I',
    title: 'Direção Sênior Direta',
    description:
      'Interlocução direta com quem projeta e escreve a arquitetura do sistema, garantindo velocidade de decisão e fidelidade técnica.',
  },
  {
    index: 'II',
    title: 'Visão End-to-End',
    description:
      'Domínio integrado entre modelagem de dados SQL, microsserviços Node.js e engenharia de interface em React e Next.js.',
  },
  {
    index: 'III',
    title: 'Patrimônio Tecnológico',
    description:
      'Entregas 100% proprietárias, documentadas e livres de dependências opacas, construídas para evoluir junto com a empresa.',
  },
];

/**
 * COMPONENTE: AboutEditorialOverlap
 * ---------------------------------
 * Focado 100% na narrativa profissional do estúdio e portfólio (zero elementos de currículo acadêmico):
 * - Preserva a composição assimétrica em sobreposição ("Aqua" overlap) alinhada à paleta monocromática
 *   editorial do site (#FFFFFF, #E8E7E2, #0A0A0A).
 * - Barra vertical segmentada à esquerda que navega entre os 3 capítulos da narrativa ("Victor", "Sistemas", "Rigor").
 * - Rodapé editorial em 3 colunas sintetizando os pilares da prática profissional.
 */
const AboutEditorialOverlap: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { transitionTo } = usePageTransition();

  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const current = NARRATIVE_CHAPTERS[activeIndex];

  const handleSelectChapter = (idx: number) => {
    if (idx === activeIndex) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced && textRef.current && imageRef.current) {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }
      );
      gsap.fromTo(
        imageRef.current,
        { opacity: 0.35, filter: 'blur(4px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out' }
      );
    }

    setActiveIndex(idx);
  };

  // Parallax sutil na imagem durante o scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        if (imageRef.current && sectionRef.current) {
          gsap.fromTo(
            imageRef.current,
            { yPercent: -5, scale: 1.04 },
            {
              yPercent: 5,
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
              },
            }
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="w-full bg-paper text-petrol-base py-20 md:py-32 2xl:py-40 3xl:py-48 px-5 sm:px-8 md:px-10 lg:px-12 2xl:px-20 3xl:px-28 border-t border-black/10 relative z-10 overflow-hidden"
    >
      <div className="max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto">
        <ArchiveLine
          index="03"
          label="O Estúdio · Narrativa & Prática de Engenharia"
          className="mb-12 md:mb-20 2xl:mb-24"
        />

        {/* =================================================================
            STAGE PRINCIPAL: MOBILE-FIRST STACK (<768px) -> OVERLAP ASSIMÉTRICO (>=768px)
           ================================================================= */}
        <div className="max-w-[1680px] 3xl:max-w-[1920px] mx-auto relative md:min-h-[560px] 2xl:min-h-[660px] flex flex-col md:flex-row md:items-center">
          {/* ── 1. BARRA VERTICAL SEGMENTADA À ESQUERDA (Tablet & Desktop >= 768px) ── */}
          <div
            className="hidden md:flex flex-col items-center gap-1.5 absolute left-0 top-1/2 -translate-y-1/2 z-30"
            role="tablist"
            aria-label="Capítulos da narrativa profissional"
          >
            {NARRATIVE_CHAPTERS.map((chap, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chap.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${chap.id} — ${chap.tabLabel}`}
                  onClick={() => handleSelectChapter(idx)}
                  className="group py-1 px-4 -mx-4 min-w-[44px] focus:outline-none cursor-pointer flex justify-center"
                >
                  <span
                    className={`block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'w-[1.5px] h-20 2xl:h-24 bg-petrol-base'
                        : 'w-[1px] h-20 2xl:h-24 bg-petrol-base/18 group-hover:bg-petrol-base/50'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* ── 2. RETÂNGULO FOTOGRÁFICO EDITORIAL (Alinhado à paleta off-white #E8E7E2 do site) ── */}
          <div className="w-full md:w-[82%] md:ml-[15%] h-[320px] xs:h-[380px] sm:h-[460px] md:h-[580px] 2xl:h-[660px] relative overflow-hidden bg-[#E8E7E2]">
            <img
              ref={imageRef}
              src={current.image}
              alt={current.title}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=85&w=1400';
              }}
              className="w-full md:w-[74%] md:ml-auto h-full object-cover object-top grayscale contrast-[1.05] will-change-transform"
            />

            {/* Superfície de estúdio contínua no terço esquerdo da moldura (em md+) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-y-0 left-0 w-[56%] pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, #E8E7E2 0%, #ECEBE6 48%, rgba(236, 235, 230, 0.84) 68%, rgba(236, 235, 230, 0) 100%)',
              }}
            />

            {/* Nota de arquivo discreta no canto inferior direito do quadro */}
            <div className="hidden sm:block absolute bottom-4 right-5 z-10">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-petrol-base/60 bg-paper/85 backdrop-blur-sm px-2.5 py-1">
                {current.caption}
              </span>
            </div>
          </div>

          {/* ── 3. TIPOGRAFIA NARRATIVA (Empilhada no Mobile <768px | Sobreposta no Desktop >=768px) ── */}
          <div
            ref={textRef}
            className="relative md:absolute md:left-[7.5%] md:top-1/2 md:-translate-y-1/2 z-20 mt-8 md:mt-0 w-full max-w-[440px] 2xl:max-w-[480px] pointer-events-auto"
          >
            {/* Seletor de capítulos com Touch Targets de 44px */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4">
              {NARRATIVE_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => handleSelectChapter(idx)}
                    className={`inline-flex items-center min-h-[44px] px-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 cursor-pointer focus:outline-none ${
                      isActive
                        ? 'text-petrol-base font-semibold border-b-2 border-petrol-base'
                        : 'text-petrol-base/45 hover:text-petrol-base/80'
                    }`}
                  >
                    {chap.id} · {chap.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Título Serif Gigante */}
            <h2
              className="font-serif font-normal text-petrol-base tracking-[-0.025em] leading-[0.94] mb-5 md:mb-6 select-none"
              style={{ fontSize: 'clamp(3.5rem, 8.2vw, 8.2rem)' }}
            >
              {current.title}
            </h2>

            {/* Subtítulo / Lead Profissional (restrito a <60ch) */}
            <p className="text-xs sm:text-[13px] 2xl:text-[15px] font-sans font-medium text-petrol-base leading-[1.6] mb-3 max-w-[42ch]">
              {current.lead}
            </p>

            {/* Corpo Narrativo Editorial (restrito a <60ch) */}
            <p className="text-xs sm:text-[13px] 2xl:text-[14px] font-sans font-normal text-petrol-base/75 leading-[1.75] mb-8 md:mb-11 max-w-[44ch]">
              {current.body}
            </p>

            {/* Ação Editorial com áreas de toque >= 44x44px */}
            <div className="flex flex-wrap items-center gap-6">
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectChapter((activeIndex + 1) % NARRATIVE_CHAPTERS.length)
                  }
                  className="group inline-flex items-center gap-5 min-h-[44px] text-[11px] font-sans font-semibold uppercase tracking-[0.3em] text-petrol-base focus:outline-none cursor-pointer"
                >
                  <span>MORE</span>
                  <span className="relative inline-flex items-center">
                    <span className="block w-7 h-[1.5px] bg-petrol-base transition-all duration-300 group-hover:w-12" />
                    <span className="block w-1.5 h-1.5 border-t-[1.5px] border-r-[1.5px] border-petrol-base rotate-45 -ml-1.5" />
                  </span>
                </button>
              </Magnetic>

              <a
                href="#site-footer"
                onClick={(e) => {
                  e.preventDefault();
                  transitionTo('#site-footer');
                }}
                className="inline-flex items-center min-h-[44px] font-mono text-[10px] uppercase tracking-[0.18em] text-petrol-base/55 hover:text-petrol-base transition-colors"
              >
                Iniciar Projeto ↗
              </a>
            </div>
          </div>
        </div>

        {/* =================================================================
            RODAPÉ EDITORIAL DE PILARES DO ESTÚDIO (Grid Suíço de 3 Colunas)
           ================================================================= */}
        <div className="max-w-[1680px] 3xl:max-w-[1920px] mx-auto mt-16 md:mt-24 2xl:mt-28 pt-10 border-t border-black/10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 2xl:gap-16">
          {EDITORIAL_PILLARS.map((pillar) => (
            <div key={pillar.index} className="flex flex-col gap-2">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] text-petrol-base/40 tracking-[0.2em]">
                  {pillar.index}
                </span>
                <h3 className="font-sans font-semibold text-sm 2xl:text-base text-petrol-base tracking-tight">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-xs 2xl:text-sm font-sans text-petrol-base/65 leading-relaxed pl-6 max-w-[55ch]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutEditorialOverlap;
