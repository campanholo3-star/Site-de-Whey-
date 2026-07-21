'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    question: '[DEFINIR] Pergunta frequente 1 (Ex: Como devo tomar o Whey Protein?)',
    answer: '[DEFINIR] Resposta detalhada explicando o modo de uso, melhores horários e recomendações nutricionais.',
  },
  {
    question: '[DEFINIR] Pergunta frequente 2 (Ex: Qual o prazo de entrega?)',
    answer: '[DEFINIR] Resposta detalhada explicando as políticas de frete, prazos médios de entrega e formas de rastreamento do pedido.',
  },
  {
    question: '[DEFINIR] Pergunta frequente 3 (Ex: Os produtos têm garantia de pureza?)',
    answer: '[DEFINIR] Resposta detalhada sobre laudos laboratoriais, certificações de qualidade e a origem das matérias-primas.',
  },
  {
    question: '[DEFINIR] Pergunta frequente 4 (Ex: Posso alterar ou cancelar meu pedido?)',
    answer: '[DEFINIR] Resposta detalhada contendo instruções sobre como entrar em contato com o suporte para alteração ou cancelamento antes do envio.',
  },
  {
    question: '[DEFINIR] Pergunta frequente 5 (Ex: Quais as formas de pagamento aceitas?)',
    answer: '[DEFINIR] Resposta detalhada listando os métodos de pagamento (Pix, cartão de crédito, boleto) e opções de parcelamento.',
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
            [DEFINIR] Dúvidas Frequentes
          </span>
          <h1 className="font-titulo text-4xl md:text-6xl text-musgo-preto mt-3 font-bold tracking-tight">
            [DEFINIR] Central de Ajuda
          </h1>
          <p className="font-corpo text-musgo-escuro mt-6 max-w-xl mx-auto leading-relaxed text-sm md:text-base font-medium">
            [DEFINIR] Encontre respostas rápidas para as principais dúvidas sobre nossos produtos, envios e qualidade.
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
                className="border border-musgo-escuro/10 rounded-2xl bg-osso shadow-premium overflow-hidden"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-4 cursor-pointer hover:bg-areia/30 transition-colors duration-300 animate-none"
                >
                  <span className="font-titulo text-lg md:text-xl text-musgo-preto font-bold leading-snug">
                    {item.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-terracota shrink-0"
                  >
                    <ChevronDown size={24} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0 border-t border-musgo-escuro/5">
                        <p className="font-corpo text-sm md:text-base text-musgo-escuro leading-relaxed font-medium">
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
      </div>
    </div>
  );
}
