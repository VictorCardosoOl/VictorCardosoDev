
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface TextSegment {
  text: string;
  className?: string;
}

interface ScrollTextRevealProps {
  children?: string;
  segments?: TextSegment[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  style?: React.CSSProperties;
  initialOpacity?: number;
  start?: string;
  end?: string;
  scrub?: boolean | number;
}

export const ScrollTextReveal: React.FC<ScrollTextRevealProps> = ({
  children,
  segments,
  className = '',
  as: Component = 'div',
  style,
  initialOpacity = 0.16,
  start = 'top 88%',
  end = 'bottom 52%',
  scrub = true,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  const normalizedSegments: TextSegment[] =
    segments && segments.length > 0
      ? segments
      : children
      ? [{ text: children }]
      : [];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const words = el.querySelectorAll<HTMLSpanElement>('.scroll-reveal-word');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: initialOpacity },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: el,
            start,
            end,
            scrub,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [initialOpacity, start, end, scrub]);

  let wordCounter = 0;

  return (
    <Component
      ref={containerRef as any}
      className={className}
      style={style}
    >
      {normalizedSegments.map((seg, segIdx) => {
        const words = seg.text.trim().split(/\s+/).filter(Boolean);
        return (
          <React.Fragment key={segIdx}>
            {words.map((word, wIdx) => {
              const currentKey = `${segIdx}-${wIdx}-${wordCounter++}`;
              const isLastWordInLastSeg =
                segIdx === normalizedSegments.length - 1 &&
                wIdx === words.length - 1;

              return (
                <React.Fragment key={currentKey}>
                  <span
                    className={`scroll-reveal-word ${seg.className || ''}`}
                    style={{ opacity: initialOpacity }}
                  >
                    {word}
                  </span>
                  {!isLastWordInLastSeg && ' '}
                </React.Fragment>
              );
            })}
          </React.Fragment>
        );
      })}
    </Component>
  );
};

export const TextReveal = ScrollTextReveal;
export default ScrollTextReveal;


