import { test, expect } from '@playwright/test'

test('Video Recording', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()
    
    let userProfile = page.locator('.account').first()
    
    //Verification
    await expect(userProfile).toHaveText('kavya.a@gmail.com')


    await page.waitForTimeout(2000)
})