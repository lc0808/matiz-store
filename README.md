# Matiz

Loja de roupas e calçados em que a escolha começa pela cor. Cada peça pinta a página inteira com o próprio tom, e a sacola vira uma paleta com as cores do que foi escolhido.

É uma **loja fictícia**: nenhuma venda é real, nenhum pagamento é feito e o que for digitado no pedido não sai do navegador.

## Por que existe

O [ecommerce-frontend](https://github.com/lc0808/ecommerce-frontend) segue um protótipo pronto. A Matiz parte dos mesmos 15 produtos, preços e fotos, com direção visual, textos e interação próprios. As duas versões ficam no ar para mostrar os dois tipos de trabalho.

## O que dá para fazer

- Percorrer o catálogo por uma régua com as 15 cores
- Filtrar por categoria, buscar sem se preocupar com acentos e ordenar por cor ou preço
- Adicionar uma peça com um toque no tamanho, sem sair do catálogo
- Guardar favoritas e manter a sacola depois de fechar a página
- Ver um look completo com as peças de tom mais próximo
- Simular um pedido, da sacola à confirmação

## Tecnologias

Next.js 16 (App Router, páginas estáticas), React 19, TypeScript, Tailwind CSS 4, Vitest e Playwright com verificação de acessibilidade (axe).

## Como rodar

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev        # http://localhost:3200
```

| Comando             | O que faz                                    |
| ------------------- | -------------------------------------------- |
| `npm run build`     | Gera a versão de produção                    |
| `npm run lint`      | Verifica o código com ESLint                 |
| `npm run typecheck` | Verifica os tipos                            |
| `npm run test`      | Testa as regras da loja                      |
| `npm run test:e2e`  | Testa a loja no navegador, desktop e celular |

Em produção, defina `NEXT_PUBLIC_SITE_URL` com o endereço do site.

## Organização

- `content/`: catálogo e textos
- `lib/`: regras puras da loja, com testes
- `hooks/`: sacola e favoritas, salvas no navegador
- `components/`: interface, separada por área
- `app/`: páginas

As cores de cada peça ficam em `content/products.ts`, e um teste garante que o texto sobre elas tenha contraste mínimo de 4,5:1.

As marcas que aparecem nas fotos pertencem aos seus donos.
