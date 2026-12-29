//A fixture provides everything a test needs to execute

//Test fixture is a pre-defined setup or reusble object

//common playwright fixtures

//browser ==> Browser Instance (browser object)
//context ==> seperate browser session
//page ==> Brower Tab/Page
//request 

import { test, expect, chromium } from '@playwright/test'

test('Fixture', async()=>{
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://www.google.com/")
})

test('browser', async({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://www.google.com/")
})

test('context', async({context})=>{
    const page = await context.newPage()
    await page.goto("https://www.google.com/")
})

test('page', async({page})=>{
    await page.goto("https://www.google.com/")
})

test('Two users login', async({browser})=>{
    const context1 = await browser.newContext()
    const context2 = await browser.newContext()

    const page1 = await context1.newPage()
    const page2 = await context2.newPage()

    await page1.goto("https://demowebshop.tricentis.com/login")
    await page1.waitForTimeout(3000)
    await page1.locator('#Email').fill("sonya.a@gmail.com")
    await page1.locator('#Password').fill("sonya@123")
    await page1.locator('.button-1.login-button').click()
    

    await page2.goto("https://www.saucedemo.com/")
    await page1.waitForTimeout(3000)
    await page2.locator('#user-name').fill('standard_user')
    await page2.locator('#password').fill('secret_sauce')
    await page2.locator('#login-button').click()

})

