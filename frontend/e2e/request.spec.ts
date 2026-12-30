import { expect, test, type Page } from '@playwright/test'

async function shortlistWith(page: Page, ids: string[], path = '/shortlist') {
  await page.goto('/')
  await page.evaluate((list) => localStorage.setItem('callipso.shortlist.v1', JSON.stringify(list)), ids)
  await page.goto(path)
}

test('empty form shows errors and does not send', async ({ page }) => {
  await shortlistWith(page, ['eg-hurghada-1'])
  await page.getByRole('button', { name: 'Отправить', exact: true }).click()

  await expect(page.getByText('Укажите имя')).toBeVisible()
  await expect(page.getByText('Укажите телефон, email или ник в Telegram')).toBeVisible()
  await expect(page.getByLabel('Имя')).toBeFocused()
  await expect(page.getByTestId('request-sent')).toHaveCount(0)
})

test('valid form shows "Sent"', async ({ page }) => {
  await shortlistWith(page, ['eg-hurghada-1', 'tr-side-1'])
  await page.getByLabel('Имя').fill('Анна')
  await page.getByLabel('Как с вами связаться').fill('+7 900 123-45-67')
  await page.getByLabel(/Комментарий/).fill('Июнь, двое взрослых')
  await page.getByRole('button', { name: 'Отправить', exact: true }).click()

  await expect(page.getByTestId('request-sent')).toContainText('Отправлено')
  await expect(page.getByTestId('request-sent')).toContainText('Спасибо, Анна!')
})

test('email and Telegram are accepted as a contact', async ({ page }) => {
  await shortlistWith(page, ['eg-hurghada-1'])
  for (const contact of ['anna@example.com', '@anna_travels']) {
    await page.getByLabel('Имя').fill('Анна')
    await page.getByLabel('Как с вами связаться').fill(contact)
    await page.getByRole('button', { name: 'Отправить', exact: true }).click()
    await expect(page.getByTestId('request-sent')).toBeVisible()
    await page.getByRole('button', { name: 'Отправить ещё раз' }).click()
  }
})

test('nonsense contact is rejected', async ({ page }) => {
  await shortlistWith(page, ['eg-hurghada-1'])
  await page.getByLabel('Имя').fill('Анна')
  await page.getByLabel('Как с вами связаться').fill('123')
  await page.getByRole('button', { name: 'Отправить', exact: true }).click()
  await expect(page.getByText('Укажите телефон, email или ник в Telegram')).toBeVisible()
})

test('form is in English on the English site', async ({ page }) => {
  await shortlistWith(page, ['eg-hurghada-1'], '/en/shortlist')
  await page.getByLabel('Name').fill('Anna')
  await page.getByLabel('How can we reach you').fill('anna@example.com')
  await page.getByRole('button', { name: 'Send', exact: true }).click()
  await expect(page.getByTestId('request-sent')).toContainText('Thank you, Anna!')
})

test('no form for an empty shortlist, a shared link, or tours that are all gone', async ({ page }) => {
  await page.goto('/shortlist')
  await expect(page.getByRole('button', { name: 'Отправить', exact: true })).toHaveCount(0)

  await page.goto('/shortlist?ids=eg-hurghada-1')
  await expect(page.getByTestId('shortlist-item')).toHaveCount(1)
  await expect(page.getByRole('button', { name: 'Отправить', exact: true })).toHaveCount(0)

  await shortlistWith(page, ['gone-tour'])
  await expect(page.getByTestId('unavailable-card')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Отправить', exact: true })).toHaveCount(0)
})
