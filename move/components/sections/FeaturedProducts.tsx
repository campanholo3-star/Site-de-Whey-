'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getFeaturedProducts } from '@/lib/products';
import ProductCard from '@/components/product/ProductCard';
import MarqueeBanner from '@/components/ui/MarqueeBanner';

export default function FeaturedProducts() {
  const products = getFeaturedProducts().slice(0, 3);

  return (
    <section className="pt-24 md:pt-32 lg:pt-40 bg-osso grain-texture relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-14 md:mb-20"
        >
          <span className="font-destaque text-xs uppercase tracking-[0.35em] text-terracota font-bold">
            Synthesize Nutrition Science
          </span>
          <h2 className="font-titulo text-3xl md:text-5xl lg:text-6xl text-musgo-preto mt-3 tracking-tight font-bold">
            Nossos Best-Sellers
          </h2>
          <p className="font-corpo text-musgo-escuro mt-5 max-w-md mx-auto leading-relaxed font-medium text-sm md:text-base">
            Fórmulas puras e testadas para maximizar sua performance física e recuperação muscular.
          </p>
        </motion.div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                ease: [0.25, 0.1, 0.25, 1],
                delay: i * 0.15,
              }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {/* "Ver todos os produtos" — ABOVE the marquee strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14 mb-14"
        >
          <Link
            href="/produtos"
            className="group inline-flex items-center gap-3 font-destaque text-xs uppercase tracking-[0.15em] text-musgo-escuro hover:text-terracota transition-colors duration-300"
            style={{ fontWeight: 600 }}
          >
            <span>Ver todos os produtos</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>

      {/* Full-width green marquee strip — flush, no extra spacing */}
      <MarqueeBanner />
    </section>
  );
}
