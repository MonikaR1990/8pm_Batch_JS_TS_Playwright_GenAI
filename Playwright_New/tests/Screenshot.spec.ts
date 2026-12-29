import { test } from '@playwright/test'

test('Screenshot_1', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.screenshot({path:'E:\\amazon.jpg'})
})

test('Screenshot_2', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.screenshot({path:'E:\\amazon1.jpg', fullPage: true})
})

test('Screenshot_3', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.screenshot({path:`screenshot/amazon.jpg`, fullPage: true})
})

test('Screenshot_4', async({page})=>{
    await page.goto("https://www.amazon.in/")
    const searchBox = page.locator('input#twotabsearchtextbox')
    await searchBox.screenshot({path: `screenshot/searchbox.jpg`})
})


test('Screenshot_5', async({page})=>{
    await page.goto("https://www.amazon.in/")
})


