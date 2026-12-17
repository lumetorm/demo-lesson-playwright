import type { Page, Route } from '@playwright/test'

export async function existingOrderMock(page: Page): Promise<void> {
  const order = {
    status: 'OPEN',
    courierId: null,
    customerName: 'Mark',
    customerPhone: '55667788',
    comment: 'keep near door',
    id: 23999,
  }

  await page.route('**/orders/*', async (route): Promise<void> => {
    await route.fulfill({
      body: JSON.stringify(order),
    })
  })
}

export async function nonExistingOrderMock(page: Page): Promise<void> {
  await page.route('**/orders/*', async (route): Promise<void> => {
    await route.fulfill({})
  })
}

export async function serverErrorOrderMock(page: Page): Promise<void> {
  await page.route('**/orders/*', async (route): Promise<void> => {
    await route.fulfill({
      status: 500,
    })
  })
}


