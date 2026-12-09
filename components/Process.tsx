import React from 'react';
import { PROCESS_STEPS } from '../constants';
import { Reveal } from './ui/Reveal';
import { ScrollTextReveal } from './ui/TextReveal';
import { ArchiveLine } from './ui/ArchiveLine';

interface ProcessStep {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
}

const Process: React.FC = () => {
  if (!PROCESS_STEPS || PROCESS_STEPS.length === 0) return null;

  return (
    <section
      id="process"
      className="py-20 md:py-32 2xl:py-40 3xl:py-48 bg-paper text-petrol-base border-t border-black/10 relative overflow-hidden z-10"
    >
      <div className="max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 2xl:px-20 3xl:px-28">
        <ArchiveLine index="04" label="Método & Execução" className="mb-8 2xl:mb-12" />

        {/* Cabeçalho */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-24 2xl:mb-28">
          <div className="lg:col-span-8">
            <ScrollTextReveal
              as="h2"
              className="text-petrol-base tracking-[-0.03em] leading-[1.02]"
              style={{ fontSize: 'clamp(1.95rem, 4.2vw, 4.75rem)' }}
              segments={[
                { text: 'Como eu construo.', className: 'font-clash font-semibold' },
                {
                  text: 'Rigor analítico em quatro etapas bem definidas.',
                  className: 'font-serif font-normal text-[1.06em]',
                },
              ]}
            />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <ScrollTextReveal
              as="p"
              className="text-sm 2xl:text-[15px] text-black/75 font-sans leading-relaxed max-w-[44ch] lg:ml-auto"
            >
              Cada decisão arquitetural parte do entendimento profundo da regra de negócio até a sustentação em produção.
            </ScrollTextReveal>
          </div>
        </div>

        {/* 4-Column Architectural Process Grid (Mobile-First: 1 -> sm:2 -> lg:4) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 2xl:gap-16">
          {PROCESS_STEPS.map((step: ProcessStep, index: number) => (
            <Reveal key={step.id} delay={index * 100} width="100%">
              <div className="group flex flex-col h-full border-t border-black/15 pt-6 hover:border-black transition-colors duration-500">
                <div className="flex items-center justify-between text-xs font-mono text-black/45 mb-6 md:mb-8 tabular-nums">
                  <span>Etapa {step.id}</span>
                  <span>0{index + 1} / 04</span>
                </div>

                <h3 className="text-2xl md:text-3xl 2xl:text-[34px] font-clash font-semibold text-black mb-4 tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                  {step.title}
                </h3>

                <ScrollTextReveal
                  as="p"
                  start="top 90%"
                  end="bottom 60%"
                  initialOpacity={0.2}
                  className="text-sm 2xl:text-[15px] text-black/80 leading-relaxed font-sans mt-auto max-w-[52ch]"
                >
                  {step.description}
                </ScrollTextReveal>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
