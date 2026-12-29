//Wait

//30 secs (30000 ms)

import { test, expect } from '@playwright/test'

test('Wait Concept', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/loginabababbababba") //30sec
    await page.locator('#Emaildsdsdsd').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()

})

//timeout exceed issue:

// wrong locator
// element load and visible take more tahn 30 seconds (application slow)
// element present in iframe
// Page not load fully
// element disable mode
//element exist in DOM and present in UI
//Dynamic Elements


//waitForSelector()
//waitForTimeOut()
//waitForURL()
//waitForLoadState()

//waitForEvent





//waitForSelector()

//Waits for  a locator/element to reach a specific state

//1. visible - element exists in the DOM and visible to the user on the page
//2. attached - element exists in the DOM (but the element may or may not exists in DOM)  

test('waitForSelector', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")

    await page.waitForTimeout(5000) //Execution stop
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()

    await page.waitForSelector('.account')
    //await page.waitForSelector('.account', {state: 'visible'})
    let userProfile = await page.locator('.account').first().isVisible()
    console.log(userProfile)

    expect(userProfile).toBeTruthy()
})

test('waitForURL', async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder('Username').fill('standard_user')
    await page.getByPlaceholder('Password').fill('secret_sauce')
    await page.locator('#login-button').click()

    //wait untill expected url reaches --> element find --> click
    await page.waitForURL('https://www.saucedemo.com/inventory.html')

    await page.locator('.inventory_item_name').first().click()

})

test('waitForLoadState', async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder('Username').fill('standard_user')
    await page.getByPlaceholder('Password').fill('secret_sauce')
    await page.locator('#login-button').click()

    //It is used to wait until a particular page loading state is reached before continue other next steps
    
    //3 load states
    //1. domcontentload ==> wait until the HTML is parsed and DOM  created after that do the next step
    //2. load ==> wait untill the page's load events occurs (all resources loaded)
    //3. neworkIdle 
    
    await page.waitForLoadState('domcontentloaded')
    await page.waitForLoadState('load')
    await page.waitForLoadState('networkidle') //500 ms 
    await page.locator('.inventory_item_name').first().click()




})

/*
    Browser Request Page (Amazon.com)
        |
    HTML Recived
        |
    HTML is Parsed
        |
    DOM created
        |
    Other Resources may still be loading




    //Resources
    ===========
    HTML
    CSS
    Script
    Images
    Fonts
    Videos
    Audios


    page starts
        |
    HTML Request
    CSS Request
    JS Request
    PRoduct API
    Image Request
    Video Request
        |
    Network become Idele
        |
        500 ms secs wait (networkIdle)

*/


