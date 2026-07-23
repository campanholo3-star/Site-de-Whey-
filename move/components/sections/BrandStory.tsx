'use client';

import { motion } from 'framer-motion';

const stats = [
  { number: '100%', label: 'Puro' },
  { number: '27g', label: 'Proteína/dose' },
  { number: '+50k', label: 'Clientes' },
];

export default function BrandStory() {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-areia grain-texture relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="font-destaque text-[10px] md:text-xs uppercase tracking-[0.35em] text-terracota font-bold">
                Nossa Ciência
              </span>
              <h2 className="font-titulo text-3xl md:text-5xl lg:text-6xl text-musgo-preto leading-[1.1] tracking-tight font-bold">
                Ciência pura para{' '}
                <span className="text-terracota italic">potencializar</span> você
              </h2>
            </div>

            <div className="space-y-5">
              <p className="font-corpo text-base text-musgo-escuro leading-[1.8] font-medium">
                A SYNTHESIZE nasceu do compromisso com a verdadeira ciência nutricional. Selecionamos as matérias-primas mais puras do mercado — como o Whey da First Line com HMB e a Creatina monohidratada 100% pura.
              </p>
              <p className="font-corpo text-base text-musgo-escuro leading-[1.8] font-medium">
                Cada produto é formulado com base em evidências científicas sólidas e passa por rigorosos testes laboratoriais. Sem enchimentos desnecessários, sem promessas vazias — apenas o que seu corpo precisa para performar no máximo.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-6 border-t border-musgo-escuro/20">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="text-center lg:text-left"
                >
                  <div className="font-titulo text-2xl md:text-4xl text-terracota font-bold tracking-tight">
                    {stat.number}
                  </div>
                  <div className="font-destaque text-[10px] uppercase tracking-[0.2em] text-musgo-escuro font-semibold mt-2">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image/Video area — premium rounded container with background commercial video */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
            className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden shadow-premium-elevated bg-musgo-preto w-full max-w-sm mx-auto lg:max-w-none"
          >
            {/* Background Commercial Video */}
            <video
              src="/video-comercial.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-0"
            />

            {/* Subtle dark overlay to blend video with ambient dark container */}
            <div
              className="absolute inset-0 z-10"
              style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)' }}
            />

            {/* Decorative rings (subtle, on top of video) */}
            <div className="absolute top-6 right-6 w-32 h-32 border border-osso/[0.08] rounded-full z-20 pointer-events-none" />
            <div className="absolute bottom-10 left-10 w-20 h-20 border border-terracota/[0.15] rounded-full z-20 pointer-events-none" />
            <div className="absolute top-1/2 left-1/4 w-40 h-40 border border-osso/[0.05] rounded-full z-20 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
