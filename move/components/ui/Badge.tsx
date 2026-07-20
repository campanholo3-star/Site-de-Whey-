import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'terracota' | 'musgo';
  className?: string;
}

const variants = {
  default: 'bg-areia text-musgo-preto font-medium',
  terracota: 'bg-terracota text-musgo-preto font-bold',
  musgo: 'bg-musgo-preto text-osso font-semibold',
};

export default function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-destaque uppercase tracking-wider',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
