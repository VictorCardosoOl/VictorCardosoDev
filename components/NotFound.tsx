import React from 'react';
import FuzzyText from './FuzzyText';
import { ArchiveLine } from './ui/ArchiveLine';
import { Magnetic } from './ui/Magnetic';
import { usePageTransition } from './ui/PageTransition';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

const AsteriskMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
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

const NotFound: React.FC = () => {
  const { goHome, transitionTo } = usePageTransition();
  const attemptedPath =
    typeof window !== 'undefined' ? window.location.pathname : '/404';

  return (
    <section
      aria-labelledby="not-found-title"
      className="w-full min-h-[100dvh] bg-paper text-petrol-base flex flex-col justify-between px-5 sm:px-8 md:px-12 lg:px-16 2xl:px-20 3xl:px-28 pt-5 sm:pt-6 md:pt-8 pb-[max(2.5rem,env(safe-area-inset-bottom))] border-b border-black/10 relative z-10 overflow-hidden select-none"
    >
      {/* ── 1. HEADER EDITORIAL DO TOPO (Mesma identidade do Hero) ── */}
      <header className="w-full max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto flex items-center justify-between gap-4 sm:gap-6">
        <Magnetic strength={0.25}>
          <button
            type="button"
            onClick={goHome}
            aria-label="Victor Cardoso — Voltar ao Início"
            className="min-h-[44px] min-w-[44px] text-petrol-base hover:rotate-90 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-3 cursor-pointer focus:outline-none"
          >
            <AsteriskMark className="w-7 h-7 md:w-8 md:h-8" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-petrol-base/60 hidden sm:inline">
              Victor Cardoso · Estúdio
            </span>
          </button>
        </Magnetic>

        <div className="flex items-center gap-2">
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={goHome}
              className="min-h-[44px] inline-flex items-center justify-center bg-petrol-accent hover:bg-black hover:text-white text-petrol-base border border-black/10 font-sans font-semibold text-xs md:text-[13px] tracking-[-0.01em] px-4 py-2 rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap cursor-pointer"
            >
              Início
            </button>
          </Magnetic>
        </div>
      </header>

      {/* ── 2. CONTEÚDO CENTRAL 404 COM FUZZYTEXT ── */}
      <div className="w-full max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto my-auto py-10 sm:py-12 md:py-16">
        <ArchiveLine
          index="404"
          label={`Erro de Rota · ${attemptedPath}`}
          className="mb-8 sm:mb-10 md:mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 2xl:gap-20 items-center">
          {/* Coluna Esquerda: Número 404 interativo com FuzzyText (Hover + Glitch) */}
          <div className="lg:col-span-7 flex flex-col items-start justify-center overflow-hidden min-w-0">
            <div
              className="relative max-w-full overflow-hidden -ml-2 sm:-ml-4 md:-ml-6 cursor-crosshair"
              title="Passe o mouse para intensificar a interferência"
            >
              <FuzzyText
                baseIntensity={0.2}
                hoverIntensity={0.6}
                enableHover={true}
                glitchMode={true}
                glitchInterval={2200}
                glitchDuration={240}
                fuzzRange={32}
                color="#0A0A0A"
                fontFamily='"Plus Jakarta Sans", sans-serif'
                fontWeight={800}
                fontSize="clamp(5.25rem, 18vw, 16rem)"
                className="max-w-full h-auto block"
              >
                404
              </FuzzyText>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-petrol-base/40 mt-2">
              [ INTERFERÊNCIA DE SINAL · PASSE O CURSOR SOBRE O 404 ]
            </span>
          </div>

          {/* Coluna Direita: Título Amigável, Explicação e Call-to-Action */}
          <div className="lg:col-span-5 flex flex-col items-start border-t lg:border-t-0 lg:border-l border-black/10 pt-8 lg:pt-2 lg:pl-12 2xl:pl-16">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-petrol-base/50 mb-4">
              Status · Rota Inexistente
            </span>

            <h1
              id="not-found-title"
              className="text-petrol-base tracking-[-0.035em] leading-[1.06] mb-5"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 3.5rem)' }}
            >
              <span className="block font-sans font-bold">
                Ops! Página não encontrada.
              </span>
              <span className="block font-serif font-normal text-[1.06em] text-petrol-base/80 mt-1">
                Esta coordenada não leva a lugar nenhum.
              </span>
            </h1>

            <p className="text-xs sm:text-sm md:text-[15px] 2xl:text-base font-sans font-normal text-petrol-base/70 leading-[1.7] mb-8 sm:mb-10 max-w-[52ch]">
              O endereço que você tentou acessar ou o botão clicado aponta para um caminho que foi movido, ainda está em homologação ou não existe na arquitetura deste site.
            </p>

            {/* Botões Call-to-Action alinhados ao UI Kit do projeto */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Magnetic strength={0.25}>
                <button
                  type="button"
                  onClick={goHome}
                  className="group min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-petrol-base hover:bg-black text-white font-sans font-semibold text-xs md:text-[13px] tracking-[-0.01em] px-6 py-3.5 rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer shadow-sm"
                >
                  <ArrowLeft
                    size={15}
                    className="group-hover:-translate-x-1 transition-transform duration-300"
                  />
                  <span>Voltar para a Página Inicial</span>
                </button>
              </Magnetic>

              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={() => transitionTo('#projects')}
                  className="group min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-petrol-accent hover:bg-black hover:text-white text-petrol-base border border-black/10 font-sans font-semibold text-xs md:text-[13px] tracking-[-0.01em] px-5 py-3.5 rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  <span>Ver Obras Selecionadas</span>
                  <ArrowUpRight
                    size={14}
                    className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                  />
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. RODAPÉ TÉCNICO DA PÁGINA 404 ── */}
      <div className="w-full max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto pt-6 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-[10px] font-mono uppercase tracking-[0.18em] text-petrol-base/45">
        <span>HTTP 404 · ROTA NÃO MAPEADA</span>
        <span>VICTOR CARDOSO — ENGENHARIA DE SOFTWARE & ARQUITETURA</span>
      </div>
    </section>
  );
};

export default NotFound;
