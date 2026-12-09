import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { ScrollTextReveal } from './ui/TextReveal';
import { ArchiveLine } from './ui/ArchiveLine';
import { Magnetic } from './ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

const FAQ_ITEMS = [
  {
    id: 1,
    question: 'Qual o valor do investimento?',
    answer:
      'Os valores variam de acordo com a complexidade e escopo do projeto. Cada solução é dimensionada sob medida para atender às necessidades específicas da sua operação. Entre em contato para um diagnóstico técnico e proposta detalhada.',
  },
  {
    id: 2,
    question: 'Como funciona o processo de criação?',
    answer:
      'O processo é dividido em quatro etapas claras: Imersão (mapeamento de regras de negócio), Estratégia (arquitetura e prototipagem), Engenharia (desenvolvimento com código limpo) e Sustentação (testes, deploy e acompanhamento).',
  },
  {
    id: 3,
    question: 'Qual o prazo médio de entrega?',
    answer:
      'Aplicações e interfaces focadas geralmente levam de 4 a 6 semanas. Plataformas SaaS completas ou integrações sistêmicas corporativas levam de 8 a 12 semanas, com entregas incrementais semanais.',
  },
  {
    id: 4,
    question: 'Você oferece suporte pós-lançamento?',
    answer:
      'Sim. Ofereço acompanhamento contínuo, documentação técnica completa (KB), treinamento de equipes e evolução arquitetural para garantir estabilidade e segurança em produção.',
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (listRef.current) {
        const items = listRef.current.querySelectorAll('.faq-item');
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="faq"
      ref={containerRef}
      className="py-20 md:py-32 2xl:py-40 3xl:py-48 bg-paper text-petrol-base border-t border-black/10 relative z-10 overflow-hidden"
    >
      <div className="w-full max-w-[1920px] 3xl:max-w-[2100px] 4xl:max-w-[2400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 2xl:px-20 3xl:px-28">
        <ArchiveLine index="06" label="Dúvidas Frequentes" className="mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 2xl:gap-24">
          {/* Coluna Esquerda */}
          <div className="lg:col-span-5">
            <div className="max-w-lg 2xl:max-w-xl">
              <ScrollTextReveal
                as="h2"
                className="text-petrol-base tracking-[-0.03em] leading-[1.04] mb-6"
                style={{ fontSize: 'clamp(1.85rem, 4vw, 4.5rem)' }}
                segments={[
                  { text: 'Perguntas comuns.', className: 'font-clash font-semibold' },
                  {
                    text: 'Clareza antes da primeira linha de código.',
                    className: 'font-serif font-normal text-[1.06em]',
                  },
                ]}
              />

              <ScrollTextReveal
                as="p"
                className="text-sm md:text-[15px] 2xl:text-base text-black/80 leading-relaxed font-sans mb-8 max-w-[55ch]"
              >
                A transparência técnica é a base de qualquer projeto bem-sucedido. Caso sua dúvida seja específica ao seu cenário, fale diretamente comigo.
              </ScrollTextReveal>

              <Magnetic strength={0.25}>
                <a
                  href={CONTACT_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-[44px] inline-flex items-center gap-2 bg-petrol-accent hover:bg-[#d8d8d8] text-petrol-base font-sans font-semibold text-xs md:text-[13px] tracking-[-0.01em] px-5 py-3 rounded-[4px] transition-all duration-300 hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
                >
                  Conversar no WhatsApp{' '}
                  <ArrowUpRight
                    size={14}
                    className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                  />
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Coluna Direita */}
          <div ref={listRef} className="lg:col-span-7 flex flex-col">
            <div className="border-t border-black/10">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.id} className="faq-item border-b border-black/10">
                    <button
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="w-full py-6 sm:py-7 md:py-8 min-h-[48px] flex justify-between items-center gap-4 sm:gap-6 text-left group focus:outline-none"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                        <span className="font-mono text-xs text-black/40 tabular-nums shrink-0">
                          0{item.id}
                        </span>
                        {/* Título aberto desloca translate-x-2 sm:translate-x-4 em duration-500 (§5.6) */}
                        <h3
                          className={`text-lg sm:text-xl md:text-2xl 2xl:text-3xl font-clash font-semibold tracking-tight transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen
                              ? 'text-black translate-x-2 sm:translate-x-4'
                              : 'text-black/75 group-hover:text-black'
                          }`}
                        >
                          {item.question}
                        </h3>
                      </div>

                      {/* Círculo do + rotacionado com inversão de cor (§5.6) — 44×44px touch target */}
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? 'bg-black text-white rotate-45'
                            : 'bg-black/[0.04] text-black/60 group-hover:bg-black group-hover:text-white'
                        }`}
                      >
                        <Plus size={15} />
                      </div>
                    </button>

                    <div
                      className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        maxHeight: isOpen ? '360px' : '0px',
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <p className="text-sm md:text-[15px] 2xl:text-base text-black/70 max-w-[62ch] leading-relaxed pb-7 sm:pb-8 pl-0 sm:pl-14 font-sans">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
