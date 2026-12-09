import React, { useState } from 'react';
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useLenis } from '../ScrollContext';
import Magnetic from './Magnetic';

const BackToTop: React.FC = () => {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (typeof window === 'undefined') return;
    const shouldShow =
      latest + window.innerHeight >= document.documentElement.scrollHeight - 150;
    setIsVisible((prev) => (prev !== shouldShow ? shouldShow : prev));
  });

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[max(2rem,env(safe-area-inset-bottom))] right-24 z-40 hidden md:block"
        >
          <Magnetic strength={0.3}>
            <button
              onClick={scrollToTop}
              className="flex items-center justify-center w-12 h-12 rounded-full border border-petrol-base/15 bg-paper/90 backdrop-blur-md text-petrol-base hover:bg-petrol-base hover:text-white transition-all duration-300 hover:-translate-y-0.5 active:scale-95 shadow-sm hover:shadow-lg group"
              aria-label="Voltar ao topo"
            >
              <ArrowUp
                size={16}
                className="group-hover:-translate-y-1 transition-transform duration-300"
              />
            </button>
          </Magnetic>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;