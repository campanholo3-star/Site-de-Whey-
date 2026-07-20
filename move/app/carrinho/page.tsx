'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { products } from '@/lib/products';
import Button from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';

export default function CarrinhoPage() {
  const { items, removeItem, updateQuantity, totalItems, clearCart } = useCart();

  // Resolve products from item productIds
  const cartProducts = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter((x): x is { product: typeof products[0]; quantity: number } => x !== null);

  const totalPrice = cartProducts.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0
  );

  return (
    <div className="py-24 md:py-32 lg:py-40 bg-osso min-h-screen">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="font-destaque text-xs uppercase tracking-[0.35em] text-terracota font-bold">
            Synthesize Store
          </span>
          <h1 className="font-titulo text-4xl md:text-5xl text-musgo-preto mt-2 font-bold tracking-tight">
            Carrinho de Compras
          </h1>
        </motion.div>

        {cartProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-card-surface rounded-3xl p-8 max-w-xl mx-auto"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-areia flex items-center justify-center mb-6">
              <ShoppingBag size={32} className="text-musgo-escuro" />
            </div>
            <h2 className="font-titulo text-2xl text-musgo-preto font-bold mb-3">
              Seu carrinho está vazio
            </h2>
            <p className="font-corpo text-musgo-escuro/70 mb-8 max-w-sm mx-auto font-medium">
              Explore nossa linha First Line de Whey Concentrated e Creatina Monohidratada 100% Pura.
            </p>
            <Link href="/produtos">
              <Button size="lg">Ver Produtos</Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-4">
              {cartProducts.map(({ product, quantity }) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-card-surface shadow-sm border border-areia"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-areia/40 shrink-0">
                      <Image
                        src={product.images[0] || '/placeholder.png'}
                        alt={product.name}
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <div>
                      <span className="font-destaque text-[10px] uppercase tracking-wider text-terracota font-bold">
                        {product.brand}
                      </span>
                      <h3 className="font-titulo text-base md:text-lg text-musgo-preto font-bold leading-snug">
                        {product.name}
                      </h3>
                      {product.flavor && (
                        <p className="text-xs text-musgo-escuro font-medium mt-0.5">
                          Sabor: {product.flavor} · {product.weight}
                        </p>
                      )}
                      <p className="font-destaque text-sm font-bold text-musgo-preto mt-1">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-areia">
                    {/* Quantity Selector */}
                    <div className="flex items-center rounded-xl bg-areia/80 border border-areia px-2 py-1 gap-3">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-1 text-musgo-preto hover:text-terracota transition-colors cursor-pointer"
                        aria-label="Diminuir quantidade"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-destaque text-xs font-bold w-6 text-center text-musgo-preto">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-1 text-musgo-preto hover:text-terracota transition-colors cursor-pointer"
                        aria-label="Aumentar quantidade"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Subtotal & Delete */}
                    <div className="flex items-center gap-4">
                      <span className="font-destaque text-sm font-bold text-musgo-preto hidden sm:inline-block w-24 text-right">
                        {formatPrice(product.price * quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="p-2 text-red-500/80 hover:text-red-600 transition-colors cursor-pointer"
                        aria-label="Remover item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

              <div className="flex justify-end pt-2">
                <button
                  onClick={clearCart}
                  className="text-xs font-destaque uppercase tracking-wider text-musgo-escuro hover:text-red-500 transition-colors underline cursor-pointer"
                >
                  Limpar Carrinho
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="p-6 md:p-8 rounded-3xl bg-musgo-preto text-osso shadow-xl space-y-6 sticky top-28">
                <h3 className="font-titulo text-xl font-bold border-b border-osso/10 pb-4">
                  Resumo do Pedido
                </h3>

                <div className="space-y-3 font-corpo text-sm">
                  <div className="flex justify-between text-osso/70">
                    <span>Subtotal ({totalItems} itens)</span>
                    <span className="font-destaque font-bold text-osso">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between text-osso/70">
                    <span>Frete</span>
                    <span className="text-terracota font-destaque font-bold">
                      A calcular
                    </span>
                  </div>
                </div>

                <div className="border-t border-osso/10 pt-4 flex justify-between items-baseline">
                  <span className="font-destaque uppercase tracking-wider text-xs text-osso/80">
                    Total
                  </span>
                  <span className="font-titulo text-2xl md:text-3xl font-bold text-terracota">
                    {formatPrice(totalPrice)}
                  </span>
                </div>

                <Button variant="primary" fullWidth size="lg" className="shadow-lg">
                  <span>Finalizar Compra</span>
                </Button>

                <div className="text-center pt-2">
                  <Link
                    href="/produtos"
                    className="text-xs font-corpo text-osso/60 hover:text-terracota transition-colors"
                  >
                    ← Continuar comprando
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
