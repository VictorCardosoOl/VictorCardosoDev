import React, { useRef, useEffect, useCallback } from 'react';
import { SERVICES } from '../constants';
import { ScrollTextReveal } from './ui/TextReveal';
import { ArchiveLine } from './ui/ArchiveLine';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function useStableCallback<T extends (...args: any[]) => any>(fn: T): T {
  const ref = useRef(fn);
  ref.current = fn;
  return useCallback((...args: any[]) => ref.current(...args), []) as T;
}

const Services: React.FC = () => {
  const openIndexRef   = useRef<number | null>(null);
  const containerRef   = useRef<HTMLElement>(null);
  const panelRefs      = useRef<(HTMLDivElement | null)[]>([]);
  const badgeRefs      = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs       = useRef<(SVGSVGElement | null)[]>([]);
  const titleRefs      = useRef<(HTMLHeadingElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const rows = containerRef.current?.querySelectorAll('.svc-row');
      if (rows) {
        gsap.fromTo(
          rows,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const toggle = useStableCallback((idx: number) => {
    const panel  = panelRefs.current[idx];
    const badges = badgeRefs.current[idx];
    const icon   = iconRefs.current[idx];
    const title  = titleRefs.current[idx];
    if (!panel) return;

    const isOpen = openIndexRef.current === idx;

    // Fecha o painel anterior se houver outro aberto (0.45s, power3.in)
    if (openIndexRef.current !== null && openIndexRef.current !== idx) {
      const prevIdx    = openIndexRef.current;
      const prevPanel  = panelRefs.current[prevIdx];
      const prevIcon   = iconRefs.current[prevIdx];
      const prevTitle  = titleRefs.current[prevIdx];
      const prevBadges = badgeRefs.current[prevIdx];

      if (prevPanel) {
        gsap.to(prevPanel, {
          height: 0,
          opacity: 0,
          duration: 0.45,
          ease: 'power3.in',
          onComplete: () => gsap.set(prevPanel, { display: 'none' }),
        });
      }
      if (prevIcon)   gsap.to(prevIcon,   { rotation: 0, duration: 0.35, ease: 'power2.out' });
      if (prevTitle)  gsap.to(prevTitle,  { color: 'rgba(0,0,0,0.75)', duration: 0.3 });
      if (prevBadges) gsap.to(prevBadges, { opacity: 1, duration: 0.25 });
    }

    if (isOpen) {
      gsap.to(panel, {
        height: 0,
        opacity: 0,
        duration: 0.45,
        ease: 'power3.in',
        onComplete: () => gsap.set(panel, { display: 'none' }),
      });
      if (icon)   gsap.to(icon,   { rotation: 0, duration: 0.35, ease: 'power2.out' });
      if (title)  gsap.to(title,  { color: 'rgba(0,0,0,0.75)', duration: 0.3 });
      if (badges) gsap.to(badges, { opacity: 1, duration: 0.25 });
      openIndexRef.current = null;
    } else {
      // Mede a altura real (offsetHeight) e anima 0 -> autoH em 0.5s power3.out
      gsap.set(panel, { display: 'block', height: 'auto', opacity: 1 });
      const autoH = panel.offsetHeight;
      gsap.fromTo(
        panel,
        { height: 0, opacity: 0 },
        { height: autoH, opacity: 1, duration: 0.5, ease: 'power3.out' }
      );

      // Cascata dos itens internos (opacity: 0, y: 10, scale: 0.92 -> 1, stagger: 0.04, delay: 0.2)
      const techItems = panel.querySelectorAll('.tech-item');
      if (techItems.length) {
        gsap.fromTo(
          techItems,
          { opacity: 0, y: 10, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            stagger: 0.04,
            delay: 0.2,
            ease: 'power2.out',
          }
        );
      }

      if (icon)   gsap.to(icon,   { rotation: 45, duration: 0.35, ease: 'power2.out' });
      if (title)  gsap.to(title,  { color: '#000000', duration: 0.3 });
      if (badges) gsap.to(badges, { opacity: 0, duration: 0.2 });
      openIndexRef.current = idx;
    }
  });

  return (
    <section
      id="services"
      ref={containerRef}
      className="w-full bg-paper py-20 md:py-32 2xl:py-40 3xl:py-48 border-t border-black/10"
    >
      <div className="max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 2xl:px-20 3xl:px-28">
        <ArchiveLine index="02" label="Expertise & Capacidades" className="mb-8 2xl:mb-12" />

        {/* ── Cabeçalho Editorial com Scroll Text Reveal ────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 md:mb-24 2xl:mb-28">
          <div className="lg:col-span-8">
            <ScrollTextReveal
              as="h2"
              className="text-petrol-base tracking-[-0.03em] leading-[1.02]"
              style={{ fontSize: 'clamp(1.95rem, 4.2vw, 4.75rem)' }}
              segments={[
                { text: 'O que eu ofereço.', className: 'font-clash font-semibold' },
                {
                  text: 'Da descoberta estratégica à entrega de sistemas maduros.',
                  className: 'font-serif font-normal text-[1.06em]',
                },
              ]}
            />
          </div>
          <ScrollTextReveal
            as="p"
            className="lg:col-span-4 text-sm 2xl:text-[15px] text-black/75 font-sans leading-relaxed lg:text-right max-w-[46ch] lg:ml-auto"
          >
            Arquiteturas escaláveis, integração sistêmica e engenharia de software voltada a resultados operacionais reais.
          </ScrollTextReveal>
        </div>

        {/* ── Acordeão Editorial (Zero Re-render) ───────────────── */}
        <div className="border-t border-black/10">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="svc-row border-b border-black/10">
              <button
                onClick={() => toggle(idx)}
                className="w-full py-6 md:py-9 2xl:py-11 min-h-[60px] flex items-center gap-4 sm:gap-6 md:gap-12 text-left group focus:outline-none hover:bg-black/[0.015] px-2 -mx-2 transition-colors duration-300"
              >
                {/* Índice tabular */}
                <span className="font-mono text-xs text-black/40 w-7 shrink-0 select-none tabular-nums">
                  {(idx + 1).toString().padStart(2, '0')}
                </span>

                {/* Título */}
                <h3
                  ref={(el) => { titleRefs.current[idx] = el; }}
                  className="flex-1 font-clash font-semibold tracking-tight transition-all duration-300 text-black/75 group-hover:text-black group-hover:translate-x-1 min-w-0"
                  style={{ fontSize: 'clamp(1.2rem, 2.4vw, 2.35rem)' }}
                >
                  {service.title}
                </h3>

                {/* Metadados sem pílulas (Zero-Pill Discipline) */}
                <div
                  ref={(el) => { badgeRefs.current[idx] = el; }}
                  className="hidden lg:flex items-center gap-2 text-xs font-sans text-black/45"
                >
                  {service.tags?.map((tag, i) => (
                    <React.Fragment key={i}>
                      {i > 0 && <span aria-hidden="true">·</span>}
                      <span>{tag}</span>
                    </React.Fragment>
                  ))}
                </div>

                {/* Ícone + que rotaciona 45deg para × via GSAP (Touch target 44x44px) */}
                <span
                  className="shrink-0 w-11 h-11 flex items-center justify-center rounded-[4px] bg-black/[0.04] text-black/60 group-hover:bg-black group-hover:text-white transition-colors duration-300"
                  aria-hidden
                >
                  <svg
                    ref={(el) => { iconRefs.current[idx] = el; }}
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                  >
                    <line x1="6" y1="0" x2="6" y2="12" stroke="currentColor" strokeWidth="1.3" />
                    <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </span>
              </button>

              {/* Painel expandível */}
              <div
                ref={(el) => { panelRefs.current[idx] = el; }}
                className="overflow-hidden"
                style={{ height: 0, display: 'none', opacity: 0 }}
              >
                <div className="pl-0 sm:pl-11 md:pl-[76px] pb-10 pt-2 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                  <p className="md:col-span-7 text-sm md:text-[15px] 2xl:text-base text-black/75 font-sans leading-relaxed max-w-[65ch]">
                    {service.description}
                  </p>

                  {service.techStack && service.techStack.length > 0 && (
                    <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-black/10 pt-4 md:pt-0 md:pl-8">
                      <p className="text-xs font-sans font-semibold text-black/45 mb-3">
                        Stack & Ferramentas
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono text-black/75">
                        {service.techStack.map((tech, i) => (
                          <span key={i} className="tech-item inline-flex items-center gap-2.5">
                            {i > 0 && <span className="text-black/30" aria-hidden="true">·</span>}
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;