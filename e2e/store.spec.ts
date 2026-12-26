import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { PRODUCTS } from '@/content/products';
import {
  CART,
  CATALOG,
  CHECKOUT,
  HOME,
  LOOK,
  NOT_FOUND,
  PRODUCT,
} from '@/content/site';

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

function getBagButton(page: Page) {
  return page.getByRole('button', { name: new RegExp(`^${CART.button}`) });
}

async function addFromCatalog(page: Page, name: string, size: string) {
  await page
    .locator(`#${CATALOG.id}`)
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

test('changing colors quickly keeps only the last one', async ({ page }) => {
  await page.goto('/');
  const ruler = page.getByRole('group', { name: HOME.rulerLabel });
  const last = PRODUCTS[12];

  for (const product of [PRODUCTS[0], PRODUCTS[7], PRODUCTS[3], last]) {
    await ruler.getByRole('button', { name: product.name }).click();
  }

  const scenes = page.locator('section').first().locator('h2');
  await expect(scenes).toHaveText([last.name]);
});

test('works with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page
    .getByRole('group', { name: HOME.rulerLabel })
    .getByRole('button', { name: PRODUCTS[0].name })
    .click();

  await expect(page.locator('section').first().locator('h2')).toHaveText([
    PRODUCTS[0].name,
  ]);
  await addFromCatalog(page, 'Camiseta Giz', 'M');
  await expect(getBagButton(page)).toHaveAccessibleName(/1 peça/);
});

test('builds a look by matching tones', async ({ page }) => {
  await page.goto('/');
  const look = page.locator(`#${LOOK.id}`);
  const pieces = look.locator('h3');
  await expect(pieces).toHaveCount(3);
  const before = await pieces.allTextContents();

  await look.getByRole('button', { name: `${LOOK.next} calçados` }).click();
  await expect(pieces).toHaveCount(3);
  expect(await pieces.allTextContents()).not.toEqual(before);

  await look.getByRole('button', { name: LOOK.match }).click();
  await expect(pieces).toHaveCount(3);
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
  await expect(page.getByRole('button', { name: PRODUCT.added })).toBeVisible();

  await page.reload();
  await getBagButton(page).click();
  await expect(getDrawer(page).getByText('Tamanho 39')).toBeVisible();
});

test('one tap on a size adds the piece from the catalog', async ({ page }) => {
  await page.goto('/');
  await addFromCatalog(page, 'Camiseta Giz', 'M');
  await addFromCatalog(page, 'Camiseta Giz', 'M');

  await expect(getBagButton(page)).toHaveAccessibleName(/2 peças/);
  await getBagButton(page).click();
  await expect(getDrawer(page).getByText('R$ 120,00').first()).toBeVisible();
});

test('changes quantities and removes a piece in the bag', async ({ page }) => {
  await page.goto('/');
  await addFromCatalog(page, 'Camiseta Giz', 'M');
  await getBagButton(page).click();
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

test('keeps what was typed while the pieces are still moving', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByLabel(CATALOG.sortLabel).selectOption('lowest-price');
  await page.getByLabel(CATALOG.searchLabel).fill('ambar');

  await expect(page.locator(`#${CATALOG.id} h3`)).toHaveText(['Bota Âmbar']);
  await expect(page.getByLabel(CATALOG.searchLabel)).toHaveValue('ambar');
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
  await getBagButton(page).click();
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

test('pieces never cover their own names', async ({ page }) => {
  await page.goto('/');
  const ruler = page.getByRole('group', { name: HOME.rulerLabel });

  for (const product of PRODUCTS.filter(
    ({ cutout }) => cutout.anchor === 'bottom'
  )) {
    await ruler.getByRole('button', { name: product.name }).click();
    const scene = page.locator('section').first().locator('[data-piece]');
    await expect(scene).toHaveCount(1);
    await scene.evaluate(element =>
      Promise.all(
        element
          .getAnimations({ subtree: true })
          .filter(({ effect }) => effect?.getTiming().iterations === 1)
          .map(({ finished }) => finished)
      )
    );
    const piece = await scene.locator('[data-cutout]').boundingBox();
    const name = await scene.locator('h2').boundingBox();
    if (!piece || !name) throw new Error('missing piece or name');

    const isBeside = piece.x >= name.x + name.width;
    const isAbove = piece.y + piece.height <= name.y + 1;
    expect(isBeside || isAbove, product.name).toBe(true);
  }
});

test('the original photo opens on hover only after it has loaded', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'touch screens have no hover');

  let releasePhotos = () => {};
  const photosReleased = new Promise<void>(resolve => {
    releasePhotos = resolve;
  });
  await page.route(/_next\/image\?url=%2Fproducts/, async route => {
    await photosReleased;
    await route.continue();
  });

  await page.goto('/');
  const tile = page.locator(`#${CATALOG.id} > ul > li`).first();
  const piece = tile.locator('.tile-piece');
  const photo = tile.locator('.tile-photo');
  await tile.scrollIntoViewIfNeeded();
  await tile.hover();
  await page.waitForTimeout(400);
  await expect(piece).toHaveCSS('opacity', '1');
  await expect(photo).toHaveCSS('clip-path', 'circle(0.01% at 50% 60%)');

  releasePhotos();
  await expect(photo).toHaveCSS('clip-path', 'circle(110% at 50% 60%)');
  await expect(piece).toHaveCSS('opacity', '0');

  await page.mouse.move(0, 0);
  await expect(photo).toHaveCSS('clip-path', 'circle(0.01% at 50% 60%)');
  await expect(piece).toHaveCSS('opacity', '1');
});

test('the original photos load before anyone hovers the catalog', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'touch screens have no hover');

  await page.goto('/');
  await page
    .locator(`#${CATALOG.id} > ul > li`)
    .first()
    .scrollIntoViewIfNeeded();
  await expect(
    page.locator(`#${CATALOG.id} > ul > li[data-photo-ready]`).first()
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
    await getBagButton(page).click();
    await getDrawer(page).evaluate(drawer =>
      Promise.all(drawer.getAnimations().map(({ finished }) => finished))
    );
    await expectNoViolations(page);

    await page.goto('/finalizar');
    await page.getByRole('button', { name: CHECKOUT.submit }).click();
    await expectNoViolations(page);
  });
});
