import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { PRODUCTS } from '@/content/products';
import { CART, CATALOG, CHECKOUT, NOT_FOUND, PRODUCT } from '@/content/site';

const BOOT_URL = '/pecas/bota-ambar';

async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map(({ id, nodes }) => ({ id, target: nodes[0]?.target }))
  ).toEqual([]);
}

function getDrawer(page: Page) {
  return page.getByRole('dialog', { name: CART.title });
}

async function addFromCatalog(page: Page, name: string, size: string) {
  await page
    .getByRole('button', { name: `Adicionar ${name}, tamanho ${size}` })
    .click();
}

test('choosing a color changes the product and the page color', async ({
  page,
}) => {
  await page.goto('/');
  const target = PRODUCTS[0];

  await page.getByRole('button', { name: target.name, exact: true }).click();

  await expect(
    page.getByRole('heading', { level: 2, name: target.name })
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: target.name, exact: true })
  ).toHaveAttribute('aria-pressed', 'true');
});

test('asks for a size before adding to the bag', async ({ page }) => {
  await page.goto(BOOT_URL);
  await page.getByRole('button', { name: PRODUCT.addLabel }).click();

  await expect(page.getByText(PRODUCT.sizeError)).toBeVisible();
  await expect(getDrawer(page)).toBeHidden();
});

test('adds the chosen size and keeps the bag after reloading', async ({
  page,
}) => {
  await page.goto(BOOT_URL);
  await page.getByRole('radio', { name: '39' }).check({ force: true });
  await page.getByRole('button', { name: PRODUCT.addLabel }).click();

  await expect(getDrawer(page).getByText('Tamanho 39')).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: CART.open }).click();
  await expect(getDrawer(page).getByText('Tamanho 39')).toBeVisible();
});

test('one tap on a size adds the piece from the catalog', async ({ page }) => {
  await page.goto('/');
  await addFromCatalog(page, 'Camiseta Giz', 'M');
  await addFromCatalog(page, 'Camiseta Giz', 'M');

  const dock = page.getByRole('complementary', { name: CART.title });
  await expect(dock).toContainText('2 peças');
  await expect(dock).toContainText('R$ 120,00');
});

test('changes quantities and removes a piece in the bag', async ({ page }) => {
  await page.goto('/');
  await addFromCatalog(page, 'Camiseta Giz', 'M');
  await page.getByRole('button', { name: CART.open }).click();
  const drawer = getDrawer(page);

  await drawer.getByRole('button', { name: /^Aumentar/ }).click();
  await expect(drawer.getByText('R$ 145,00')).toBeVisible();

  await drawer.getByRole('button', { name: /^Diminuir/ }).click();
  await drawer.getByRole('button', { name: /^Diminuir/ }).click();
  await expect(drawer.getByText(CART.emptyTitle)).toBeVisible();
});

test('filters, searches and sorts the catalog', async ({ page }) => {
  await page.goto('/');
  const tiles = page.locator(`#${CATALOG.id} h3`);
  await expect(tiles).toHaveCount(PRODUCTS.length);

  await page.getByRole('button', { name: 'Calças', exact: true }).click();
  await expect(tiles).toHaveCount(5);

  await page.getByLabel(CATALOG.sortLabel).selectOption('lowest-price');
  await expect(tiles.first()).toHaveText('Calça Oliva');

  await page.getByLabel(CATALOG.searchLabel).fill('nada disso');
  await expect(page.getByText(CATALOG.emptyTitle)).toBeVisible();

  await page.getByRole('button', { name: CATALOG.reset }).click();
  await expect(tiles).toHaveCount(PRODUCTS.length);
});

test('keeps favorites after reloading', async ({ page }) => {
  await page.goto(BOOT_URL);
  await page
    .getByRole('article')
    .getByRole('button', { name: 'Favoritar Bota Âmbar' })
    .click();

  await page.goto('/');
  await page.getByRole('button', { name: `${CATALOG.favorites} (1)` }).click();
  await expect(page.locator(`#${CATALOG.id} h3`)).toHaveText(['Bota Âmbar']);
});

test('simulates an order from the bag to the confirmation', async ({
  page,
}) => {
  await page.goto('/');
  await addFromCatalog(page, 'Trio Jeans', '42');
  await page.getByRole('button', { name: CART.open }).click();
  await getDrawer(page).getByRole('link', { name: CART.checkout }).click();
  await expect(page).toHaveURL('/finalizar');
  await expect(getDrawer(page)).toBeHidden();

  await page.getByRole('button', { name: CHECKOUT.submit }).click();
  await expect(page.getByLabel(CHECKOUT.nameLabel)).toBeFocused();

  await page.getByLabel(CHECKOUT.nameLabel).fill('Ana Souza');
  await page.getByLabel(CHECKOUT.emailLabel).fill('ana@exemplo.com');
  await page.getByLabel(CHECKOUT.zipCodeLabel).fill('01001000');
  await expect(page.getByLabel(CHECKOUT.zipCodeLabel)).toHaveValue('01001-000');
  await page.getByRole('button', { name: CHECKOUT.submit }).click();

  await expect(
    page.getByRole('heading', { name: CHECKOUT.doneTitle })
  ).toBeFocused();
  await page.reload();
  await expect(page.getByText(CART.emptyTitle).first()).toBeVisible();
});

test('unknown pages explain what happened', async ({ page }) => {
  const response = await page.goto('/pecas/inexistente');
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole('heading', { name: NOT_FOUND.title })
  ).toBeVisible();
});

test('pages have no horizontal overflow', async ({ page }) => {
  for (const path of ['/', BOOT_URL, '/finalizar']) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test.describe('accessibility', () => {
  test('home', async ({ page }) => {
    await page.goto('/');
    await expectNoViolations(page);
  });

  test('product, open bag and checkout', async ({ page }) => {
    await page.goto('/pecas/calca-oliva');
    await expectNoViolations(page);

    await page.getByRole('radio', { name: '42' }).check({ force: true });
    await page.getByRole('button', { name: PRODUCT.addLabel }).click();
    await getDrawer(page).evaluate(drawer =>
      Promise.all(drawer.getAnimations().map(({ finished }) => finished))
    );
    await expectNoViolations(page);

    await page.goto('/finalizar');
    await page.getByRole('button', { name: CHECKOUT.submit }).click();
    await expectNoViolations(page);
  });
});
