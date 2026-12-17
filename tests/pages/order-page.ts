import type { Locator, Page } from '@playwright/test'

export class OrderPage {
  readonly page: Page
  readonly statusButton: Locator
  // add more locators here
  readonly searchOrderInput: Locator
  readonly searchOrderButton: Locator
  readonly orderStatusOpen: Locator
  readonly orderNameDetails: Locator
  readonly orderNotFoundText: Locator
  readonly orderNotFoundImage: Locator

  constructor(page: Page) {
    this.page = page
    this.statusButton = page.getByTestId('openStatusPopup-button')
    this.statusButton = page.getByTestId('openStatusPopup-button')
    this.searchOrderInput = page.getByRole('spinbutton')
    this.searchOrderButton = page.getByRole('button', { name: 'track', exact: true })
    this.orderStatusOpen = page.getByText(/open/i)
    this.orderNameDetails = page.getByText('Mark', { exact: true })
    this.orderNotFoundText = page.getByText(/order not found/i)
    this.orderNotFoundImage = page.getByRole('img')
  }
}

export async function nonExistingOrderMock(page: Page): Promise<void> {
  await page.route('**/orders/*', async (route: Route) => {
    await route.fulfill({})
  })
}