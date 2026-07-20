'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  fullWidth?: boolean;
}

const variants = {
  primary:
    'bg-terracota text-musgo-preto font-bold hover:bg-terracota-hover hover:shadow-lg focus-visible:ring-terracota',
  secondary:
    'bg-musgo-preto text-osso hover:bg-musgo-escuro focus-visible:ring-musgo-preto font-semibold',
  outline:
    'bg-transparent border border-musgo-preto/30 text-musgo-preto hover:bg-musgo-preto hover:text-osso focus-visible:ring-musgo-preto font-semibold',
};

const sizes = {
  sm: 'px-5 py-2.5 text-[11px]',
  md: 'px-7 py-3 text-[11px] md:text-xs',
  lg: 'px-9 py-4 text-xs md:text-sm',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={cn(
        'inline-flex items-center justify-center rounded-xl font-destaque uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
