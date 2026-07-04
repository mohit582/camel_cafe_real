export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // in QAR
  category?: string; // e.g. 'Coffee', 'Bakery', etc.
  image?: string;
  badge?: string; // e.g. '🔥 Pick'
  isPopular?: boolean;
  isDailyFresh?: boolean;
  calories?: number;
  allergens?: string[];
}

export type MenuCategoryName = 'pastries' | 'sweets' | 'coffee' | 'coolers' | 'savories' | 'acai' | 'camel-milk';

export interface MenuCategory {
  id: MenuCategoryName;
  title: string;
  description: string;
  badgeColor: string; // Tailwind bg
  textColor: string; // Tailwind text
  borderColor: string; // Tailwind border
  accentColor: string; // Tailwind bg theme colour
  hoverColor: string; // Hover colour
  items: MenuItem[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  itemOrdered: string;
}
