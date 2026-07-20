'use client';

import { motion } from 'framer-motion';
import { Shield, Zap, Leaf, Award } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    number: '01',
    title: 'Qualidade Certificada',
    description:
      'Cada lote é testado e aprovado por laboratórios independentes. Transparência total na composição.',
    gradient: 'from-terracota/15 to-terracota/5',
  },
  {
    icon: Zap,
    number: '02',
    title: 'Absorção Rápida',
    description:
      'Fórmulas otimizadas para máxima biodisponibilidade. Seu corpo absorve mais, mais rápido.',
    gradient: 'from-musgo-escuro/15 to-musgo-escuro/5',
  },
  {
    icon: Leaf,
    number: '03',
    title: 'Ingredientes Limpos',
    description:
      'Sem corantes artificiais, sem conservantes desnecessários. Só o que importa para sua performance.',
    gradient: 'from-terracota/10 to-musgo-escuro/5',
  },
  {
    icon: Award,
    number: '04',
    title: 'Performance Real',
    description:
      'Dosagens baseadas em evidências científicas. Resultados que você sente no treino e na recuperação.',
    gradient: 'from-musgo-escuro/10 to-terracota/5',
  },
];

/* ── Duplicated benefits array to ensure seamless infinite scroll across all screen sizes ── */
const marqueeHalf = [...benefits, ...benefits];

export default function Benefits() {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-osso grain-texture relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="font-destaque text-xs uppercase tracking-[0.35em] text-terracota font-bold">
            Por que SYNTHESIZE
          </span>
          <h2 className="font-titulo text-3xl md:text-5xl lg:text-6xl text-musgo-preto mt-3 tracking-tight font-bold">
            A diferença está na ciência
          </h2>
        </motion.div>
      </div>

      {/* Marquee Wrapper — expands beyond container for true edge-to-edge infinite scroll */}
      <div className="relative w-full py-6 -my-6 group cursor-grab active:cursor-grabbing">
        {/* Connecting line (desktop) */}
        <div className="hidden lg:block absolute top-[55%] left-0 right-0 z-0">
          <div className="divider-line" />
        </div>

        <div className="flex w-max animate-marquee relative z-10">
          {/* Half 1 */}
          <div className="flex gap-6 md:gap-8 pr-6 md:pr-8 shrink-0 items-stretch">
            {marqueeHalf.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={`half1-${benefit.number}-${i}`}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="w-[280px] sm:w-[320px] lg:w-[340px] shrink-0 text-center p-7 md:p-8 rounded-2xl bg-osso shadow-premium hover:shadow-premium-hover transition-all duration-400 border border-musgo-escuro/[0.04] flex flex-col justify-between"
                >
                  <div>
                    {/* Number */}
                    <span className="font-destaque text-[10px] uppercase tracking-[0.3em] text-musgo-escuro/25 mb-4 block">
                      {benefit.number}
                    </span>

                    {/* Icon with gradient background */}
                    <div
                      className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center hover:scale-105 transition-transform duration-300`}
                    >
                      <Icon
                        size={28}
                        className="text-terracota"
                        strokeWidth={1.5}
                      />
                    </div>

                    <h3 className="font-titulo text-lg md:text-xl text-musgo-preto mb-3 tracking-tight">
                      {benefit.title}
                    </h3>
                  </div>

                  <p className="font-corpo text-sm text-musgo-escuro/60 leading-relaxed font-light mt-auto">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Half 2 (Exact duplicate of Half 1 for seamless loop transition) */}
          <div className="flex gap-6 md:gap-8 pr-6 md:pr-8 shrink-0 items-stretch" aria-hidden="true">
            {marqueeHalf.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={`half2-${benefit.number}-${i}`}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="w-[280px] sm:w-[320px] lg:w-[340px] shrink-0 text-center p-7 md:p-8 rounded-2xl bg-osso shadow-premium hover:shadow-premium-hover transition-all duration-400 border border-musgo-escuro/[0.04] flex flex-col justify-between"
                >
                  <div>
                    {/* Number */}
                    <span className="font-destaque text-[10px] uppercase tracking-[0.3em] text-musgo-escuro/25 mb-4 block">
                      {benefit.number}
                    </span>

                    {/* Icon with gradient background */}
                    <div
                      className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center hover:scale-105 transition-transform duration-300`}
                    >
                      <Icon
                        size={28}
                        className="text-terracota"
                        strokeWidth={1.5}
                      />
                    </div>

                    <h3 className="font-titulo text-lg md:text-xl text-musgo-preto mb-3 tracking-tight">
                      {benefit.title}
                    </h3>
                  </div>

                  <p className="font-corpo text-sm text-musgo-escuro/60 leading-relaxed font-light mt-auto">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
