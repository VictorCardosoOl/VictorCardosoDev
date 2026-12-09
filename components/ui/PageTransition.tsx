import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLenis } from '../ScrollContext';

const MotionDiv = motion.div as any;

const VALID_HOME_SECTIONS = new Set([
  'hero',
  'projects',
  'services',
  'about',
  'process',
  'lab',
  'faq',
  'site-footer',
]);

const isPathNotFound = (pathname: string) => {
  return pathname !== '/' && pathname !== '/index.html' && pathname !== '';
};

interface PageTransitionContextType {
  transitionTo: (href: string) => void;
  isNotFound: boolean;
  triggerNotFound: (badPath?: string) => void;
  goHome: () => void;
}

const PageTransitionContext = createContext<PageTransitionContextType | null>(null);

export const usePageTransition = () => {
  const context = useContext(PageTransitionContext);
  if (!context) {
    return {
      transitionTo: (href: string) => {
        const targetId = href.replace('#', '');
        const element = document.getElementById(targetId);
        element?.scrollIntoView({ behavior: 'smooth' });
      },
      isNotFound: false,
      triggerNotFound: () => {},
      goHome: () => {
        window.location.href = '/';
      },
    };
  }
  return context;
};

export const PageTransitionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [targetHref, setTargetHref] = useState<string | null>(null);
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return isPathNotFound(window.location.pathname);
    }
    return false;
  });

  const lenis = useLenis();

  const triggerNotFound = useCallback(
    (badPath = '/404') => {
      if (isAnimating) return;
      setTargetHref(`__404__:${badPath}`);
      setIsAnimating(true);
    },
    [isAnimating]
  );

  const goHome = useCallback(() => {
    if (isAnimating) return;
    setTargetHref('/');
    setIsAnimating(true);
  }, [isAnimating]);

  const transitionTo = useCallback(
    (href: string) => {
      if (isAnimating) return;

      // Rota quebrada ou link vazio ('#', '', '/rota-inexistente')
      if (!href || href === '#' || href === '#404') {
        triggerNotFound('/404');
        return;
      }

      if (href.startsWith('/') && href !== '/' && href !== '/index.html') {
        triggerNotFound(href);
        return;
      }

      if (href.startsWith('#')) {
        const targetId = href.replace('#', '');
        const existsInDom =
          typeof document !== 'undefined' && !!document.getElementById(targetId);
        if (!existsInDom && !VALID_HOME_SECTIONS.has(targetId)) {
          triggerNotFound(`/${targetId}`);
          return;
        }
      }

      setTargetHref(href);
      setIsAnimating(true);
    },
    [isAnimating, triggerNotFound]
  );

  // Sincroniza botão Voltar/Avançar do navegador (popstate)
  useEffect(() => {
    const handlePopState = () => {
      setIsNotFound(isPathNotFound(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Interceptador global de links quebrados (<a href="#"> ou rotas internas inexistentes)
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest('a');
      if (!anchor) return;

      const rawHref = anchor.getAttribute('href');
      if (rawHref === null) return;

      const trimmed = rawHref.trim();

      // Ignora links externos reais (http, https, mailto, tel)
      if (
        trimmed.startsWith('http://') ||
        trimmed.startsWith('https://') ||
        trimmed.startsWith('mailto:') ||
        trimmed.startsWith('tel:')
      ) {
        return;
      }

      // Ignora downloads de arquivos estáticos (/assets/...)
      if (anchor.hasAttribute('download') || trimmed.startsWith('/assets/')) {
        return;
      }

      // 1. Links vazios ou placeholder '#' (ex: botões de deploy não configurados)
      if (trimmed === '' || trimmed === '#' || trimmed === '#404') {
        e.preventDefault();
        e.stopPropagation();
        // Fecha modal aberto caso o clique tenha vindo de dentro de um modal
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        triggerNotFound('/pagina-nao-encontrada');
        return;
      }

      // 2. Rotas internas não mapeadas (/qualquer-coisa)
      if (trimmed.startsWith('/') && trimmed !== '/' && trimmed !== '/index.html') {
        e.preventDefault();
        e.stopPropagation();
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        triggerNotFound(trimmed);
        return;
      }

      // 3. Âncoras # inexistentes
      if (trimmed.startsWith('#') && trimmed.length > 1) {
        const id = trimmed.slice(1);
        if (!document.getElementById(id) && !VALID_HOME_SECTIONS.has(id)) {
          e.preventDefault();
          e.stopPropagation();
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
          triggerNotFound(`/${id}`);
        }
      }
    };

    document.addEventListener('click', handleGlobalClick, true);
    return () => document.removeEventListener('click', handleGlobalClick, true);
  }, [triggerNotFound]);

  useEffect(() => {
    if (isAnimating && targetHref) {
      const scrollTimer = setTimeout(() => {
        // Caso 1: Acionando a página 404
        if (targetHref.startsWith('__404__:')) {
          const badPath = targetHref.replace('__404__:', '') || '/404';
          if (window.location.pathname !== badPath) {
            window.history.pushState({}, '', badPath);
          }
          setIsNotFound(true);
          if (lenis) {
            lenis.scrollTo(0, { immediate: true, force: true });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
          return;
        }

        // Caso 2: Voltando para a Home ('/' ou '#hero')
        if (targetHref === '/' || targetHref === '#hero') {
          if (window.location.pathname !== '/') {
            window.history.pushState({}, '', '/');
          }
          setIsNotFound(false);
          if (lenis) {
            lenis.scrollTo(0, { immediate: true, force: true });
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
          return;
        }

        // Caso 3: Navegando para uma seção válida da Home (mesmo estando na 404)
        const targetId = targetHref.replace('#', '');
        if (isNotFound) {
          if (window.location.pathname !== '/') {
            window.history.pushState({}, '', '/');
          }
          setIsNotFound(false);
          setTimeout(() => {
            const element = document.getElementById(targetId);
            if (element) {
              if (lenis) {
                lenis.scrollTo(element, { immediate: true, force: true, offset: 0 });
              } else {
                element.scrollIntoView({ behavior: 'auto' });
              }
            }
          }, 120);
        } else {
          const element = document.getElementById(targetId);
          if (element) {
            if (lenis) {
              lenis.scrollTo(element, { immediate: true, force: true, offset: 0 });
            } else {
              element.scrollIntoView({ behavior: 'auto' });
            }
          }
        }
      }, 500);

      const endTimer = setTimeout(() => {
        setIsAnimating(false);
        setTargetHref(null);
      }, 1000);

      return () => {
        clearTimeout(scrollTimer);
        clearTimeout(endTimer);
      };
    }
  }, [isAnimating, targetHref, lenis, isNotFound]);

  return (
    <PageTransitionContext.Provider
      value={{ transitionTo, isNotFound, triggerNotFound, goHome }}
    >
      {children}
      <AnimatePresence mode="wait">
        {isAnimating && (
          <MotionDiv
            key="page-transition-curtain"
            initial={{ scaleY: 0, transformOrigin: 'bottom' }}
            animate={{ scaleY: 1, transformOrigin: 'bottom' }}
            exit={{ scaleY: 0, transformOrigin: 'top' }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-[99999] bg-[#000000] flex items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-white font-serif text-3xl font-medium opacity-20"
            >
              V.
            </motion.div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </PageTransitionContext.Provider>
  );
};