import { FRAME_PATH_PREFIX } from './constants';

/**
 * Formata valor em centavos para BRL
 * Ex: 12990 → "R$ 129,90"
 */
export function formatPrice(cents: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(cents / 100);
}

/**
 * Gera slug URL-friendly a partir de um nome
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Clamp numérico
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Retorna o path da imagem de um frame (1-indexed)
 */
export function getFramePath(frameNumber: number): string {
  const padded = String(frameNumber).padStart(4, '0');
  return `${FRAME_PATH_PREFIX}${padded}.webp`;
}

/**
 * Junta class names, filtrando valores falsy
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
