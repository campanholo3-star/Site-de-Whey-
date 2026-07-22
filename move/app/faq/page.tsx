'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import Button from '@/components/ui/Button';

interface FaqItem {
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    question: 'Quais produtos a Synthesize oferece?',
    answer: 'A Synthesize oferece produtos desenvolvidos para atender às necessidades de seus clientes, com foco em qualidade, praticidade e confiança. Consulte o catálogo disponível no site para conhecer todas as opções.',
  },
  {
    question: 'Como escolher o produto ideal?',
    answer: 'A escolha depende do seu objetivo e das características de cada produto. Acesse a página do produto desejado para conferir suas informações, indicações e formas de utilização. Em caso de dúvida, entre em contato com nossa equipe de atendimento.',
  },
  {
    question: 'Como utilizar os produtos?',
    answer: 'A forma correta de utilização pode variar de acordo com o produto. Siga sempre as orientações presentes no rótulo e na descrição oficial disponível no site.',
  },
  {
    question: 'Os produtos possuem certificação ou aprovação?',
    answer: 'As certificações e informações regulatórias podem variar conforme o produto. Consulte a descrição oficial, a embalagem ou entre em contato com o atendimento para confirmar os dados específicos.',
  },
  {
    question: 'Como os produtos devem ser armazenados?',
    answer: 'Mantenha os produtos em local adequado, protegido da umidade, do calor excessivo e da luz direta. Para obter orientações específicas, consulte as informações presentes no rótulo de cada produto.',
  },
  {
    question: 'Qual é o prazo de entrega?',
    answer: 'O prazo de entrega pode variar de acordo com o endereço, a modalidade de envio e a disponibilidade do produto. As condições e o prazo estimado são informados durante o processo de compra.',
  },
  {
    question: 'Quais são as formas de pagamento?',
    answer: 'As formas de pagamento disponíveis podem variar conforme o canal de compra. Consulte as condições vigentes no momento da finalização do pedido.',
  },
  {
    question: 'Posso trocar ou devolver um produto?',
    answer: 'As condições de troca e devolução seguem a política comercial da Synthesize e a legislação aplicável. Consulte a política vigente no site ou entre em contato com o atendimento para receber orientações.',
  },
  {
    question: 'O que devo fazer se receber um produto danificado ou diferente do pedido?',
    answer: 'Entre em contato com nossa equipe de atendimento o quanto antes, informando os dados do pedido e, se necessário, enviando imagens do produto recebido. A equipe orientará sobre os próximos passos.',
  },
  {
    question: 'Como posso entrar em contato com a Synthesize?',
    answer: 'Você pode entrar em contato com a Synthesize pelos canais oficiais disponíveis no site. Nossa equipe poderá ajudar com dúvidas sobre produtos, pedidos, entregas, trocas e demais informações.',
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-24 md:py-32 lg:py-40 bg-osso min-h-screen grain-texture">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="font-destaque text-xs uppercase tracking-[0.35em] text-terracota font-bold">
            DÚVIDAS FREQUENTES
          </span>
          <h1 className="font-titulo text-4xl md:text-6xl text-musgo-preto mt-3 font-bold tracking-tight">
            Perguntas frequentes
          </h1>
          <p className="font-corpo text-musgo-escuro mt-6 max-w-xl mx-auto leading-relaxed text-sm md:text-base font-medium">
            Encontre respostas para as principais dúvidas sobre nossos produtos, pedidos e atendimento.
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`border rounded-2xl overflow-hidden shadow-premium transition-all duration-300 ${
                  isOpen
                    ? 'bg-terracota text-osso border-transparent'
                    : 'bg-osso text-musgo-preto border-musgo-escuro/10'
                }`}
              >
                <button
                  onClick={() => toggleItem(index)}
                  className={`w-full text-left p-6 md:p-8 flex items-center justify-between gap-4 cursor-pointer transition-colors duration-300 ${
                    isOpen ? 'hover:bg-white/10' : 'hover:bg-areia/30'
                  }`}
                >
                  <span className={`font-titulo text-lg md:text-xl font-bold leading-snug transition-colors duration-300 ${
                    isOpen ? 'text-osso' : 'text-musgo-preto'
                  }`}>
                    {item.question}
                  </span>
                  <div className="shrink-0 transition-colors duration-300">
                    {isOpen ? (
                      <Minus size={20} className="text-osso" />
                    ) : (
                      <Plus size={20} className="text-terracota" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className={`px-6 pb-6 md:px-8 md:pb-8 pt-0 border-t transition-colors duration-300 ${
                        isOpen ? 'border-osso/10' : 'border-musgo-escuro/5'
                      }`}>
                        <p className={`font-corpo text-sm md:text-base leading-relaxed font-medium transition-colors duration-300 ${
                          isOpen ? 'text-osso/90' : 'text-musgo-escuro'
                        }`}>
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Rodapé da Seção (Chamada de Suporte) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 md:mt-24 text-center max-w-xl mx-auto space-y-6"
        >
          <div className="space-y-2">
            <h2 className="font-titulo text-xl md:text-2xl text-musgo-preto font-bold">
              Não encontrou a resposta que procurava?
            </h2>
            <p className="font-corpo text-sm md:text-base text-musgo-escuro leading-relaxed">
              Nossa equipe está pronta para ajudar. Entre em contato pelos canais oficiais da Synthesize.
            </p>
          </div>
          <div className="pt-2">
            <Button
              variant="primary"
              onClick={() => window.location.href = 'mailto:contato@synthesize.com.br'}
            >
              Fale conosco
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
