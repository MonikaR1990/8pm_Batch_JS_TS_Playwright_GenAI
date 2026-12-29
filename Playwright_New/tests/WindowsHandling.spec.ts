import { test } from '@playwright/test'

test('Windows Handling', async({page})=>{
    await page.goto("https://letcode.in/window") //30 seconds ==> 10 seconds

    const [newPage] = await Promise.all([
        page.waitForEvent('popup'), //newPage
        page.locator('#home').click() //click result
    ])


    await newPage.getByPlaceholder('Search practice labs...').fill("Playwright")
    await newPage.waitForTimeout(3000)
})


let fruits = ["Mango", "Orange", "Apple"]

let [f1] = fruits

//Promise.all()==> used to handle multiple asynchronus process