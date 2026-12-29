import { test, expect } from '@playwright/test';

test('Auto Wait', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('input#twotabsearchtextbox').fill('Laptop')
})

test('Wait For', async({page})=>{
    await page.goto("https://www.amazon.in/")
    const searchBtn = page.locator('input#twotabsearchtextbox')
    await searchBtn.waitFor({state: 'visible', timeout: 50000})
    await searchBtn.click();
})

test('waitForSelector', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.waitForSelector('input#twotabsearchtextbox', {state: 'visible', timeout: 50000}).click()
})

//wait until the expected URL reaches (30 seconds)
test('waitForURL', async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()

    await page.waitForURL('https://www.saucedemo.com/inventory.html', {timeout: 50000})

    const title = page.getByText('Products')
    await expect(title).toHaveText('Products')

})

test('waitForLoadState', async({page})=>{

    await page.goto("https://www.saucedemo.com/")
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()

    await page.waitForLoadState('domcontentloaded')

    const title1 = page.getByText('Products')
    await expect(title1).toHaveText('Products')

    await page.waitForLoadState('load')
    
    const title2 = page.getByText('Products')
    await expect(title2).toHaveText('Products')


    await page.waitForLoadState('networkidle') //0.5 secs
    
    const title3 = page.getByText('Products')
    await expect(title3).toHaveText('Products')
})

test('waitForTimeOut', async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()

   await page.waitForTimeout(3000)// --pasuses the test execution for 3 seconds

    const title = page.getByText('Products')
    await expect(title).toHaveText('Products')

    await page.waitForTimeout(3000)

})



//30 sec - 30000 milli seconds

//timeout exceed issue:
//1. Wrong Xpath or CSS Selector
//2. element load and visible take more than 30 secs (application slow)
//3. element present in Iframe
//4. element exist in DOM not present in UI
//5. Page not load fully
//6. element in disable mode
//7. Dynamic Element

//waitFor()
//waitForSelector()
//waitForLoadState()
//waitForURL()
//waitForEvent()
//waitFotTimeOut()


//waitForRequest()
//waitForResponse()

//1. waitFor()
//waitFor() locator/element to reach a specified state such as visible, hidden, attached, detached

//state:
//1. visible: elements exists in DOM and is visible to the user on the page
//2. hidden: elements exists in DOM but user can't see.
//3. attached: element exist in the DOM (but the element may or may not exists UI)
//4. detached: element completely removed from DOM


//2. waitForSelector()
//Wait for an element matching a given selector to reach specific state.


//3. waitForURL()
//wait until the expected URL reaches (30 seconds)
//click --> url change --> wait until expected url --> continue


//4. waitForLoadState()

//Resources
//HTML
//CSS
//Script
//Images
//Fonts
//Videos

//It is used to wait untiil a particular page loading state reached before continue other next steps

//3 loading state
// domcontentloaded
// load
// neworkIdel

//domcontentloaded ==> wait until the HTML is parsed and DOM created after that next step process
//load ==> wait until the page load events occurs (all relvant resources to finish to loaded)

//waitFotTimeOut()