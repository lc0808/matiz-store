export type Category = 'Calçados' | 'Camisetas' | 'Calças';

export type Tone = { background: string; ink: string };

export type ProductPhoto = { src: string; alt: string; focus: string };

export type CutoutAnchor = 'floor' | 'bottom' | 'top' | 'float' | 'cover';

export type ProductCutout = {
  src: string;
  width: number;
  height: number;
  anchor: CutoutAnchor;
};

export type DisplayWord = { text: string; width: number };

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
  word: DisplayWord;
  cutout: ProductCutout;
  photo: ProductPhoto;
};
