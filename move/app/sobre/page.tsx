'use client';

import { motion } from 'framer-motion';

export default function SobrePage() {
  return (
    <div className="py-24 md:py-32 lg:py-40 bg-osso min-h-screen grain-texture">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="font-destaque text-xs uppercase tracking-[0.35em] text-terracota font-bold">
            [DEFINIR] Subtítulo Institucional
          </span>
          <h1 className="font-titulo text-4xl md:text-6xl text-musgo-preto mt-3 font-bold tracking-tight">
            [DEFINIR] Título Sobre a Marca
          </h1>
          <p className="font-corpo text-musgo-escuro mt-6 max-w-2xl mx-auto leading-relaxed text-sm md:text-base font-medium">
            [DEFINIR] Texto curto introdutório sobre a missão e o propósito da empresa.
          </p>
        </motion.div>

        {/* Content Section 1: History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="font-destaque text-xs uppercase tracking-[0.25em] text-terracota font-bold">
              [DEFINIR] Nossa História
            </span>
            <h2 className="font-titulo text-3xl md:text-4xl text-musgo-preto font-bold tracking-tight">
              [DEFINIR] Título da Seção de História
            </h2>
            <p className="font-corpo text-sm md:text-base text-musgo-escuro leading-relaxed">
              [DEFINIR] Parágrafo detalhado descrevendo como a marca começou, sua trajetória, evolução e o marco da ciência nutricional.
            </p>
            <p className="font-corpo text-sm md:text-base text-musgo-escuro leading-relaxed">
              [DEFINIR] Segundo parágrafo complementar para expandir a história institucional.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative aspect-video rounded-3xl overflow-hidden shadow-premium-elevated bg-areia flex items-center justify-center border border-musgo-escuro/10 min-h-[250px]"
          >
            <span className="font-destaque text-xs uppercase tracking-[0.25em] text-musgo-escuro/40 font-bold">
              [DEFINIR] Imagem/Vídeo Institucional
            </span>
          </motion.div>
        </div>

        {/* Content Section 2: Values (Grid) */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="font-destaque text-xs uppercase tracking-[0.25em] text-terracota font-bold">
              [DEFINIR] Valores
            </span>
            <h2 className="font-titulo text-3xl md:text-4xl text-musgo-preto mt-2 font-bold tracking-tight">
              [DEFINIR] No Que Acreditamos
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((val) => (
              <motion.div
                key={val}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: val * 0.1 }}
                className="p-8 rounded-2xl bg-osso shadow-premium border border-musgo-escuro/[0.04] space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-terracota/10 flex items-center justify-center text-terracota font-destaque font-bold text-lg">
                  0{val}
                </div>
                <h3 className="font-titulo text-xl text-musgo-preto font-bold">
                  [DEFINIR] Valor {val}
                </h3>
                <p className="font-corpo text-sm text-musgo-escuro leading-relaxed">
                  [DEFINIR] Descrição detalhada do valor institucional {val}, conectando a ética, inovação ou qualidade da marca.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
