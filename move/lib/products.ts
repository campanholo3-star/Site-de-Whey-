import { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    slug: '100-whey-concentrated-protein-chocolate',
    name: '100% Whey Concentrated Protein',
    brand: 'Synthesize - First Line',
    line: 'First Line',
    category: 'whey',
    flavor: 'Chocolate',
    weight: '907g',
    price: 14990,
    images: ['/products/whey-chocolate.png'],
    description:
      '100% Whey Concentrated Protein da linha First Line da Synthesize. Desenvolvido com matéria-prima de altíssima qualidade, fornecendo 21g de proteína por dose com rápida absorção e alto valor biológico.',
    typeDescription: 'Suplemento alimentar em pó',
    highlights: ['21g de proteína por dose', 'HMB (Hydroxymethyl Butyrate)', '4.2g de BCAA'],
    nutritionFacts: {
      servingSize: '40g',
      protein: 21,
      calories: 154,
      carbs: 11,
      fat: 2.5,
    },
    inStock: true,
    featured: true,
  },
  {
    id: '2',
    slug: 'creatina-powder-monohidratada',
    name: 'Creatina Powder Monohidratada',
    brand: 'Synthesize - Nutrition Science',
    line: 'First',
    category: 'creatina',
    flavor: 'Sem sabor',
    weight: '300g',
    price: 8990,
    images: ['/products/creatina-powder.png'],
    description:
      'Creatina Powder monohidratada 100% pura da linha First da Synthesize Nutrition Science. Auxilia no aumento do desempenho físico durante exercícios repetidos de curta duração e alta intensidade. Sem sabor.',
    typeDescription: 'Suplemento de creatina em pó para atletas',
    highlights: ['100% pura', '3g de creatina por porção', 'Força e ganho muscular', 'Sem sabor'],
    nutritionFacts: {
      servingSize: '3g',
      protein: 0,
      calories: 0,
      carbs: 0,
      fat: 0,
    },
    inStock: true,
    featured: true,
  },
  {
    id: '3',
    slug: 'best-flavour-whey-banana-canela',
    name: 'Best Flavour Whey',
    brand: 'Synthesize - Nutrition Science',
    category: 'whey',
    flavor: 'Banana com Canela',
    weight: '907g',
    price: 16990,
    images: ['/products/whey-banana-canela.png'],
    description:
      'Best Flavour Whey da Synthesize Nutrition Science. Uma experiência incomparável de sabor e nutrição com verdadeiros pedaços de frutas, 26g de proteínas por porção e livre de fibras.',
    typeDescription: 'Suplemento proteico em pó para atletas',
    highlights: ['26g de proteínas', 'Com pedaços de frutas', '3g de carboidratos', 'Livre de fibras'],
    nutritionFacts: {
      servingSize: '35g',
      protein: 26,
      calories: 132,
      carbs: 3,
      fat: 1.5,
    },
    inStock: true,
    featured: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter((p) => p.category === category);
}
