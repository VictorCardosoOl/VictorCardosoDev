import React, { useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

interface MagneticProps {
  children: React.ReactElement;
  strength?: number; // Intensidade da atração (0.2 a 0.4, padrão 0.3)
  className?: string;
}

/**
 * Componente: Magnetic
 * --------------------
 * Atração magnética ao cursor baseada em useMotionValue + useSpring
 * ({ damping: 15, stiffness: 150, mass: 0.1 }) com ZERO re-renders do React.
 */
export const Magnetic: React.FC<MagneticProps> = ({
  children,
  strength = 0.3,
  className = 'inline-block',
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const motionX = useSpring(rawX, springConfig);
  const motionY = useSpring(rawY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();

    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);

    rawX.set(middleX * strength);
    rawY.set(middleY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: motionX, y: motionY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
