'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { NAV_LINKS, SITE_NAME } from '@/lib/constants';
import { cn } from '@/lib/utils';
import LoginModal from '@/components/ui/LoginModal';

export default function Header() {
  const [scrollProgress, setScrollProgress] = useState(0); // 0-1 for progressive blur
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const { totalItems } = useCart();
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      // Progressive transition between 0 and 120px of scroll
      const progress = Math.min(y / 120, 1);
      setScrollProgress(progress);
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrolled = scrollProgress > 0.3;

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-[box-shadow] duration-500"
        style={{
          backgroundColor: `rgba(26, 26, 26, ${scrollProgress * 0.96})`,
          backdropFilter: `blur(${scrollProgress * 16}px)`,
          WebkitBackdropFilter: `blur(${scrollProgress * 16}px)`,
          boxShadow: scrolled
            ? '0 1px 3px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.08)'
            : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div
            className="flex items-center justify-between transition-all duration-500"
            style={{
              height: scrolled ? '56px' : '72px',
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              className={cn(
                'font-titulo font-bold text-osso tracking-wider hover:opacity-80 transition-all duration-500',
                scrolled ? 'text-xl md:text-2xl' : 'text-2xl md:text-3xl'
              )}
            >
              {SITE_NAME}
            </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-8"
              aria-label="Navegação principal"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-terracota hover:text-osso font-destaque text-sm md:text-base font-bold uppercase tracking-[0.15em] transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-terracota after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              {/* Login icon */}
              <button
                onClick={() => setLoginOpen(true)}
                className="text-osso/80 hover:text-osso transition-colors duration-300"
                aria-label="Minha Conta"
              >
                <User size={20} strokeWidth={1.5} />
              </button>

              <Link
                href="/carrinho"
                className="relative text-osso/80 hover:text-osso transition-colors duration-300"
                aria-label={`Carrinho com ${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`}
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-terracota text-musgo-preto text-[9px] font-destaque font-bold rounded-full flex items-center justify-center"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </Link>

              {/* Mobile menu toggle */}
              <button
                className="md:hidden text-osso/80 hover:text-osso transition-colors cursor-pointer"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              >
                {menuOpen ? (
                  <X size={22} strokeWidth={1.5} />
                ) : (
                  <Menu size={22} strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="fixed inset-0 z-40 bg-musgo-preto/97 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center"
          >
            <nav
              className="flex flex-col items-center gap-10"
              aria-label="Menu mobile"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.5,
                    ease: 'easeOut',
                  }}
                >
                  <Link
                    href={link.href}
                    className="text-terracota hover:text-osso font-titulo text-4xl md:text-5xl font-medium tracking-tight transition-colors duration-300"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Login Modal */}
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
