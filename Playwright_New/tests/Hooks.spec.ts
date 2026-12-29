//Hooks are used to execute common code before or after test cases
//They help us avoid repeating the same setup and cleanup code every test

//beforeAll() --> Once run before all test cases 
//afterAll() --> Once run after all test cases 
//beforeEach() --> runs before each test
//afterEach() --> runs after each test


import { test, expect } from '@playwright/test'
import path from 'node:path'

test.beforeAll(async()=>{
    console.log("Before All Test")
})

test.beforeEach(async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()
})

test('Valid Login 1 - URL Check', async({page})=>{
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})

test('Valid Login 2 - Title Check', async({page})=>{
    await expect(page).toHaveTitle('Swag Labs')
})

test('Valid Login 3 - Product Check', async({page})=>{
    let products = page.getByText('Products')
    await expect(products).toBeVisible()
})

test('Valid Login 4 - Product Count', async({page})=>{
    const productCount = await page.locator('.inventory_item_name').count()
    console.log(productCount)
    expect(productCount).toBe(6)
})

test.afterEach(async({page})=>{
    await page.screenshot({path: `TestScreenshot/test_${Date.now()}.jpg`})
})

test.afterAll(async()=>{
    console.log("After All Test")
})
