import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './ui/Reveal';
import { ScrollTextReveal } from './ui/TextReveal';
import { ArchiveLine } from './ui/ArchiveLine';
import Tilt from './ui/Tilt';

interface Experiment {
  id: number;
  title: string;
  category: string;
  image: string;
  link: string;
  colSpan?: string;
}

const EXPERIMENTS: Experiment[] = [
  {
    id: 1,
    title: 'Liquid Metal',
    category: 'WebGL Shader',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800&h=600',
    link: 'https://codepen.io',
    colSpan: 'md:col-span-1',
  },
  {
    id: 2,
    title: 'Kinetic Typography',
    category: 'Interactive Motion',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800&h=800',
    link: 'https://codepen.io',
    colSpan: 'md:col-span-2',
  },
  {
    id: 3,
    title: 'Raymarching Studies',
    category: 'Creative Coding',
    image: 'https://images.unsplash.com/photo-1614850523060-8da1d56ae167?auto=format&fit=crop&q=80&w=800&h=800',
    link: 'https://codepen.io',
    colSpan: 'md:col-span-2',
  },
  {
    id: 4,
    title: 'Generative Grid',
    category: 'Algoritmos Visuais',
    image: 'https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&q=80&w=800&h=600',
    link: 'https://codepen.io',
    colSpan: 'md:col-span-1',
  },
];

const Lab: React.FC = () => {
  return (
    <section
      id="lab"
      className="py-20 md:py-32 2xl:py-40 3xl:py-48 relative z-20 overflow-hidden bg-paper border-t border-black/10"
    >
      <div className="w-full max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 2xl:px-20 3xl:px-28">
        <ArchiveLine index="05" label="Laboratório & Experimentos" className="mb-8" />

        {/* Cabeçalho Editorial */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mb-12 sm:mb-16 md:mb-20 2xl:mb-24">
          <div className="lg:col-span-8">
            <ScrollTextReveal
              as="h2"
              className="text-petrol-base tracking-[-0.03em] leading-[1.04]"
              style={{ fontSize: 'clamp(1.85rem, 4.2vw, 4.75rem)' }}
              segments={[
                { text: 'Pesquisa visual.', className: 'font-clash font-semibold' },
                {
                  text: 'Protótipos interativos, shaders e estudos de movimento.',
                  className: 'font-serif font-normal text-[1.06em]',
                },
              ]}
            />
          </div>
          <div className="lg:col-span-4 lg:text-right flex lg:justify-end">
            <ScrollTextReveal
              as="p"
              className="text-sm 2xl:text-base text-black/75 font-sans leading-relaxed max-w-[44ch]"
            >
              Ambiente dedicado a testar limites de renderização no navegador, física de interface e microinterações.
            </ScrollTextReveal>
          </div>
        </div>

        {/* Bento Grid de Experimentos com Overlays Escalonados + Tilt 3D (§6.3, §6.4, §6.5) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8 2xl:gap-10">
          {EXPERIMENTS.map((exp, index) => (
            <div
              key={exp.id}
              className={`group flex flex-col gap-3 min-w-0 ${exp.colSpan || 'md:col-span-1'}`}
            >
              <Reveal delay={index * 70} width="100%">
                <Tilt strength={8} glare className="w-full">
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-[260px] sm:h-[320px] md:h-[380px] 2xl:h-[440px] relative overflow-hidden bg-[#F5F5F5] border border-black/10 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)]"
                  >
                    {/* Zoom lento e controlado (scale 1.05 em 0.7s) */}
                    <img
                      src={exp.image}
                      alt={exp.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                    />

                    {/* Camada escura escalonada (duration-500: bg-black/0 -> bg-black/35) */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-500 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

                    <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between z-10 text-white">
                      <div className="flex justify-between items-center text-xs font-sans text-white/80 tabular-nums">
                        {/* Tag superior com fade duration-300 e backdrop-blur-md */}
                        <div className="flex items-center gap-2 px-2.5 py-1 rounded-[3px] bg-black/30 backdrop-blur-md transition-opacity duration-300 opacity-85 group-hover:opacity-100">
                          <span className="font-mono">0{exp.id}</span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.category}</span>
                        </div>

                        {/* Botão circular que sobe de translate-y-4 opacity-0 -> translate-y-0 opacity-100 em duration-500 + micro-scale no ícone (group-hover:scale-110) */}
                        <span className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-md">
                          <ArrowUpRight
                            size={15}
                            className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                          />
                        </span>
                      </div>

                      {/* Textos inferiores com atraso escalonado (delay-100 na categoria, delay-150 no título) */}
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/65 mb-1 transition-transform duration-500 delay-100 group-hover:-translate-y-1">
                          Experimento 0{exp.id} · {exp.category}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-clash font-semibold tracking-tight text-white transition-transform duration-500 delay-150 group-hover:-translate-y-1">
                          {exp.title}
                        </h3>
                      </div>
                    </div>
                  </a>
                </Tilt>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Lab;
