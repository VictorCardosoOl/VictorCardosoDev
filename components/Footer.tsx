import React, { useRef, useEffect } from 'react';
import { CONTACT_INFO } from '../constants';
import { usePageTransition } from './ui/PageTransition';
import { FlipLink } from './ui/FlipLink';
import { Magnetic } from './ui/Magnetic';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const { transitionTo } = usePageTransition();
  const year = new Date().getFullYear();

  const footerRef  = useRef<HTMLElement>(null);
  const victorRef  = useRef<HTMLHeadingElement>(null);
  const topGridRef = useRef<HTMLDivElement>(null);

  // ── Parallax inverso no texto "Victor" (28vw, yPercent: 8 -> -10, scrub: 1.5) ──
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        if (!victorRef.current || !footerRef.current) return;

        gsap.fromTo(
          victorRef.current,
          { yPercent: 8 },
          {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 1.5,
            },
          }
        );
      }, footerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // ── Entrada do grid superior ────────────────────────────────────
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (topGridRef.current) topGridRef.current.style.opacity = '1';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        topGridRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const navLinks = [
    { label: 'Início',    href: '#hero'     },
    { label: 'Obras',     href: '#projects' },
    { label: 'Expertise', href: '#services' },
    { label: 'Perfil',    href: '#about'    },
    { label: 'Dúvidas',   href: '#faq'      },
  ];

  return (
    <footer
      ref={footerRef}
      id="site-footer"
      className="relative bg-paper text-petrol-base w-full flex flex-col overflow-hidden z-20 pt-16 md:pt-24 2xl:pt-32 border-t border-black/10"
    >
      {/* Grid superior */}
      <div
        ref={topGridRef}
        className="px-5 sm:px-8 md:px-12 lg:px-16 2xl:px-20 3xl:px-28 w-full max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 md:gap-6 mb-14 md:mb-16"
        style={{ opacity: 0 }}
      >
        {/* Left: Social & Contact com Magnetic */}
        <div className="flex flex-col gap-2 text-xs md:text-sm font-sans tracking-tight">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="w-24 opacity-60 shrink-0">social media:</span>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              {CONTACT_INFO.socials.map((social, idx) => (
                <Magnetic key={idx} strength={0.25}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center hover:opacity-40 transition-opacity"
                  >
                    {social.name}
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="w-24 opacity-60 shrink-0">say hello:</span>
            <Magnetic strength={0.2}>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="min-h-[44px] inline-flex items-center hover:opacity-40 transition-opacity break-all"
              >
                {CONTACT_INFO.email}
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Center: Endereços */}
        <div className="flex flex-col sm:flex-row items-start text-left text-xs md:text-sm gap-8 md:gap-14 2xl:gap-20">
          <div className="flex flex-col gap-1">
            <span className="block font-bold uppercase tracking-widest opacity-40 mb-2 text-[9px]">O Estúdio</span>
            <span className="font-serif text-base font-medium">Estúdio Formosa</span>
            <span className="opacity-80">Vila Formosa, São Paulo</span>
            <span className="opacity-80">Brasil</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="block font-bold uppercase tracking-widest opacity-40 mb-2 text-[9px]">Escritório</span>
            <span className="font-serif text-base font-medium">Escritório do Tatuapé</span>
            <span className="opacity-80">Tatuapé, São Paulo</span>
            <span className="opacity-80">Brasil</span>
          </div>
        </div>

        {/* Right: Navigation com FlipLink */}
        <div className="flex justify-start md:justify-end text-xs md:text-sm font-sans tracking-tight">
          <div className="flex gap-4 md:gap-6 flex-wrap md:justify-end items-center">
            {navLinks.map((link) => (
              <div key={link.href} className="min-h-[44px] inline-flex items-center">
                <FlipLink
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    transitionTo(link.href);
                  }}
                  className="text-xs md:text-sm text-black hover:text-black/40"
                >
                  {link.label}
                </FlipLink>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nome gigante com parallax inverso */}
      <div className="relative w-full flex flex-col justify-center items-center overflow-hidden mt-auto">
        <h1
          ref={victorRef}
          className="text-[27vw] sm:text-[28vw] leading-[0.8] font-serif font-light text-black tracking-tight select-none will-change-transform"
        >
          Victor
        </h1>
        <div className="w-full flex justify-center text-center pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] px-5 opacity-60 text-[10px] font-sans">
          <span>© {year} Victor Cardoso | Design & Engenharia</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
