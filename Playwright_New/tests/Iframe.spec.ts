import { test } from '@playwright/test'

test('Iframe', async({page})=>{
    await page.goto("https://letcode.in/frame")

    let frame1 = page.frameLocator('#firstFr')

    await frame1.locator('[name="fname"]').fill("Monika")
    await frame1.locator('[name="lname"]').fill("R")

    let frame2 = frame1.frameLocator('[src="/innerframe"]')

    await frame2.locator('[name="email"]').fill("monika@gmail.com")

    await page.waitForTimeout(3000)
})