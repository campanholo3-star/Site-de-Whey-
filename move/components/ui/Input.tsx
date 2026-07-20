import { cn } from '@/lib/utils';
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  className,
  id,
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-destaque uppercase tracking-wide text-musgo-escuro"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={cn(
          'w-full rounded-lg border border-musgo-escuro/20 bg-osso px-4 py-3 text-musgo-preto font-corpo placeholder:text-musgo-escuro/40 transition-all duration-200 focus:border-terracota focus:ring-2 focus:ring-terracota/20 focus:outline-none',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
          className
        )}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500 font-corpo">{error}</span>
      )}
    </div>
  );
}
