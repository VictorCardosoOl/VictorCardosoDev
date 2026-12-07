import React, { useState, useRef, useEffect } from 'react';
import { Reveal } from './ui/Reveal';
import { ScrollTextReveal } from './ui/TextReveal';
import { ArchiveLine } from './ui/ArchiveLine';
import { Magnetic } from './ui/Magnetic';
import ContentModal from './ui/ContentModal';
import { ResumeContent } from './ResumeContent';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const img1Ref    = useRef<HTMLImageElement>(null);
  const img2Ref    = useRef<HTMLImageElement>(null);
  const img3Ref    = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          img1Ref.current,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: img1Ref.current?.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );

        gsap.fromTo(
          img2Ref.current,
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: img2Ref.current?.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          }
        );

        gsap.fromTo(
          img3Ref.current,
          { yPercent: -6 },
          {
            yPercent: 14,
            ease: 'none',
            scrollTrigger: {
              trigger: img3Ref.current?.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-paper py-24 md:py-32 border-t border-black/10 flex flex-col justify-center relative z-10"
    >
      <div className="w-full max-w-[1920px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        <ArchiveLine index="03" label="Perfil & Trajetória" className="mb-8" />

        {/* Top Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20 md:mb-28 items-start">
          {/* Left Column: Kicker, Credentials & Resume CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <Reveal width="100%">
              <div className="space-y-4 border-t border-black/10 pt-6 text-xs font-sans text-black/70">
                <div className="flex justify-between items-baseline gap-4">
                  <span className="text-black/45">Atuação Atual</span>
                  <span className="font-semibold text-black text-right">Supervisor de Operações · Wise System</span>
                </div>
                <div className="flex justify-between items-baseline gap-4 border-t border-black/10 pt-4">
                  <span className="text-black/45">Formação</span>
                  <span className="font-semibold text-black text-right">Ciência da Computação · Anhembi Morumbi</span>
                </div>
                <div className="flex justify-between items-baseline gap-4 border-t border-black/10 pt-4">
                  <span className="text-black/45">Base</span>
                  <span className="font-mono text-black text-right">São Paulo, SP — Brasil</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <Magnetic strength={0.25}>
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="group inline-flex items-center gap-2 bg-petrol-accent hover:bg-[#d8d8d8] text-petrol-base font-sans font-semibold text-xs md:text-[13px] tracking-[-0.01em] px-5 py-3 rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap w-fit"
                >
                  Ver Currículo Completo{' '}
                  <ArrowUpRight
                    size={14}
                    className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                  />
                </button>
              </Magnetic>
            </Reveal>
          </div>

          {/* Right Column: Dual-Font Editorial Statement with Scroll Scrub Reveal */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <ScrollTextReveal
              as="h2"
              start="top 85%"
              end="bottom 45%"
              initialOpacity={0.15}
              className="text-petrol-base tracking-[-0.03em] leading-[1.05] mb-8"
              style={{ fontSize: 'clamp(2.1rem, 3.8vw, 4rem)' }}
              segments={[
                { text: 'Eu sou Victor Cardoso.', className: 'font-clash font-semibold' },
                {
                  text: 'Construo sistemas resilientes, lidero operações técnicas e transformo complexidade corporativa em código limpo.',
                  className: 'font-serif font-normal text-[1.06em]',
                },
              ]}
            />
            <ScrollTextReveal
              as="p"
              start="top 88%"
              end="bottom 55%"
              initialOpacity={0.18}
              className="text-sm md:text-[15px] text-black/80 font-sans leading-relaxed max-w-[62ch]"
            >
              Com trajetória na interseção entre engenharia de software, análise de sistemas e liderança operacional, traduzo regras de negócio críticas em arquiteturas estáveis e interfaces que respeitam o tempo do usuário.
            </ScrollTextReveal>
          </div>
        </div>

        {/* Bottom Section: Editorial Parallax Triptych */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">

          {/* Imagem 1 */}
          <Reveal delay={150} width="100%">
            <div className="flex flex-col gap-3">
              <div className="aspect-[3/4] overflow-hidden bg-[#F5F5F5]">
                <img
                  ref={img1Ref}
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
                  alt="Estrutura e Engenharia"
                  referrerPolicy="no-referrer"
                  className="w-full h-[115%] object-cover grayscale will-change-transform"
                />
              </div>
              <div className="flex justify-between items-center text-xs font-sans text-black/50">
                <span className="font-mono tabular-nums">01</span>
                <span>Estrutura & Rigor Técnico</span>
              </div>
            </div>
          </Reveal>

          {/* Imagem 2 — foto do Victor + modal CV */}
          <Reveal delay={250} width="100%">
            <div className="flex flex-col gap-3">
              <div
                className="aspect-[3/4] overflow-hidden bg-[#F5F5F5] cursor-pointer group relative"
                onClick={() => setIsResumeOpen(true)}
              >
                <img
                  ref={img2Ref}
                  src="/profile.jpg"
                  alt="Victor Cardoso"
                  className="w-full h-[120%] object-cover grayscale will-change-transform"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center">
                  <span className="text-white font-sans font-semibold text-xs px-5 py-3 rounded-[4px] bg-black/75 backdrop-blur-md opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 inline-flex items-center gap-1.5">
                    Abrir Currículo{' '}
                    <ArrowUpRight
                      size={14}
                      className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                    />
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center text-xs font-sans text-black/50">
                <span className="font-mono tabular-nums">02</span>
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="group text-black font-semibold hover:opacity-50 transition-opacity inline-flex items-center gap-1"
                >
                  Trajetória Profissional{' '}
                  <ArrowUpRight
                    size={12}
                    className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                  />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Imagem 3 */}
          <Reveal delay={350} width="100%">
            <div className="flex flex-col gap-3">
              <div className="aspect-[3/4] overflow-hidden bg-[#F5F5F5]">
                <img
                  ref={img3Ref}
                  src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"
                  alt="Escala e Horizonte"
                  referrerPolicy="no-referrer"
                  className="w-full h-[120%] object-cover grayscale will-change-transform"
                />
              </div>
              <div className="flex justify-between items-center text-xs font-sans text-black/50">
                <span className="font-mono tabular-nums">03</span>
                <span>Visão Sistêmica & Escala</span>
              </div>
            </div>
          </Reveal>

        </div>
      </div>

      {/* Modal CV */}
      <ContentModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        title="Currículo Profissional"
        category="Sobre"
      >
        <ResumeContent />
      </ContentModal>
    </section>
  );
};

export default About;
