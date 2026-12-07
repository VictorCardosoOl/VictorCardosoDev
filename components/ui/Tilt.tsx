import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface TiltProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;     // Intensidade da rotação (±8° a ±15°, padrão: 10)
  perspective?: number;  // Perspectiva CSS (padrão: 1000)
  glare?: boolean;       // Brilho especular diagonal suave no hover
}

const Tilt: React.FC<TiltProps> = ({
  children,
  className = '',
  strength = 10,
  perspective = 1000,
  glare = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  // Motion Values normalizados (-0.5 a 0.5) — zero re-renders
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Física de mola Heavy Luxury
  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [strength, -strength]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-strength, strength]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const mouseXFromCenter = (e.clientX - rect.left) / rect.width - 0.5;
    const mouseYFromCenter = (e.clientY - rect.top) / rect.height - 0.5;

    x.set(mouseXFromCenter);
    y.set(mouseYFromCenter);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`group/tilt relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective,
        transformStyle: 'preserve-3d',
      }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full relative"
      >
        {children}

        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-tr from-white/0 via-white/60 to-white/0 opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-700"
            style={{ mixBlendMode: 'soft-light' }}
          />
        )}
      </motion.div>
    </motion.div>
  );
};

export default Tilt;