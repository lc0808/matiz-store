import type { SortOption } from '@/lib/catalog';
import type { Category } from '@/types/product';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3200';

export const SITE = {
  name: 'matiz',
  title: 'Matiz: roupas e calçados pela cor',
  description:
    'Loja fictícia em que você escolhe a roupa pela cor. Projeto de design e desenvolvimento de Lucas Carvalho.',
  shareImage: {
    url: '/opengraph.jpg',
    width: 1200,
    height: 630,
    alt: 'Loja Matiz com a Bota Âmbar em destaque e a régua com as cores do catálogo',
  },
  skipLink: 'Ir para o conteúdo',
  backLink: 'Voltar para a loja',
};

export const HOME = {
  heading: 'Matiz, roupas e calçados escolhidos pela cor',
  rulerLabel: 'Escolha pela cor',
  detailsLink: 'Ver detalhes da peça',
  previous: 'Cor anterior',
  next: 'Próxima cor',
};

export const LOOK = {
  id: 'look',
  title: 'Três peças, uma paleta',
  text: 'Troque cada parte pelas setas ou deixe que o tom decida por você.',
  match: 'Combinar pelo tom',
  shuffle: 'Sortear',
  previous: 'Voltar em',
  next: 'Avançar em',
  total: 'O look completo:',
};

export const CATEGORIES: Category[] = ['Calçados', 'Camisetas', 'Calças'];

export const SORT_LABELS: Record<SortOption, string> = {
  tone: 'Por cor',
  'lowest-price': 'Menor preço',
  'highest-price': 'Maior preço',
};

export const CATALOG = {
  id: 'pecas',
  title: 'Do vermelho ao azul, tudo o que temos',
  hint: 'Toque no tamanho e a peça já vai para a sacola.',
  all: 'Tudo',
  categoryLabel: 'Categoria',
  favorites: 'Favoritas',
  searchLabel: 'Buscar peças',
  searchPlaceholder: 'Buscar peça',
  sortLabel: 'Ordenar',
  emptyTitle: 'Nenhuma peça por aqui.',
  emptyText: 'Tente outra palavra ou volte para todas as peças.',
  emptyFavorites: 'Toque no coração de uma peça para guardá-la aqui.',
  reset: 'Ver todas as peças',
};

export const NAV_LINKS = [
  { href: `/#${LOOK.id}`, label: 'Monte um look' },
  { href: `/#${CATALOG.id}`, label: 'Todas as peças' },
];

export const PRODUCT = {
  sizeLabel: 'Tamanho',
  sizeError: 'Escolha um tamanho para adicionar.',
  addLabel: 'Adicionar à sacola',
  added: 'Já está na sacola',
  lookTitle: 'Um look inteiro perto deste tom',
  lookTotal: 'As três peças juntas:',
};

export const CART = {
  title: 'Sua paleta',
  button: 'Sacola',
  close: 'Fechar',
  subtotal: 'Peças',
  shipping: 'Frete',
  freeShipping: 'Grátis',
  total: 'Total',
  checkout: 'Finalizar compra',
  emptyTitle: 'Sua paleta está vazia.',
  emptyText: 'Escolha um tamanho em qualquer peça para começar.',
};

export const CHECKOUT = {
  title: 'Finalizar compra',
  notice:
    'Esta loja é fictícia. Nada é cobrado, e o que você digitar não sai do seu navegador.',
  deliveryTitle: 'Entrega',
  nameLabel: 'Nome de quem vai receber',
  emailLabel: 'E-mail',
  zipCodeLabel: 'CEP',
  paymentTitle: 'Pagamento',
  paymentOptions: ['Pix', 'Cartão', 'Boleto'],
  summaryTitle: 'Resumo',
  submit: 'Simular pedido',
  doneTitle: 'Pedido simulado.',
  doneText:
    'Em uma loja de verdade, a confirmação chegaria por e-mail. Aqui, nenhum pagamento foi feito e nenhum dado foi enviado.',
};

export const NOT_FOUND = {
  title: 'Esta cor não existe.',
  text: 'A página que você procurou não está no catálogo.',
};

export const FOOTER = {
  notice:
    'A Matiz é uma loja fictícia, criada por Lucas Carvalho para mostrar design e desenvolvimento. Nenhuma venda é real, e as marcas que aparecem nas fotos pertencem aos seus donos.',
  prototypeText:
    'Os mesmos produtos também existem em uma versão que segue um protótipo pronto.',
  links: [
    {
      label: 'Ver a versão do protótipo',
      href: 'https://ecommerce-lucasvieira-dev.vercel.app/',
    },
    { label: 'GitHub de Lucas Carvalho', href: 'https://github.com/lc0808' },
  ],
  externalHint: 'abre em nova aba',
};
