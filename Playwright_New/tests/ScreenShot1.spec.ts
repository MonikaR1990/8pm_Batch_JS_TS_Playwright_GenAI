import { test } from '@playwright/test'

test('screenshot_1', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    //await page.waitForLoadState('networkidle', {timeout: 50000})
    // await page.screenshot({path: 'E:\\testingpage.jpg'})
    // await page.screenshot({path: 'E:\\testingpage1.jpg', fullPage: true})
    // await page.screenshot({path: `TestingPages/testingPage.jpg`})

    // let button = page.locator('.start')
    // await button.screenshot({path: `ElementsShots/buttons/startbutton.jpg`})

    // let name = "keerthana"
    // console.log(`Screenshot taken succssfull ${name}`)
})


