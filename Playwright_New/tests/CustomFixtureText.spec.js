import { test } from './CustomFixture.spec'
import { expect } from '@playwright/test'

test('Test Case 1', async({login})=>{
    await expect(login).toHaveURL("https://www.saucedemo.com/inventory.html")
})

test('Test Case 2', async({login})=>{
    await expect(login).toHaveTitle('Swag Labs')
})

test('Test Case 3', async({login})=>{
    const product = login.getByText('Products')
    await expect(product).toBeVisible()
})
