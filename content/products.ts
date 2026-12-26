import type { Product } from '@/types/product';

const SHOE_SIZES = ['37', '38', '39', '40', '41', '42'];
const HEEL_SIZES = ['34', '35', '36', '37', '38', '39'];
const SHIRT_SIZES = ['P', 'M', 'G', 'GG'];
const PANTS_SIZES = ['38', '40', '42', '44', '46'];

/**
 * Catálogo da loja, em ordem de cor (do vermelho ao azul). A posição na lista
 * define a vizinhança entre as cores.
 */
export const PRODUCTS: Product[] = [
  {
    slug: 'scarpin-bordado',
    name: 'Scarpin Bordado',
    category: 'Calçados',
    price: 450,
    description:
      'Bordado floral da ponta ao salto, em vermelho profundo. Para festa que merece.',
    details: ['Salto fino', 'Bordado floral', 'Bico fino'],
    sizes: HEEL_SIZES,
    tone: { background: '#a8122f', ink: '#ffffff' },
    photo: {
      src: '/products/scarpin-bordado.webp',
      alt: 'Scarpin vermelho com bordado floral',
      focus: '45% 60%',
    },
  },
  {
    slug: 'camiseta-sem-planos',
    name: 'Camiseta Sem Planos',
    category: 'Camisetas',
    price: 80,
    description:
      'O recado vai nas costas. Rosa-choque, corte amplo e nenhum compromisso.',
    details: ['Algodão', 'Estampa nas costas', 'Corte amplo'],
    sizes: SHIRT_SIZES,
    tone: { background: '#cf1a5b', ink: '#ffffff' },
    photo: {
      src: '/products/camiseta-sem-planos.webp',
      alt: 'Pessoa de costas com camiseta rosa-choque escrita No plans for summer',
      focus: '50% 62%',
    },
  },
  {
    slug: 'camiseta-chiclete',
    name: 'Camiseta Chiclete',
    category: 'Camisetas',
    price: 45,
    originalPrice: 50,
    description:
      'Rosa vivo, malha leve e corte reto. Sozinha já resolve o visual.',
    details: ['Algodão', 'Corte reto', 'Gola careca'],
    sizes: SHIRT_SIZES,
    tone: { background: '#ff93a2', ink: '#24090f' },
    photo: {
      src: '/products/camiseta-chiclete.webp',
      alt: 'Pessoa de boné com camiseta rosa',
      focus: '50% 48%',
    },
  },
  {
    slug: 'tenis-lima',
    name: 'Tênis Lima',
    category: 'Calçados',
    price: 350,
    description:
      'Solado vazado e linhas que parecem derretidas. O tênis mais ousado da loja.',
    details: ['Solado vazado', 'Alça traseira', 'Cabedal leve'],
    sizes: SHOE_SIZES,
    tone: { background: '#e8948a', ink: '#1c0f0d' },
    photo: {
      src: '/products/tenis-lima.webp',
      alt: 'Tênis verde e amarelo de solado vazado',
      focus: '52% 60%',
    },
  },
  {
    slug: 'camiseta-argila',
    name: 'Camiseta Argila',
    category: 'Camisetas',
    price: 90,
    description: 'Marrom avermelhado, malha encorpada e caimento firme.',
    details: ['Algodão encorpado', 'Corte reto', 'Gola careca'],
    sizes: SHIRT_SIZES,
    tone: { background: '#a4553d', ink: '#ffffff' },
    photo: {
      src: '/products/camiseta-argila.webp',
      alt: 'Pessoa de braços cruzados com camiseta marrom',
      focus: '50% 45%',
    },
  },
  {
    slug: 'bota-ambar',
    name: 'Bota Âmbar',
    category: 'Calçados',
    price: 120,
    originalPrice: 150,
    description:
      'Cano alto em couro envernizado, com cadarço na mesma cor do solado. Feita para aparecer.',
    details: ['Cano alto', 'Solado de borracha', 'Cadarço encerado'],
    sizes: SHOE_SIZES,
    tone: { background: '#f2a516', ink: '#17130c' },
    photo: {
      src: '/products/bota-ambar.webp',
      alt: 'Par de botas amarelas de cano alto',
      focus: '50% 60%',
    },
  },
  {
    slug: 'camiseta-arcade',
    name: 'Camiseta Arcade',
    category: 'Camisetas',
    price: 70,
    description:
      'Estampa de fliperama em amarelo desbotado, com cara de achado de brechó.',
    details: ['Algodão', 'Estampa frontal', 'Corte solto'],
    sizes: SHIRT_SIZES,
    tone: { background: '#efcf57', ink: '#1d1804' },
    photo: {
      src: '/products/camiseta-arcade.webp',
      alt: 'Pessoa de óculos escuros com camiseta amarela estampada',
      focus: '55% 42%',
    },
  },
  {
    slug: 'calca-oliva',
    name: 'Calça Oliva',
    category: 'Calças',
    price: 99,
    originalPrice: 110,
    description:
      'Veludo cotelê macio, com pregas na frente. Pode puxar, ela aguenta.',
    details: ['Veludo cotelê', 'Pregas frontais', 'Cintura alta'],
    sizes: PANTS_SIZES,
    tone: { background: '#a9ae69', ink: '#181a08' },
    photo: {
      src: '/products/calca-oliva.webp',
      alt: 'Quatro mãos esticando uma calça verde-oliva',
      focus: '50% 55%',
    },
  },
  {
    slug: 'cargo-musgo',
    name: 'Cargo Musgo',
    category: 'Calças',
    price: 140,
    description:
      'Bolsos laterais e punho elástico. Para quem carrega a casa junto.',
    details: ['Bolsos laterais', 'Punho elástico', 'Corte solto'],
    sizes: PANTS_SIZES,
    tone: { background: '#66653f', ink: '#ffffff' },
    photo: {
      src: '/products/cargo-musgo.webp',
      alt: 'Pessoa com calça cargo verde ao lado de uma planta',
      focus: '50% 58%',
    },
  },
  {
    slug: 'camiseta-giz',
    name: 'Camiseta Giz',
    category: 'Camisetas',
    price: 60,
    description: 'A branca que combina com tudo o que você já tem no armário.',
    details: ['Algodão', 'Corte reto', 'Gola careca'],
    sizes: SHIRT_SIZES,
    tone: { background: '#e9dfd0', ink: '#1d1913' },
    photo: {
      src: '/products/camiseta-giz.webp',
      alt: 'Pessoa sentada em cadeira de vime com camiseta branca',
      focus: '50% 45%',
    },
  },
  {
    slug: 'calca-grafite',
    name: 'Calça Grafite',
    category: 'Calças',
    price: 100,
    description:
      'Tecido mesclado com bolso na diagonal. Alfaiataria sem formalidade.',
    details: ['Bolso diagonal', 'Tecido mesclado', 'Cós alto'],
    sizes: PANTS_SIZES,
    tone: { background: '#4f6064', ink: '#ffffff' },
    photo: {
      src: '/products/calca-grafite.webp',
      alt: 'Mão no bolso de uma calça cinza',
      focus: '55% 50%',
    },
  },
  {
    slug: 'chuteira-noturna',
    name: 'Chuteira Noturna',
    category: 'Calçados',
    price: 250,
    description:
      'Travas de borracha e cabedal resistente, para gramado natural. As faixas laranja somem na velocidade.',
    details: [
      'Para campo',
      'Travas de borracha',
      'Material sintético resistente',
    ],
    sizes: SHOE_SIZES,
    tone: { background: '#0d4f55', ink: '#ffffff' },
    photo: {
      src: '/products/chuteira-noturna.webp',
      alt: 'Par de chuteiras pretas com faixas laranja',
      focus: '42% 60%',
    },
  },
  {
    slug: 'tenis-areia',
    name: 'Tênis Areia',
    category: 'Calçados',
    price: 550,
    description:
      'Nobuck macio em tom de areia, com sola escura. Vai do trabalho ao fim de semana.',
    details: ['Nobuck', 'Perfil baixo', 'Palmilha macia'],
    sizes: SHOE_SIZES,
    tone: { background: '#1d6678', ink: '#ffffff' },
    photo: {
      src: '/products/tenis-areia.webp',
      alt: 'Mão segurando um par de tênis bege pelo cadarço',
      focus: '55% 62%',
    },
  },
  {
    slug: 'jeans-indigo',
    name: 'Jeans Índigo',
    category: 'Calças',
    price: 130,
    description: 'Azul fechado, corte justo e barra para dobrar.',
    details: ['Corte justo', 'Cintura média', 'Barra para dobrar'],
    sizes: PANTS_SIZES,
    tone: { background: '#27457f', ink: '#ffffff' },
    photo: {
      src: '/products/jeans-indigo.webp',
      alt: 'Pessoa com calça jeans azul-escura',
      focus: '50% 55%',
    },
  },
  {
    slug: 'trio-jeans',
    name: 'Trio Jeans',
    category: 'Calças',
    price: 120,
    description: 'Três lavagens, do claro ao escuro, em um kit só.',
    details: ['Kit com 3 calças', 'Três lavagens', 'Corte reto'],
    sizes: PANTS_SIZES,
    tone: { background: '#a9bbdd', ink: '#0f1626' },
    photo: {
      src: '/products/trio-jeans.webp',
      alt: 'Três calças jeans no ar',
      focus: '50% 48%',
    },
  },
];

export const INITIAL_PRODUCT =
  PRODUCTS.find(product => product.slug === 'bota-ambar') ?? PRODUCTS[0];
