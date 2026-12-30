import { expect, test } from '@playwright/test'

test('каталог показывает туры и фильтрует по стране', async ({ page }) => {
  await page.goto('/')
  const cards = page.getByTestId('tour-card')
  await expect(cards).toHaveCount(8)

  await page.getByRole('button', { name: 'Египет' }).click()
  await expect(cards).toHaveCount(2)
  await expect(page).toHaveURL(/country=/)

  await page.getByRole('button', { name: 'Все страны' }).click()
  await expect(cards).toHaveCount(8)
})

test('сортировка по цене', async ({ page }) => {
  await page.goto('/?sort=priceDesc')
  await expect(page.getByTestId('tour-card').first()).toContainText('Palm Lagoon Villas')
})

test('открывается страница тура и возвращает в каталог', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: /Coral Bay Club/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Coral Bay Club')
  await expect(page.getByText('Всё включено')).toBeVisible()

  await page.getByRole('link', { name: '← Все туры' }).click()
  await expect(page.getByTestId('tour-card')).toHaveCount(8)
})

test('несуществующий тур показывает понятное сообщение', async ({ page }) => {
  await page.goto('/tours/no-such-tour')
  await expect(page.getByRole('heading', { name: 'Этот тур больше недоступен' })).toBeVisible()
})

test('на телефоне нет горизонтальной прокрутки страницы', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('tour-card')).toHaveCount(8)
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBe(0)
})
