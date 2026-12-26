export type Category = 'Calçados' | 'Camisetas' | 'Calças';

export type Tone = { background: string; ink: string };

export type ProductPhoto = { src: string; alt: string; focus: string };

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number;
  originalPrice?: number;
  description: string;
  details: string[];
  sizes: string[];
  tone: Tone;
  photo: ProductPhoto;
};
