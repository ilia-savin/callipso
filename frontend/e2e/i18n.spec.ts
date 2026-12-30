import { expect, test } from '@playwright/test'

test('switching to English keeps the page and the filters', async ({ page }) => {
  await page.goto('/?country=EG&sort=date')
  await expect(page.getByTestId('tour-card')).toHaveCount(2)

  await page.getByRole('link', { name: 'English version' }).click()
  await expect(page).toHaveURL(/\/en\?country=EG&sort=date$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Where to next?')
  await expect(page.getByRole('button', { name: 'Egypt' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('tour-card')).toHaveCount(2)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')

  await page.getByRole('link', { name: 'Русская версия' }).click()
  await expect(page).toHaveURL(/\/\?country=EG&sort=date$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Куда поедем?')
})

test('tour data comes in English', async ({ page }) => {
  await page.goto('/en/tours/ru-sochi-1')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Black Sea Breeze')
  await expect(page.getByText('Sochi, Russia')).toBeVisible()
  await expect(page.getByText('8 nights')).toBeVisible()
  await expect(page.getByText('1 July 2027, Yekaterinburg')).toBeVisible()
  await expect(page.getByText('₽87,300')).toBeVisible()
})

test('shortlist is shared between languages and the share link keeps the language', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Добавить Coral Bay Club в подборку' }).click()

  await page.goto('/en/shortlist')
  await expect(page.getByRole('heading', { name: 'My shortlist' })).toBeVisible()
  await expect(page.getByTestId('shortlist-item')).toContainText('Hurghada, Egypt')

  await page.goto('/en/shortlist?ids=tr-side-1')
  await expect(page.getByRole('heading', { name: 'Someone shared tours with you' })).toBeVisible()
  await page.getByRole('button', { name: 'Save to my shortlist' }).click()
  await expect(page).toHaveURL(/\/en\/shortlist$/)
  await expect(page.getByTestId('shortlist-count')).toHaveText('2')
})

test('unknown English page shows English 404', async ({ page }) => {
  await page.goto('/en/nope')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})
