import React from 'react';
import {
  MapPin,
  ArrowUpRight,
  Globe,
  ShieldCheck,
  Layers,
  Terminal,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import { Reveal } from './ui/Reveal';
import { motion } from 'motion/react';
import { CONTACT_INFO } from '../constants';

const B2B_PRACTICES = [
  {
    index: '01',
    title: 'Arquitetura de Plataformas Web & SaaS Sob Medida',
    scope: 'PRODUTOS DIGITAIS · CLOUD & EDGE',
    summary:
      'Desenvolvimento ponta a ponta de aplicações web críticas, painéis financeiros e plataformas multi-tenant com foco em baixíssima latência e código proprietário.',
    deliverables: [
      'Frontends de alta precisão em React 19, Next.js 14 e TypeScript estrito com 60fps constantes.',
      'Otimização agressiva de Core Web Vitals (LCP sub-segundo) e renderização híbrida na borda (Edge).',
      'Design Systems modulares e auditáveis que aceleram lançamentos de novas features pela sua equipe.',
    ],
  },
  {
    index: '02',
    title: 'Re-Engenharia Sistêmica & Integração de Ecossistemas',
    scope: 'APIS REST · SISTEMAS CORPORATIVOS · WEBSOCKETS',
    summary:
      'Interconexão segura entre ERPs, CRMs, gateways financeiros e bancos de dados legados, eliminando retrabalho manual e silos de informação na operação.',
    deliverables: [
      'Arquitetura de microsserviços e middlewares resilientes em Node.js com filas e cache distribuído (Redis).',
      'Ingestão e sincronização de eventos em tempo real via WebSockets com tratamento automático de falhas.',
      'Modernização progressiva de sistemas legados sem interromper a operação diária da empresa.',
    ],
  },
  {
    index: '03',
    title: 'Governança de Dados, SQL & Base de Conhecimento (KB)',
    scope: 'SQL SERVER · POSTGRESQL · DOCUMENTAÇÃO VIVA',
    summary:
      'Diagnóstico estrutural de bancos de dados, otimização de queries complexas e criação de bases de conhecimento técnicas para blindar a continuidade operacional.',
    deliverables: [
      'Auditoria e refatoração de procedures, índices e consultas críticas em SQL Server e PostgreSQL.',
      'Estruturação de Base de Conhecimento (KB) corporativa e playbooks de diagnóstico para reduzir tempo de SLA.',
      'Padronização de código, revisão arquitetural e transferência estruturada de know-how para times internos.',
    ],
  },
];

const ENGAGEMENT_MODELS = [
  {
    code: 'MODELO A',
    title: 'Escopo Fechado (Turnkey Delivery)',
    period: '4 a 12 Semanas',
    description:
      'Ideal para empresas que precisam projetar, construir e lançar uma nova plataforma, storefront headless ou refatoração completa com cronograma, orçamento e entregáveis rigorosamente definidos.',
  },
  {
    code: 'MODELO B',
    title: 'Partner de Engenharia & Advisory Técnico',
    period: 'Retainer Mensal',
    description:
      'Atuação estratégica contínua junto à diretoria ou time de tecnologia para liderar decisões de arquitetura, destravar gargalos de banco de dados/APIs e elevar o padrão de entrega.',
  },
];

const TECH_STACK = {
  engineering: [
    'React 19 & Next.js 14 (App Router)',
    'TypeScript Estrito & Arquitetura Limpa',
    'Node.js, REST APIs & WebSockets',
    'Design Systems & Motion Physics (GSAP)',
    'Testes Automatizados & CI/CD',
    'Edge Computing & AWS / Vercel',
  ],
  dataAndGovernance: [
    'SQL Server & PostgreSQL Avançado',
    'Modelagem Relacional & Tuning de Queries',
    'Redis & Estratégias de Cache',
    'Arquitetura de Base de Conhecimento (KB)',
    'Governança de SLAs e Observabilidade',
    'Auditoria de Performance & Segurança',
  ],
};

const STUDIO_GUARANTEES = [
  'Código 100% Proprietário & Sem Lock-in',
  'Atendimento Direto pelo Engenheiro-Chefe',
  'Documentação Técnica (KB) Inclusa',
  'Sigilo Corporativo (NDA Padrão)',
  'Arquitetura Pronta para Escala',
  'Entregas Incrementais Semanais',
];

export const ResumeContent: React.FC = () => {
  return (
    <div className="bg-[#FFFFFF] min-h-screen pb-24">
      {/* ── CABEÇALHO EXECUTIVO DO DOSSIÊ B2B ── */}
      <div className="w-full bg-[#0A0A0A] text-[#FFFFFF] pt-32 pb-16 md:pt-40 md:pb-24 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/[0.03] rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-end">
          <div className="w-32 h-40 md:w-52 md:h-68 flex-shrink-0 relative overflow-hidden border border-white/15 shadow-2xl bg-[#141414]">
            <motion.img
              src="/profile.jpg"
              alt="Victor Cardoso — Direção Técnica"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800';
              }}
              className="w-full h-full object-cover grayscale contrast-[1.05]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
          </div>

          <div className="flex-1 pb-1">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-white/10 border border-white/15 text-[10px] font-mono uppercase tracking-[0.2em] text-white/85">
                  Dossiê Técnico & Credenciais B2B
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  Estúdio Independente
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light tracking-tight mb-4 leading-[0.95]">
                Victor Cardoso
              </h1>
            </Reveal>

            <Reveal delay={100}>
              <p className="text-base md:text-xl font-light text-white/75 max-w-2xl mb-8 leading-relaxed">
                Direção de <strong>Engenharia de Software</strong> e{' '}
                <strong>Arquitetura de Sistemas</strong> para empresas que exigem
                infraestrutura confiável, integrações limpas e interfaces de alto impacto.
              </p>

              <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-mono text-white/55 uppercase tracking-widest border-t border-white/10 pt-6">
                <span className="flex items-center gap-2">
                  <MapPin size={12} /> {CONTACT_INFO.location}
                </span>
                <span className="flex items-center gap-2">
                  <Globe size={12} /> Contratos B2B · Brasil & Exterior
                </span>
                <span className="flex items-center gap-2 text-white/85">
                  <ShieldCheck size={13} /> Disponível para Novos Projetos
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ── CORPO DO DOSSIÊ TÉCNICO ── */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 mt-16 md:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {/* Coluna Principal (8 colunas): Capacidades Corporativas & Modelos de Contratação */}
          <div className="lg:col-span-8 space-y-20">
            {/* 1. Frentes de Engenharia & Entregáveis Corporativos */}
            <section>
              <Reveal width="100%">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#000000]/45 mb-10 border-b border-[#000000]/10 pb-4 flex items-center gap-2">
                  <Layers size={14} /> Frentes de Engenharia & Capacidade de Entrega
                </h3>
              </Reveal>

              <div className="relative border-l border-[#000000]/15 ml-3 space-y-14">
                {B2B_PRACTICES.map((item, idx) => (
                  <Reveal key={item.index} delay={idx * 60} width="100%">
                    <div className="pl-8 relative group">
                      <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 bg-[#000000] border-2 border-[#FFFFFF] group-hover:scale-125 transition-transform" />
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                        <h4 className="text-xl md:text-2xl font-serif text-[#000000] font-normal">
                          {item.title}
                        </h4>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#000000]/45 shrink-0">
                          FRENTE {item.index}
                        </span>
                      </div>
                      <p className="text-[11px] font-mono uppercase tracking-[0.15em] text-[#000000]/50 mb-4">
                        {item.scope}
                      </p>
                      <p className="text-sm text-[#000000]/80 leading-relaxed mb-4">
                        {item.summary}
                      </p>
                      <ul className="space-y-2.5">
                        {item.deliverables.map((deliv, i) => (
                          <li
                            key={i}
                            className="text-sm text-[#000000]/70 font-light leading-relaxed flex items-start gap-2.5"
                          >
                            <span className="mt-2 w-1.5 h-[1.5px] bg-[#000000]/45 shrink-0" />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            {/* 2. Modelos de Contratação / Engajamento B2B */}
            <section>
              <Reveal width="100%">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#000000]/45 mb-8 border-b border-[#000000]/10 pb-4 flex items-center gap-2">
                  <ShieldCheck size={14} /> Formatos de Contratação para Empresas
                </h3>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ENGAGEMENT_MODELS.map((model, idx) => (
                  <Reveal key={model.code} delay={idx * 90} width="100%">
                    <div className="bg-[#FAFAFA] p-7 border border-[#000000]/10 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#000000]/50">
                            {model.code}
                          </span>
                          <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 bg-[#000000]/5 text-[#000000]/70">
                            {model.period}
                          </span>
                        </div>
                        <h4 className="text-xl font-serif font-medium text-[#000000] mb-3">
                          {model.title}
                        </h4>
                      </div>
                      <p className="text-xs md:text-sm text-[#000000]/70 leading-relaxed font-sans">
                        {model.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          </div>

          {/* Coluna Lateral (4 colunas): Stack de Produção, Garantias & CTA de Proposta */}
          <div className="lg:col-span-4 space-y-12">
            <section>
              <Reveal width="100%">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#000000]/45 mb-6 border-b border-[#000000]/10 pb-4">
                  Homologação Tecnológica
                </h3>
              </Reveal>

              <div className="space-y-6">
                <Reveal delay={100} width="100%">
                  <div className="bg-white p-6 border border-[#000000]/10">
                    <div className="flex items-center gap-2 mb-4">
                      <Terminal size={16} className="text-[#000000]" />
                      <h4 className="font-serif font-medium text-lg text-[#000000]">
                        Engenharia & Interface
                      </h4>
                    </div>
                    <ul className="space-y-2.5">
                      {TECH_STACK.engineering.map((tech, i) => (
                        <li
                          key={i}
                          className="text-xs font-mono text-[#000000]/80 border-b border-[#000000]/5 pb-1.5 last:border-0"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={180} width="100%">
                  <div className="bg-white p-6 border border-[#000000]/10">
                    <div className="flex items-center gap-2 mb-4">
                      <Cpu size={16} className="text-[#000000]" />
                      <h4 className="font-serif font-medium text-lg text-[#000000]">
                        Dados & Governança
                      </h4>
                    </div>
                    <ul className="space-y-2.5">
                      {TECH_STACK.dataAndGovernance.map((item, i) => (
                        <li
                          key={i}
                          className="text-xs font-mono text-[#000000]/80 border-b border-[#000000]/5 pb-1.5 last:border-0"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </section>

            <section>
              <Reveal width="100%">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#000000]/45 mb-6 border-b border-[#000000]/10 pb-4">
                  Garantias Corporativas
                </h3>
              </Reveal>

              <Reveal width="100%">
                <div className="flex flex-col gap-2.5">
                  {STUDIO_GUARANTEES.map((guarantee, i) => (
                    <div
                      key={i}
                      className="px-3.5 py-2.5 bg-[#FAFAFA] border border-[#000000]/10 text-[#000000] text-xs font-sans flex items-center gap-2.5"
                    >
                      <CheckCircle2 size={14} className="text-[#000000] shrink-0" />
                      <span>{guarantee}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>

            {/* CTA Direto para Empresas */}
            <div className="pt-4 sticky top-8">
              <a
                href={CONTACT_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full px-8 py-4 bg-[#000000] text-white hover:bg-[#1A1A1A] transition-all text-xs font-bold uppercase tracking-[0.18em] shadow-lg group"
              >
                <span>Solicitar Diagnóstico Técnico</span>
                <ArrowUpRight
                  size={16}
                  className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
                />
              </a>
              <p className="text-[10px] font-mono text-center text-[#000000]/45 mt-3 uppercase tracking-wider">
                Atendimento Executivo · Resposta em até 24h
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
