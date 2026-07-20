export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'whey' | 'pre-treino' | 'creatina' | 'vitaminas';
  flavor?: string;
  price: number; // centavos, ex: 12990 = R$129,90
  images: string[];
  description: string;
  nutritionFacts: {
    servingSize: string;
    protein: number;
    calories: number;
    carbs: number;
    fat: number;
  };
  inStock: boolean;
  featured: boolean;
  brand?: string;
  line?: string;
  weight?: string;
  highlights?: string[];
  typeDescription?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type CartAction =
  | { type: 'ADD_ITEM'; productId: string }
  | { type: 'REMOVE_ITEM'; productId: string }
  | { type: 'UPDATE_QUANTITY'; productId: string; quantity: number }
  | { type: 'CLEAR_CART' };
