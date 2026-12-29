import { test, Page } from '@playwright/test'

test('Multiple Windows Handling', async({page, context})=>{
    await page.goto("https://letcode.in/window")

    await Promise.all([
        context.waitForEvent('page'),
        context.waitForEvent('page'),
        page.locator('#multi').click()
    ])

    let alertPage: Page
    let dropDownPage: Page

    for(let p of context.pages())
    {
        await p.waitForLoadState('load')
        if(p.url().includes('/alert'))
        {
            alertPage = p
            await alertPage.bringToFront()
            console.log(alertPage.url())
            console.log(await alertPage.title())
            await alertPage.getByText('Contact').first().click()
            await alertPage.waitForTimeout(3000)

        }  
        if(p.url().includes('/dropdowns')) 
        {
            dropDownPage = p
            await dropDownPage.bringToFront()
            console.log(dropDownPage.url())
            console.log(await dropDownPage.title())
            await dropDownPage.locator('#fruits').selectOption('1')
            await dropDownPage.waitForTimeout(3000)
        }
    }


})


// interface Page
// {
//     goto()
//     locator()
//     getByText()
//     url()
//     ...
// }