import { test } from '@playwright/test'

test('Dialog Box Accept', async({page})=>{
    await page.goto("https://letcode.in/alert/")

   page.on('dialog', async dialog=>{
        await page.waitForTimeout(3000)
        console.log(dialog.message())
        await dialog.accept()
   })

   await page.getByText('Simple Alert').click();
})

test('Dialog Box Dimiss', async({page})=>{
    await page.goto("https://letcode.in/alert/")

    page.on('dialog', async d =>{
        await page.waitForTimeout(3000)
        console.log(d.message())
        await d.dismiss()
    })

    await page.getByText('Confirm Alert').click();
})

test('Dialog Prompt Alert', async({page})=>{
    await page.goto("https://letcode.in/alert/")

    page.on('dialog', async d =>{
        await page.waitForTimeout(3000)
        console.log(d.message())
        await d.accept('Monika')
    })

    await page.getByText('Prompt Alert').click();
})