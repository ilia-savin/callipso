import { expect, test } from '@playwright/test'

test('catalog lists tours and filters by country', async ({ page }) => {
  await page.goto('/')
  const cards = page.getByTestId('tour-card')
  await expect(cards).toHaveCount(8)

  await page.getByRole('button', { name: 'Египет' }).click()
  await expect(cards).toHaveCount(2)
  await expect(page).toHaveURL(/country=/)

  await page.getByRole('button', { name: 'Все страны' }).click()
  await expect(cards).toHaveCount(8)
})

test('sorts by price', async ({ page }) => {
  await page.goto('/?sort=priceDesc')
  await expect(page.getByTestId('tour-card').first()).toContainText('Palm Lagoon Villas')
})

test('opens a tour page and goes back to the catalog', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /Coral Bay Club/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Coral Bay Club')
  await expect(page.getByText('Всё включено')).toBeVisible()

  await page.getByRole('link', { name: '← Все туры' }).click()
  await expect(page.getByTestId('tour-card')).toHaveCount(8)
})

test('unknown tour shows a clear message', async ({ page }) => {
  await page.goto('/tours/no-such-tour')
  await expect(page.getByRole('heading', { name: 'Этот тур больше недоступен' })).toBeVisible()
})

test('no horizontal page scroll on phones', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('tour-card')).toHaveCount(8)
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBe(0)
})

test('header fits on a 320px-wide phone (iPhone SE)', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/en')
  await page.getByRole('button', { name: 'Add Coral Bay Club to shortlist' }).click()
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBe(0)
  const switcher = await page.getByRole('link', { name: 'Русская версия' }).boundingBox()
  expect(switcher!.x + switcher!.width).toBeLessThanOrEqual(320)
})
