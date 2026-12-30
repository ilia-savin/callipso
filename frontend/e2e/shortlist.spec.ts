import { expect, test } from '@playwright/test'

test('heart adds a tour to the shortlist and it survives a reload', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Добавить Coral Bay Club в подборку' }).click()
  await page.getByRole('button', { name: 'Добавить Sunset Garden в подборку' }).click()
  await expect(page.getByTestId('shortlist-count')).toHaveText('2')

  await page.reload()
  await expect(page.getByTestId('shortlist-count')).toHaveText('2')

  await page.goto('/shortlist')
  const cards = page.getByTestId('tour-card')
  await expect(cards).toHaveCount(2)
  await expect(cards.first()).toContainText('Coral Bay Club')
})

test('removing a tour from the shortlist page', async ({ page }) => {
  await page.goto('/tours/eg-hurghada-1')
  await page.getByRole('button', { name: 'Добавить в подборку' }).click()
  await expect(page.getByRole('button', { name: 'В подборке — убрать' })).toBeVisible()

  await page.goto('/shortlist')
  await page.getByRole('button', { name: 'Убрать Coral Bay Club из подборки' }).click()
  await expect(page.getByText('Пока здесь пусто')).toBeVisible()
})

test('shared link opens the shortlist on another device and can be saved', async ({ page }) => {
  // A fresh browser context has empty storage, just like another phone.
  await page.goto('/shortlist?ids=eg-hurghada-1,tr-side-1')
  await expect(page.getByRole('heading', { name: 'Вам прислали подборку' })).toBeVisible()
  await expect(page.getByTestId('tour-card')).toHaveCount(2)

  await page.getByRole('button', { name: 'Сохранить себе' }).click()
  await expect(page).toHaveURL(/\/shortlist$/)
  await expect(page.getByRole('heading', { name: 'Моя подборка' })).toBeVisible()
  await expect(page.getByTestId('shortlist-count')).toHaveText('2')
})

test('a tour taken off sale is shown as unavailable, not as an error', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() =>
    localStorage.setItem('callipso.shortlist.v1', JSON.stringify(['eg-hurghada-1', 'gone-tour'])),
  )
  await page.goto('/shortlist')
  await expect(page.getByTestId('tour-card')).toHaveCount(1)
  await expect(page.getByTestId('unavailable-card')).toContainText('Тур больше недоступен')

  await page.getByRole('button', { name: 'Убрать из подборки' }).click()
  await expect(page.getByTestId('unavailable-card')).toHaveCount(0)
  await expect(page.getByTestId('shortlist-count')).toHaveText('1')
})

test('broken data in storage does not break the site', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('callipso.shortlist.v1', '{not json'))
  await page.reload()
  await expect(page.getByTestId('tour-card')).toHaveCount(8)
  await expect(page.getByTestId('shortlist-count')).toHaveCount(0)
})

test('share button gives a link with tour ids only', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'clipboard permission is Chromium-only in Playwright')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/tours/tr-side-1')
  await page.getByRole('button', { name: 'Добавить в подборку' }).click()
  await page.goto('/shortlist')
  await page.getByRole('button', { name: 'Поделиться ссылкой' }).click()
  await expect(page.getByLabel('Ссылка на подборку')).toHaveValue(/\/shortlist\?ids=tr-side-1$/)
})
