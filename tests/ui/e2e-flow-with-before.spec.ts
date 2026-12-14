import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login-page'
import { faker } from '@faker-js/faker/locale/en'
import { PASSWORD, USERNAME } from '../../config/env-data'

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

test('login with correct credentials and verify order creation page', async ({ page }) => {
  const orderCreationPage= await loginPage.signIn(USERNAME, PASSWORD)
  await expect(orderCreationPage.statusButton).toBeVisible()
  await expect(orderCreationPage.userNameInput).toBeVisible()
  await expect(orderCreationPage.phoneInput).toBeVisible()
  await expect(orderCreationPage.commentInput).toBeVisible()
  await expect(orderCreationPage.createOrderButton).toBeVisible()
})

test('login and create order', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)

  // let's create an order
  await orderCreationPage.userNameInput.fill('random-user')
  await orderCreationPage.phoneInput.fill('55665544')
  await orderCreationPage.commentInput.fill('leave nearby')
  await orderCreationPage.createOrderButton.click()

  // now verify success message
  await expect(orderCreationPage.successMessage).toBeVisible()
})

test('check errors on order creation', async ({}) => {
  // implement test
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.userNameInput.fill('a')
  await orderCreationPage.phoneInput.fill('12345')
  await orderCreationPage.commentInput.fill('fassddsadasfdfs')

  await expect(orderCreationPage.createOrderButton).toBeDisabled()

  await expect(orderCreationPage.costumerNameError).toBeVisible()
  await expect(orderCreationPage.phoneError).toBeVisible()
})

test('Logout from order page', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)

  // logout
  await orderCreationPage.logoutButton.click()

  // checks
  await expect(loginPage.signInButton).toBeVisible()
  // TODO fix app
  // await expect(orderCreationPage.logoutButton).toBeDisabled()

  // URL
  expect(loginPage.page.url()).toContain('signin')
})

test('order not found page', async ({}) => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)

  // search for order
  await orderCreationPage.statusButton.click()

  // fill order number
  await orderCreationPage.searchOrderInput.fill('25000')
  await orderCreationPage.searchOrderButton.click()

  // checks
  await expect(orderCreationPage.orderNotFoundText).toBeVisible()
  await expect(orderCreationPage.orderNotFoundImage).toBeVisible()
})