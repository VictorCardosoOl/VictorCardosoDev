import React, { useState, useRef, useEffect } from 'react';
import { PROJECTS } from '../constants';
import ContentModal from './ui/ContentModal';
import { ProjectDetailContent } from './ProjectDetailContent';
import { ArchiveLine } from './ui/ArchiveLine';
import clsx from 'clsx';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prevActiveRef = useRef(0);

  // Refs
  const sectionRef  = useRef<HTMLElement>(null);
  const imageRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const imgElemRefs = useRef<(HTMLImageElement | null)[]>([]);
  const rowRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);

  // ── 1. SCROLL-SPY (rootMargin -49% 0px -49% 0px) ────────────
  useEffect(() => {
    const obs: IntersectionObserver[] = [];
    imageRefs.current.forEach((el, idx) => {
      if (!el) return;
      const o = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIndex(idx);
        },
        { rootMargin: '-49% 0px -49% 0px', threshold: 0 }
      );
      o.observe(el);
      obs.push(o);
    });
    return () => obs.forEach((o) => o.disconnect());
  }, []);

  // ── 2. Animação sincronizada da lista esquerda e legenda na troca do activeIndex ──
  useEffect(() => {
    const prev = prevActiveRef.current;
    const curr = activeIndex;
    prevActiveRef.current = curr;

    if (prev === curr) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const prevRow = rowRefs.current[prev];
    if (prevRow) {
      gsap.to(prevRow, { opacity: 0.22, duration: 0.4, ease: 'power2.out' });
    }

    const currRow = rowRefs.current[curr];
    if (currRow) {
      gsap.fromTo(
        currRow,
        { opacity: 0.22, x: -6 },
        { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }
      );
    }

    const currCaption = captionRefs.current[curr];
    if (currCaption) {
      gsap.fromTo(
        currCaption,
        { opacity: 0, y: 12, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }
      );
    }
  }, [activeIndex]);

  // ── 3. Zoom lento e controlado nas imagens (scale: 1.05 em 0.7s, power2.out) ──
  const handleImageEnter = (idx: number) => {
    const img = imgElemRefs.current[idx];
    if (img) {
      gsap.to(img, {
        scale: 1.05,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handleImageLeave = (idx: number) => {
    const img = imgElemRefs.current[idx];
    if (img) {
      gsap.to(img, {
        scale: 1,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handleOpen  = (p: typeof PROJECTS[0]) => setSelectedProject(p);
  const handleClose = () => setSelectedProject(null);
  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.title === selectedProject.title);
    const nextIndex = (currentIndex + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  return (
    <section ref={sectionRef} id="projects" className="w-full bg-paper relative border-b border-black/10">
      <div className="w-full flex flex-col lg:flex-row items-start">

        {/* ── LEFT COLUMN (Sticky em desktop durante toda a rolagem dos projetos) ── */}
        <div
          className="hidden lg:flex lg:w-1/2 lg:sticky lg:top-0 h-[100dvh] flex-col justify-between py-14 pl-16 pr-12 bg-paper border-r border-black/10 z-10 shrink-0"
        >
          <div>
            <ArchiveLine index="01" label="Obras Selecionadas" className="mb-3" />
            <h2
              className="text-petrol-base tracking-[-0.03em] leading-[0.98]"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 4.25rem)' }}
            >
              <span className="font-clash font-semibold">Engenharia aplicada.</span>{' '}
              <span className="font-serif font-normal text-[1.06em]">
                Arquitetura limpa e impacto mensurável.
              </span>
            </h2>
          </div>

          {/* Active project summary preview */}
          <div className="my-auto max-w-md">
            <p className="font-mono text-[11px] text-black/45 mb-2 tabular-nums">
              {(activeIndex + 1).toString().padStart(2, '0')} / {PROJECTS.length.toString().padStart(2, '0')} · {PROJECTS[activeIndex]?.category}
            </p>
            <p className="font-sans text-sm text-black/70 leading-relaxed mb-4">
              {PROJECTS[activeIndex]?.description}
            </p>
            {PROJECTS[activeIndex]?.caseStudy?.result && (
              <p className="font-serif italic text-lg text-black">
                “{PROJECTS[activeIndex].caseStudy.result}”
              </p>
            )}
          </div>

          {/* Lista de linhas editoriais interativas */}
          <div className="flex flex-col border-t border-black/10">
            {PROJECTS.map((project, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={idx}
                  ref={(el) => { rowRefs.current[idx] = el; }}
                  onClick={() => handleOpen(project)}
                  style={{ opacity: isActive ? 1 : 0.22 }}
                  className="flex justify-between items-center py-4 px-2 -mx-2 border-b border-black/10 cursor-pointer group hover:bg-black/[0.025] transition-colors duration-300"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-black/45 tabular-nums">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <span
                      className={clsx(
                        'text-lg tracking-tight transition-all duration-300 group-hover:italic',
                        isActive
                          ? 'font-clash font-semibold text-black'
                          : 'font-serif text-[1.15rem] text-black'
                      )}
                    >
                      {project.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-sans text-black/60 tabular-nums">
                    <span className="transition-opacity duration-500">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{project.year}</span>
                    <span className="w-6 h-6 rounded-[4px] bg-black/[0.05] text-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300 ml-1">
                      <ArrowUpRight
                        size={12}
                        className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                      />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── RIGHT COLUMN (scrolls naturally) ─────────────────── */}
        <div className="w-full lg:w-1/2 flex flex-col">
          {/* Mobile Header */}
          <div className="lg:hidden px-6 pt-16 pb-8">
            <ArchiveLine index="01" label="Obras Selecionadas" className="mb-3" />
            <h2 className="text-3xl font-clash font-semibold tracking-tight text-black leading-tight">
              Engenharia aplicada.{' '}
              <span className="font-serif font-normal text-[1.06em]">
                Impacto mensurável.
              </span>
            </h2>
          </div>

          {PROJECTS.map((project, index) => (
            <div
              key={index}
              ref={(el) => { imageRefs.current[index] = el; }}
              className="relative w-full overflow-hidden cursor-pointer group bg-[#F5F5F5] border-b border-black/10 last:border-b-0"
              style={{ height: '100dvh' }}
              onClick={() => handleOpen(project)}
              onMouseEnter={() => handleImageEnter(index)}
              onMouseLeave={() => handleImageLeave(index)}
            >
              <img
                ref={(el) => { imgElemRefs.current[index] = el; }}
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover will-change-transform"
              />

              {/* Overlay escalonado no hover + Scrim de contraste */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-500 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

              {/* Bottom Editorial Caption Bar */}
              <div
                ref={(el) => { captionRefs.current[index] = el; }}
                className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex items-end justify-between gap-6 text-white"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-sans text-white/75 mb-2 tabular-nums transition-transform duration-500 delay-100 group-hover:-translate-y-0.5">
                    <span className="font-mono">{(index + 1).toString().padStart(2, '0')}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{project.year}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-clash font-semibold tracking-tight text-white transition-transform duration-500 delay-150 group-hover:-translate-y-0.5">
                    {project.title}
                  </h3>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-white bg-white/15 backdrop-blur-md px-4 py-2.5 rounded-[4px] group-hover:bg-white group-hover:text-black transition-all duration-300 group-hover:-translate-y-0.5 whitespace-nowrap shrink-0">
                  Estudo de Caso{' '}
                  <ArrowUpRight
                    size={14}
                    className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                  />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <ContentModal
        isOpen={!!selectedProject}
        onClose={handleClose}
        title={selectedProject?.title}
        category={selectedProject?.category}
      >
        {selectedProject && (
          <ProjectDetailContent project={selectedProject} onNext={handleNextProject} />
        )}
      </ContentModal>
    </section>
  );
};

export default Projects;
