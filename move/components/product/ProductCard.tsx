'use client';

import { motion } from 'framer-motion';
import { ShoppingBag, Plus } from 'lucide-react';
import Image from 'next/image';
import Badge from '@/components/ui/Badge';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

/* Unsplash-sourced placeholder images per category for premium visuals */
const categoryImages: Record<Product['category'], string> = {
  whey: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&h=600&fit=crop&q=80',
  'pre-treino':
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=600&fit=crop&q=80',
  creatina:
    'https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=600&h=600&fit=crop&q=80',
  vitaminas:
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&h=600&fit=crop&q=80',
};

const categoryLabels: Record<Product['category'], string> = {
  whey: 'Whey',
  'pre-treino': 'Pré-Treino',
  creatina: 'Creatina',
  vitaminas: 'Vitaminas',
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="group relative card-surface rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-hover transition-shadow duration-400 bg-osso border border-areia/60"
    >
      {/* Image area with clean white background for studio product shots */}
      <div className="relative aspect-[4/5] overflow-hidden bg-white border-b border-areia/40">
        <Image
          src={product.images?.[0] || categoryImages[product.category]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-6 md:p-8 transition-transform duration-700 ease-out group-hover:scale-105"
          placeholder="empty"
        />

        {/* Subtle hover glow/overlay on image */}
        <div className="absolute inset-0 bg-gradient-to-t from-musgo-preto/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" />

        {/* Category badge */}
        <div className="absolute top-4 left-4 z-10">
          <Badge variant="musgo">{categoryLabels[product.category]}</Badge>
        </div>

        {/* Flavor & Weight badges */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-1 items-end">
          {product.flavor && (
            <span className="inline-flex items-center rounded-full bg-osso/95 backdrop-blur-sm border border-areia px-2.5 py-0.5 text-[10px] font-destaque font-semibold uppercase tracking-wider text-musgo-preto shadow-sm">
              {product.flavor}
            </span>
          )}
          {product.weight && (
            <span className="inline-flex items-center rounded-full bg-musgo-preto/90 backdrop-blur-sm px-2.5 py-0.5 text-[9px] font-destaque font-bold uppercase tracking-wider text-osso shadow-sm">
              {product.weight}
            </span>
          )}
        </div>

        {/* Add to cart button — appears on hover */}
        {product.inStock && (
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addItem(product.id)}
            className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full bg-terracota text-musgo-preto font-bold px-4 py-2.5 font-destaque text-[11px] uppercase tracking-wider opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out cursor-pointer hover:bg-terracota-hover shadow-md"
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <Plus size={14} strokeWidth={2.5} />
            <span>Adicionar</span>
          </motion.button>
        )}

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-musgo-preto/50 backdrop-blur-sm flex items-center justify-center z-10">
            <Badge variant="terracota">Esgotado</Badge>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5 md:p-6 flex flex-col justify-between flex-1">
        <div>
          {/* Brand / Line */}
          {product.brand && (
            <p className="font-destaque text-[10px] uppercase tracking-wider text-musgo-escuro font-semibold mb-1">
              {product.brand}
            </p>
          )}

          <h3 className="font-titulo text-base md:text-lg text-musgo-preto mb-2.5 line-clamp-2 group-hover:text-terracota transition-colors duration-300 leading-snug tracking-tight font-bold">
            {product.name}
          </h3>

          {/* Highlights Chips or Nutrition info */}
          {product.highlights && product.highlights.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {product.highlights.map((highlight, index) => (
                <span
                  key={index}
                  className="inline-flex items-center rounded-md bg-areia border border-areia px-2.5 py-1 font-destaque text-[10px] font-semibold tracking-wide text-musgo-preto"
                >
                  {highlight}
                </span>
              ))}
            </div>
          ) : (
            <p className="font-corpo text-xs text-musgo-escuro/50 mb-4 leading-relaxed line-clamp-1">
              {product.nutritionFacts.protein > 0
                ? `${product.nutritionFacts.protein}g proteína · ${product.nutritionFacts.calories} kcal`
                : product.nutritionFacts.servingSize}
            </p>
          )}
        </div>

        <div className="flex items-end justify-between pt-2 border-t border-areia/40 mt-auto">
          <div>
            {product.typeDescription && (
              <p className="font-corpo text-[11px] text-musgo-escuro/50 line-clamp-1 mb-0.5">
                {product.typeDescription}
              </p>
            )}
            <p className="font-destaque text-xl text-musgo-preto font-bold tracking-tight">
              {formatPrice(product.price)}
            </p>
          </div>

          {/* Always-visible subtle cart icon for mobile */}
          {product.inStock && (
            <button
              onClick={() => addItem(product.id)}
              className="w-12 h-12 flex-shrink-0 rounded-full bg-areia/80 flex items-center justify-center text-musgo-escuro hover:bg-terracota hover:text-osso transition-all duration-300 cursor-pointer md:hidden shadow-sm"
              aria-label={`Adicionar ${product.name} ao carrinho`}
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
