import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login-page'
import { faker } from '@faker-js/faker/locale/en'
import { PASSWORD, USERNAME } from '../../config/env-data'
import { OrderPage } from '../pages/order-page'
import { existingOrderMock, nonExistingOrderMock, serverErrorOrderMock } from '../mocks/order-mocks'

let loginPage: LoginPage

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page)
  await loginPage.open()
})

test('signIn button disabled when incorrect data inserted', async ({}) => {
  await loginPage.usernameField.fill(faker.lorem.word(2))
  await loginPage.passwordField.fill(faker.lorem.word(7))
  await expect(loginPage.signInButton).toBeDisabled()
})

test('error message displayed when incorrect credentials used', async ({}) => {
  // implement test
})

test('login with correct credentials and verify order creation page', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await expect(orderCreationPage.statusButton).toBeVisible()
  // verify at least few elements on the order creation page
})

test('login and create order', async ({}) => {
  // implement test
})

test('order found page', async ({}) => {
  const orderCreationPage: OrderPage = await loginPage.signIn(USERNAME, PASSWORD)
  //
  await existingOrderMock(orderCreationPage.page)

  // search for order
  await orderCreationPage.statusButton.click()

  // fill order number
  await orderCreationPage.searchOrderInput.fill('20616')
  await orderCreationPage.searchOrderButton.click()

  // checks
  await expect(orderCreationPage.orderStatusOpen).toBeVisible()
  await expect(orderCreationPage.orderNameDetails).toBeVisible()
})

test('order not found page', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  //init mock
  await nonExistingOrderMock(orderCreationPage.page)

  // let's create an order
  await orderCreationPage.statusButton.click()

  await orderCreationPage.searchOrderInput.fill('0')
  await orderCreationPage.searchOrderButton.click()

  await expect(orderCreationPage.orderNotFoundText).toBeVisible()
  await expect(orderCreationPage.orderNotFoundImage).toBeVisible()
})

test('order search -> error on server side', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await serverErrorOrderMock(orderCreationPage.page)

  await orderCreationPage.statusButton.click()
  await orderCreationPage.searchOrderInput.fill('0')
  await orderCreationPage.searchOrderButton.click()

})