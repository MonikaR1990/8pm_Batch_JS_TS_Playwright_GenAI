import { test, expect } from '@playwright/test'
import { text } from 'node:stream/consumers'

//Assertion = Verification

//1. toBeVisible()

test('toBeVisible', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login") //30sec
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()

    let userProfile = page.locator('.account').first()   
    let logoutBtn = page.locator('.ico-logout')

    //Verification (Testing)
    await expect(userProfile).toBeVisible()
    await expect(logoutBtn).toBeVisible()
})

//2. toHaveText ==> (Check the exact visible text)
test('toHaveText', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()

    let userProfile = page.locator('.account').first()

    //Verification
    await expect(userProfile).toHaveText('sonya.a@gmail.com')
    await expect(page.getByText('Log out')).toHaveText('Log out')

})

//3. toContainText() ==> (Check the partial visible text)
test('toContainText', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()

    let userProfile = page.locator('.account').first()

    //Verification
    await expect(page.locator('.account').first()).toContainText('sonya')

})

test('toHaveURL', async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder('Username').fill('standard_user')
    await page.getByPlaceholder('Password').fill('secret_sauce')
    await page.locator('#login-button').click()

   //execution 3 secs stop
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    await expect(page).toHaveURL(/inventory.html/)  //Verfication

    await page.locator('#add-to-cart-sauce-labs-backpack').click()
    await page.waitForTimeout(3000) 
})

test('toHaveTitle', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByText('Log in').click()

    await expect(page).toHaveTitle('Demo Web Shop. Login')
})

test('toHaveTitle_amazon', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('input#twotabsearchtextbox').fill("Laptop")
    await page.locator('input#twotabsearchtextbox').press('Enter')

    await expect(page).toHaveTitle('Amazon.in : Laptop')
    await expect(page).toHaveURL(/Laptop/) //'URL Regex Pattern'
})

test('toBeEnabled', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('input#twotabsearchtextbox').fill("Laptop")

    const searchBtn = page.locator('#nav-search-submit-button')

    await expect(searchBtn).toBeEnabled() //test pass

    await searchBtn.click()

    console.log("Search button is enabled and clicked successfully")
})

test('toBeDisabled', async({page})=>{

})

test('toHaveValue', async({page})=>{
    await page.goto("https://www.amazon.in/")
    let search = page.locator('input#twotabsearchtextbox')

    await search.fill('Laptop')

    await expect(search).toHaveValue('Laptop')
    await expect(search).toHaveValue(/[0-9]/)
})

test('toBeChecked', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    let checkBox = page.locator('#sunday')

    await checkBox.check()
    await expect(checkBox).toBeChecked()

})

test('toHaveCount', async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder('Username').fill('standard_user')
    await page.getByPlaceholder('Password').fill('secret_sauce')
    await page.locator('#login-button').click()

    const products = page.locator('.inventory_item_name')
    await expect(products).toHaveCount(6)
})

test('toHaveCount_1', async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/register')
    
    let textBox = page.locator('.text-box.single-line')

    await expect(textBox).toHaveCount(5)

})



//Generic Assertion (toBe, toContain, toEqual, toBeTruthy, toBeFalsy)


test('toBe', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()

    let userProfile = await page.locator('.account').first().textContent()
    console.log(userProfile) 

    expect(userProfile).toBe('sonya.a@gmail.com') 

    let mark = 97
    expect(mark).toBe(100)
})

test('toContain', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()

    let userProfile = await page.locator('.account').first().textContent()
    console.log(userProfile)  //sonya.a@gmail.com

    expect(userProfile).toContain('sonya')
})

//Array, object, type
test('toEqual', async({page})=>{
    const fruits = ["Apple", "Orange", "Mango", "Guva"]

    const expectedFruits = ["Apple", "Orange", "Mango", "Guva"]

    expect(fruits).toEqual(expectedFruits)
})

test('toMatch', async({page})=>{
   const phone = 7678845545

   expect(phone.toString()).toMatch(/^\d{10}$/)
})


test('toBeTruhy', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()

    await page.waitForSelector('.account')
    let userProfile = await page.locator('.account').first().isVisible()
    console.log(userProfile)

    expect(userProfile).toBeTruthy()
})

test('toBeFalsy', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()

    await page.waitForURL('https://demowebshop.tricentis.com/')

    let userProfile = await page.locator('.account').first().isVisible()
    console.log(userProfile)  //sonya.a@gmail.com

    expect(userProfile).toBeFalsy()
})
