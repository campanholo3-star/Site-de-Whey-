'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Por favor, insira um email válido.');
      return;
    }

    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="py-24 md:py-32 lg:py-40 relative overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #1A1A1A 0%, #262626 40%, #1A1A1A 100%)',
      }}
    >
      {/* Decorative ambient glows */}
      <div
        className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(140,198,63,0.12) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(140,198,63,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-lg mx-auto text-center"
        >
          <span className="font-destaque text-xs uppercase tracking-[0.35em] text-terracota font-bold">
            Synthesize Club
          </span>
          <h2 className="font-titulo text-3xl md:text-5xl text-osso mt-3 mb-5 tracking-tight font-bold">
            Fique por dentro
          </h2>
          <p className="font-corpo text-sm text-osso/70 mb-10 leading-relaxed font-medium">
            Receba lançamentos da Synthesize, promoções exclusivas e artigos de nutrição diretamente no seu email.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex flex-col items-center gap-4 p-8 rounded-2xl border border-osso/[0.06] bg-musgo-preto/80"
            >
              <CheckCircle
                size={36}
                className="text-terracota"
                strokeWidth={1.5}
              />
              <p className="font-destaque text-xs uppercase tracking-[0.2em] text-osso font-bold">
                Inscrição confirmada!
              </p>
              <p className="font-corpo text-sm text-osso/60 font-medium">
                Bem-vindo à comunidade Synthesize.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu melhor email"
                  className="flex-1 rounded-xl border border-osso/[0.15] bg-osso/[0.06] px-5 py-3.5 text-osso font-corpo text-sm placeholder:text-osso/40 transition-all duration-300 focus:border-terracota focus:bg-osso/[0.1] focus:ring-1 focus:ring-terracota focus:outline-none"
                  aria-label="Email para newsletter"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 font-destaque text-[11px] uppercase tracking-[0.15em] cursor-pointer transition-all duration-300 bg-terracota text-musgo-preto font-bold hover:bg-terracota-hover shadow-lg"
                >
                  <span>Inscrever</span>
                  <ArrowRight size={14} strokeWidth={2.5} />
                </motion.button>
              </div>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-400/80 font-corpo font-light"
                >
                  {error}
                </motion.p>
              )}
              <p className="text-[10px] text-osso/20 font-corpo tracking-wider">
                Não enviamos spam. Cancele quando quiser.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
