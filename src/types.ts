export interface Shade {
  id: string;
  name: string;
  hex: string;
  description: string;
}

export type Category = 'todos' | 'rostro' | 'labios' | 'ojos' | 'brillo';

export interface Product {
  id: string;
  name: string;
  category: Category;
  categoryLabel: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  longDescription: string;
  benefits: string[];
  ingredients: string;
  shades: Shade[];
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  id: string; // combination of product ID and shade ID
  product: Product;
  selectedShade: Shade;
  quantity: number;
}

export type Undertone = 'cool' | 'neutral' | 'warm';
export type SkinTone = 'fair' | 'medium' | 'deep';

export type LookType = 'natural' | 'glam' | 'matte' | 'minimalist';
