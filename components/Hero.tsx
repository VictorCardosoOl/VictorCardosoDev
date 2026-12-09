import React, { useState, useEffect } from 'react';
import { usePageTransition } from './ui/PageTransition';
import { ScrollTextReveal } from './ui/TextReveal';
import { Magnetic } from './ui/Magnetic';
import { ArchiveLine } from './ui/ArchiveLine';
import StaggeredMenu from './ui/StaggeredMenu';
import { NAV_LINKS, CONTACT_INFO } from '../constants';

/**
 * Slides do mini-showreel com URLs retangulares verificadas (sem imagens quebradas)
 */
const SHOWREEL_PREVIEWS = [
  {
    src: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=900',
    title: 'Lumina Architecture',
    tag: 'SaaS / Plataforma',
    year: '2024',
  },
  {
    src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=900',
    title: 'Lumina — Cloud Render',
    tag: 'Next.js 14 · Edge',
    year: '2024',
  },
  {
    src: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&q=80&w=900',
    title: 'Apex Finance Dashboard',
    tag: 'Fintech / Dashboard',
    year: '2023',
  },
  {
    src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=900',
    title: 'Velvet E-commerce',
    tag: 'Headless Commerce',
    year: '2023',
  },
  {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=900',
    title: 'SIGO Enterprise Core',
    tag: 'Sistemas / Integração',
    year: '2025',
  },
];

/**
 * Ícone Asterisco Geométrico de 8 pontas (estilo Jeppesen)
 */
const AsteriskMark: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 2V30M2 16H30M6.1 6.1L25.9 25.9M25.9 6.1L6.1 25.9"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="square"
    />
  </svg>
);

/**
 * Componente: HeroFlipbookPreview (Miniatura Showreel estilo Jeppesen)
 */
const HeroFlipbookPreview: React.FC<{ onNavigate: (href: string) => void }> = ({ onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SHOWREEL_PREVIEWS.length);
    }, 750);

    return () => clearInterval(interval);
  }, [isPaused]);

  const currentItem = SHOWREEL_PREVIEWS[currentIndex];

  return (
      <a
      href="#projects"
      onClick={(e) => {
        e.preventDefault();
        onNavigate('#projects');
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Ver projetos e sites desenvolvidos"
      className="group relative block w-full max-w-[330px] sm:w-[300px] md:w-[320px] lg:w-[360px] 2xl:w-[400px] 3xl:w-[440px] aspect-[16/10] shrink-0 overflow-hidden rounded-[6px] bg-[#0A0A0A] border border-black/15 shadow-[0_16px_40px_rgba(0,0,0,0.12)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
    >
      {/* Barra superior minimalista de preview de site */}
      <div className="absolute top-0 inset-x-0 h-5 bg-black/80 backdrop-blur-md z-20 px-2.5 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
        </div>
        <span className="font-mono text-[9px] text-white/60 tracking-wider truncate max-w-[170px]">
          {currentItem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.app
        </span>
        <span className="font-mono text-[9px] text-white/50 tabular-nums">
          {currentItem.year}
        </span>
      </div>

      {/* Imagens empilhadas dos projetos alternando em estilo flipbook */}
      <div className="relative w-full h-full pt-5 bg-[#141414]">
        {SHOWREEL_PREVIEWS.map((item, index) => (
          <img
            key={item.src}
            src={item.src}
            alt={item.title}
            referrerPolicy="no-referrer"
            loading="eager"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=900';
            }}
            className={`absolute inset-0 top-5 w-full h-[calc(100%-1.25rem)] object-cover will-change-transform transition-all duration-300 group-hover:scale-105 ${
              index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          />
        ))}
      </div>

      {/* Scrim de contraste e legenda inferior do projeto ativo */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-20" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 flex items-end justify-between gap-2 text-white z-30">
        <div className="truncate">
          <span className="block font-mono text-[9px] uppercase tracking-[0.12em] text-white/70">
            {currentItem.tag}
          </span>
          <span className="block font-sans font-semibold text-xs tracking-tight text-white truncate">
            {currentItem.title}
          </span>
        </div>
        <span className="font-mono text-[10px] text-white/85 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-[3px] border border-white/15 tabular-nums shrink-0">
          0{currentIndex + 1}/0{SHOWREEL_PREVIEWS.length}
        </span>
      </div>
    </a>
  );
};

const Hero: React.FC = () => {
  const { transitionTo } = usePageTransition();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNav = (href: string) => {
    setIsMenuOpen(false);
    transitionTo(href);
  };

  const menuItems = NAV_LINKS.map((link) => ({ label: link.name, link: link.href }));
  const socialItems = CONTACT_INFO.socials.map((social) => ({ label: social.name, link: social.url }));

  return (
    <>
      <section
        id="hero"
        className="w-full min-h-[100dvh] md:h-[100dvh] md:min-h-[620px] bg-paper text-petrol-base border-b border-black/10 overflow-hidden select-none"
      >
        <div className="w-full max-w-[2560px] mx-auto h-full min-h-[100dvh] md:min-h-0 flex flex-col justify-between px-5 sm:px-8 md:px-10 lg:px-12 2xl:px-20 3xl:px-28 pt-5 md:pt-7 pb-4 md:pb-6">
          {/* ── 1. TOPO: ASTERISCO + BOTÕES + HEADLINE ── */}
          <div className="w-full shrink-0">
            <header className="w-full flex items-center justify-between gap-4 relative z-20">
              <Magnetic strength={0.25}>
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('#hero');
                  }}
                  aria-label="Victor Cardoso — Início"
                  className="text-petrol-base hover:rotate-90 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center justify-center min-w-[44px] min-h-[44px]"
                >
                  <AsteriskMark className="w-7 h-7 md:w-8 md:h-8" />
                </a>
              </Magnetic>

              <div className="flex items-center gap-2 shrink-0">
                <Magnetic strength={0.25}>
                  <a
                    href="#site-footer"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('#site-footer');
                    }}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-petrol-base hover:bg-black text-white font-sans font-semibold text-xs md:text-[13px] tracking-[-0.01em] px-4 py-2.5 rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
                  >
                    <AsteriskMark className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>Falar com Victor</span>
                  </a>
                </Magnetic>

                <Magnetic strength={0.2}>
                  <button
                    onClick={() => setIsMenuOpen(true)}
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] bg-petrol-accent hover:bg-black hover:text-white text-petrol-base border border-black/10 font-sans font-semibold text-xs md:text-[13px] tracking-[-0.01em] px-4 py-2.5 rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
                  >
                    Menu
                  </button>
                </Magnetic>
              </div>
            </header>

            {/* Headline Principal */}
            <div className="mt-3 md:mt-2 max-w-[1100px] 3xl:max-w-[1320px]">
              <h1
                className="text-petrol-base tracking-[-0.04em] leading-[1.05] break-words"
                style={{ fontSize: 'clamp(1.65rem, 3.6vw, 4.25rem)' }}
              >
                <span className="block font-sans font-bold">
                  Seu negócio é excepcional.
                </span>
                <span className="block font-sans font-light text-petrol-base/85">
                  Seu software e arquitetura também devem ser.
                </span>
              </h1>
            </div>
          </div>

          {/* ── 2. FAIXA INTERMEDIÁRIA: PARÁGRAFO À ESQUERDA + SHOWREEL FLIPBOOK À DIREITA ── */}
          <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6 my-auto py-4 md:py-2 relative z-20">
            <p className="text-xs sm:text-sm md:text-[14px] 2xl:text-[15px] font-sans font-normal text-black/70 leading-[1.65] max-w-[46ch] self-start">
              Victor Cardoso é um estúdio independente de engenharia de software, arquitetura de sistemas e interfaces web. Construo soluções que estão à altura da sua operação e tornam seu negócio mais rápido, confiável e escalável.
            </p>

            <div className="w-full sm:w-auto flex justify-end self-end">
              <HeroFlipbookPreview onNavigate={handleNav} />
            </div>
          </div>

          {/* ── 3. TIPOGRAFIA GIGANTE NO RODAPÉ DO HERO (C[✳]RDOSO) ── */}
          <div className="w-full shrink-0 pt-2 md:pt-1">
            <svg
              viewBox="0 0 1200 185"
              className="w-full h-auto block select-none overflow-visible"
              role="img"
              aria-label="CARDOSO"
            >
              {/* Letra C */}
              <text
                x="0"
                y="162"
                fill="#0A0A0A"
                className="font-sans font-bold uppercase"
                style={{
                  fontSize: '198px',
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontWeight: 700,
                }}
              >
                C
              </text>

              {/* Motivo [✳] integrado no lugar do A */}
              <g transform="translate(158, 18)">
                <path
                  d="M38 6H10V146H38"
                  stroke="#0A0A0A"
                  strokeWidth="15"
                  strokeLinecap="square"
                  fill="none"
                />
                <g transform="translate(46, 30)">
                  <line x1="45" y1="0" x2="45" y2="90" stroke="#0A0A0A" strokeWidth="13" strokeLinecap="square" />
                  <line x1="0" y1="45" x2="90" y2="45" stroke="#0A0A0A" strokeWidth="13" strokeLinecap="square" />
                  <line x1="13" y1="13" x2="77" y2="77" stroke="#0A0A0A" strokeWidth="13" strokeLinecap="square" />
                  <line x1="77" y1="13" x2="13" y2="77" stroke="#0A0A0A" strokeWidth="13" strokeLinecap="square" />
                </g>
                <path
                  d="M144 6H172V146H144"
                  stroke="#0A0A0A"
                  strokeWidth="15"
                  strokeLinecap="square"
                  fill="none"
                />
              </g>

              {/* Restante da palavra: RDOSO ajustado exatamente até a borda direita (x=1200) */}
              <text
                x="352"
                y="162"
                textLength="848"
                lengthAdjust="spacing"
                fill="#0A0A0A"
                className="font-sans font-bold uppercase"
                style={{
                  fontSize: '198px',
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  fontWeight: 700,
                }}
              >
                RDOSO
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* Menu Drawer */}
      <StaggeredMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        items={menuItems}
        socialItems={socialItems}
        onNavClick={handleNav}
        activeSection="hero"
      />

      {/* Post-Hero Scroll-Driven Presentation Block (Cinema-Style + Prose Lock) */}
      <section
        aria-label="Apresentação Editorial"
        className="w-full bg-paper text-petrol-base py-20 md:py-36 2xl:py-44 3xl:py-52 px-5 sm:px-8 md:px-12 lg:px-16 2xl:px-20 3xl:px-28 border-b border-black/10"
      >
        <div className="max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto">
          <ArchiveLine index="00" label="Manifesto & Re-Arquitetura" className="mb-8 2xl:mb-12" />

          <ScrollTextReveal
            as="h2"
            start="top 85%"
            end="bottom 45%"
            initialOpacity={0.15}
            className="text-petrol-base tracking-[-0.025em] leading-[1.14] mb-14 md:mb-24 2xl:mb-28 max-w-[34ch]"
            style={{ fontSize: 'clamp(1.7rem, 3.6vw, 4rem)' }}
            segments={[
              {
                text: 'Victor Cardoso — prática independente de engenharia de software e arquitetura de sistemas em São Paulo,',
                className: 'font-sans font-semibold tracking-[-0.035em]',
              },
              {
                text: 'dedicada a reestruturar operações complexas, integrar ecossistemas críticos e desenhar aplicações web de alta precisão.',
                className: 'font-serif font-light text-[1.12em] tracking-[-0.02em]',
              },
            ]}
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pt-10 border-t border-black/10">
            <div className="md:col-span-4 flex flex-col gap-1">
              <span className="font-mono text-[11px] text-black/45 tabular-nums">
                Conceito Editorial
              </span>
              <span className="font-serif italic text-xl 2xl:text-2xl text-black/80">
                Re-Engenharia Sistêmica
              </span>
            </div>

            <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 2xl:gap-16">
              <ScrollTextReveal
                as="p"
                start="top 88%"
                end="bottom 55%"
                initialOpacity={0.18}
                className="text-sm md:text-[15px] 2xl:text-base font-sans font-normal text-petrol-base leading-[1.75] max-w-[62ch]"
              >
                Mais do que escrever código novo sobre fundações frágeis, a re-arquitetura investiga a estrutura existente de uma operação para revelar gargalos, eliminar redundâncias e construir sistemas que escalam com clareza e governança.
              </ScrollTextReveal>

              <ScrollTextReveal
                as="p"
                start="top 88%"
                end="bottom 55%"
                initialOpacity={0.18}
                className="text-sm md:text-[15px] 2xl:text-base font-sans font-normal text-petrol-base leading-[1.75] max-w-[62ch]"
              >
                Cada interface, banco de dados e microsserviço é projetado como arquitetura perene: silenciosa na execução, rigorosa na performance e alinhada aos indicadores reais do negócio.
              </ScrollTextReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
