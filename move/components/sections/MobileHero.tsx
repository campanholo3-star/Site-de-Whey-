'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function MobileHero() {
    return (
        <section
            className="relative h-[100svh] w-full overflow-hidden bg-musgo-preto"
            aria-label="Hero — Synthesize Whey Protein"
        >
            <video
                src="/videos/whey-protein-mobile.mp4"
                autoPlay
                muted
                loop
                playsInline
                poster="/frames144/frame_0001.webp"
                className="absolute inset-0 w-full h-full object-cover z-0"
                style={{ filter: 'contrast(1.05)', opacity: 0.85 }}
            />

            {/* Gradient overlays for depth */}
            <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                    background:
                        'linear-gradient(to bottom, rgba(31,42,32,0.65) 0%, rgba(31,42,32,0.3) 40%, rgba(31,42,32,0.2) 60%, rgba(31,42,32,0.6) 100%)',
                }}
            />
            {/* Always-on vignette */}
            <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(ellipse at center, transparent 50%, rgba(31,42,32,0.4) 100%)',
                }}
            />

            {/* Gradient fade transition to Nossos Best-Sellers (#FAF9F6 / osso) */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[240px] z-10 pointer-events-none"
                style={{
                    background: 'linear-gradient(to bottom, rgba(250, 249, 246, 0) 0%, rgba(250, 249, 246, 0.7) 65%, #FAF9F6 100%)',
                }}
            />

            {/* Text content */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pt-20">
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
                    className="font-destaque text-xs uppercase tracking-[0.35em] text-terracota font-bold mb-4"
                >
                    SYNTHESIZE NUTRITION SCIENCE
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-terracota text-musgo-preto font-destaque font-bold text-xs uppercase tracking-widest mb-4 shadow-xl"
                >
                    <span>Are you ready?</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                    className="font-titulo text-5xl sm:text-6xl font-bold text-osso mb-4 tracking-tight leading-none drop-shadow-xl"
                >
                    SYNTHESIZE
                </motion.h1>

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
                    className="w-16 h-1 bg-terracota mb-6 rounded-full"
                />

                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9, ease: 'easeOut' }}
                    className="font-corpo text-sm text-osso/80 max-w-sm mx-auto mb-10 leading-relaxed font-medium drop-shadow-md"
                >
                    Suplementação de nível superior para atletas e praticantes que exigem transparência, pureza e resultados reais.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.1 }}
                >
                    <Link href="/produtos">
                        <Button size="lg">Conheça nossos produtos</Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
