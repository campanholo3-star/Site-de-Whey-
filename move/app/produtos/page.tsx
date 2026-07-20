'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { products } from '@/lib/products';
import ProductCard from '@/components/product/ProductCard';
import { Product } from '@/lib/types';

export default function ProdutosPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');

  const categories = [
    { id: 'todos', label: 'Todos os Produtos' },
    { id: 'whey', label: 'Whey Protein' },
    { id: 'creatina', label: 'Creatina' },
  ];

  const filteredProducts =
    selectedCategory === 'todos'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-24 md:py-32 lg:py-40 bg-osso min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="font-destaque text-xs uppercase tracking-[0.35em] text-terracota font-bold">
            Catálogo Oficial
          </span>
          <h1 className="font-titulo text-4xl md:text-6xl text-musgo-preto mt-3 font-bold tracking-tight">
            Nossos Produtos
          </h1>
          <p className="font-corpo text-musgo-escuro mt-4 max-w-md mx-auto leading-relaxed text-sm md:text-base font-medium">
            Fórmulas da Synthesize Nutrition Science. Are you ready para elevar o seu padrão?
          </p>

          {/* Filter tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-3 rounded-full font-destaque text-sm md:text-base uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-terracota text-musgo-preto font-bold shadow-md scale-105'
                    : 'bg-areia/80 text-musgo-escuro hover:bg-areia font-semibold'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
