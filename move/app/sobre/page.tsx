'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const values = [
  {
    title: 'Qualidade',
    description: 'Selecionamos ingredientes e desenvolvemos nossos produtos com rigor, tecnologia e atenção a cada detalhe, buscando entregar uma experiência consistente e confiável.',
  },
  {
    title: 'Inovação',
    description: 'Acreditamos que a suplementação pode evoluir constantemente. Por isso, buscamos novas combinações, formatos e experiências que acompanhem as necessidades do consumidor.',
  },
  {
    title: 'Sabor e prazer',
    description: 'Cuidar da saúde e alcançar objetivos pode ser uma experiência prazerosa. Criamos sabores marcantes para tornar a suplementação mais gostosa e presente na rotina.',
  },
  {
    title: 'Acessibilidade',
    description: 'Queremos aproximar a suplementação de mais pessoas, tornando o consumo de proteínas e outros nutrientes mais simples, prático e agradável.',
  },
];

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
            SUPLEMENTAÇÃO INTELIGENTE
          </span>
          <h1 className="font-titulo text-4xl md:text-6xl text-musgo-preto mt-3 font-bold tracking-tight">
            Synthesize: sabor, inovação e performance para todos os dias
          </h1>
          <p className="font-corpo text-musgo-escuro mt-6 max-w-2xl mx-auto leading-relaxed text-sm md:text-base font-medium">
            Suplementação de alta qualidade, desenvolvida para transformar objetivos em experiências marcantes.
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
              NOSSA HISTÓRIA
            </span>
            <h2 className="font-titulo text-3xl md:text-4xl text-musgo-preto font-bold tracking-tight">
              Uma história construída com propósito
            </h2>
            <p className="font-corpo text-sm md:text-base text-musgo-escuro leading-relaxed">
              A Synthesize nasceu, em fevereiro de 2011, da amizade entre Ricardo e Caio e do desejo de criar algo capaz de impactar positivamente a vida das pessoas. Desde o início, a marca foi guiada por um propósito claro: oferecer suplementação de qualidade, com inovação, sabor e resultados que fizessem parte da rotina dos brasileiros.
            </p>
            <p className="font-corpo text-sm md:text-base text-musgo-escuro leading-relaxed">
              Ao longo dessa trajetória, a Synthesize desenvolveu produtos que traduzem seu principal diferencial: a combinação entre excelência nutricional e experiências de sabor únicas. Em 2016, a marca inovou ao apresentar uma whey protein nacional com frutas liofilizadas em sua composição, ampliando as possibilidades dentro do mercado de suplementação.
            </p>
            <p className="font-corpo text-sm md:text-base text-musgo-escuro leading-relaxed">
              Com o passar dos anos, a Synthesize também passou a contribuir para tornar o consumo de proteínas mais acessível, prazeroso e presente no dia a dia de diferentes públicos. Hoje, a marca conecta tecnologia, qualidade e indulgência para atender desde quem está começando sua jornada até atletas que buscam alta performance.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative aspect-video rounded-3xl overflow-hidden shadow-premium-elevated bg-areia flex items-center justify-center border border-musgo-escuro/10 min-h-[250px]"
          >
            <Image
              src="/sobre-a-marca.jpeg"
              alt="Produtos Synthesize: Whey Protein, Creatine, Armagedom, coqueteleiras e camiseta da marca"
              fill
              className="object-cover"
              sizes="(max-w-7xl) 50vw, 100vw"
              priority
            />
          </motion.div>
        </div>

        {/* Seção Mensagem da Marca (bloco separado) */}
        <div className="mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-12 rounded-3xl bg-areia/50 border border-musgo-escuro/10 text-center max-w-4xl mx-auto space-y-6"
          >
            <h2 className="font-titulo text-2xl md:text-3xl lg:text-4xl text-musgo-preto font-bold tracking-tight">
              Mais do que suplementação. Uma experiência que acompanha seus objetivos.
            </h2>
            <p className="font-corpo text-sm md:text-base text-musgo-escuro leading-relaxed font-medium">
              Na Synthesize, acreditamos que cuidar da saúde e buscar performance não precisa abrir mão do prazer. Por isso, desenvolvemos suplementos que unem qualidade, tecnologia e sabores surpreendentes, tornando cada momento de consumo mais agradável e significativo. Nossa missão é oferecer produtos que contribuam para uma rotina mais saudável, ativa e equilibrada — seja no treino, no trabalho ou em qualquer momento do dia.
            </p>
          </motion.div>
        </div>

        {/* Seções Missão e Proposta da Marca (blocos separados) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-3xl bg-osso border border-musgo-escuro/10 space-y-4 shadow-premium"
          >
            <h3 className="font-titulo text-xl md:text-2xl text-musgo-preto font-bold">
              Missão
            </h3>
            <p className="font-corpo text-sm md:text-base text-musgo-escuro leading-relaxed">
              Oferecer suplementação de alta qualidade, com sabores únicos e experiências marcantes, apoiando pessoas que buscam mais saúde, bem-estar e performance em sua rotina.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-3xl bg-osso border border-musgo-escuro/10 space-y-4 shadow-premium"
          >
            <h3 className="font-titulo text-xl md:text-2xl text-musgo-preto font-bold">
              Proposta da marca
            </h3>
            <p className="font-corpo text-sm md:text-base text-musgo-escuro leading-relaxed">
              A Synthesize desenvolve suplementos inovadores que combinam tecnologia, qualidade nutricional e sabores excepcionais. Nossos produtos são pensados para atender diferentes momentos e objetivos, desde os entusiastas da suplementação até atletas de alto rendimento.
            </p>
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
              NOSSOS VALORES
            </span>
            <h2 className="font-titulo text-3xl md:text-4xl text-musgo-preto mt-2 font-bold tracking-tight">
              No Que Acreditamos
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx + 1) * 0.1 }}
                className="p-8 rounded-2xl bg-osso shadow-premium border border-musgo-escuro/[0.04] space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-terracota/10 flex items-center justify-center text-terracota font-destaque font-bold text-lg">
                  0{idx + 1}
                </div>
                <h3 className="font-titulo text-xl text-musgo-preto font-bold">
                  {val.title}
                </h3>
                <p className="font-corpo text-sm text-musgo-escuro leading-relaxed">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
