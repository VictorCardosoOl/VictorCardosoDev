import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface ArchiveLineProps {
  index: string;
  label: string;
  className?: string;
}

export const ArchiveLine: React.FC<ArchiveLineProps> = ({
  index,
  label,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'start 0.6'],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

  return (
    <div
      ref={ref}
      className={`w-full flex items-center gap-4 py-3 select-none ${className}`}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-petrol-base/45 tabular-nums shrink-0">
        {index}
      </span>

      <div className="flex-1 h-[1px] bg-petrol-base/10 relative overflow-hidden">
        <motion.div
          style={{ scaleX, opacity, transformOrigin: 'left center' }}
          className="absolute top-0 left-0 w-full h-full bg-petrol-base/45"
        />
      </div>

      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-petrol-base/60 shrink-0">
        {label}
      </span>
    </div>
  );
};

export default ArchiveLine;