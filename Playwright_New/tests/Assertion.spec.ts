import { test, expect } from '@playwright/test'

//Assertion = Verification

//Hard A

//1. toBeVisible()

test('toBeVisible', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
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

})

//3. toContainText() ==> (Check the partial visible text)
test('toContainText', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()

    let userProfile = page.locator('.account').first()

    await expect(userProfile).toContainText('sonya')
})
//4. toHaveURL()
test('toHaveURL', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator('.ico-login').click()

    await expect(page).toHaveURL('https://demowebshop.tricentis.com/login') //Exact
    await expect(page).toHaveURL(/login/) //Partial URL verification
})

//5. toHaveTitle()
test('toHaveTitle', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator('.ico-login').click()

    await expect(page).toHaveTitle('Demo Web Shop. Login')

})

test('toHaveTitle_Amazon', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('input#twotabsearchtextbox').fill('Laptop')
    await page.locator('input#twotabsearchtextbox').press('Enter')

    await expect(page).toHaveTitle(/Laptop/)
})

//6. toBeEnabled()
test('toBeEnabled', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('input#twotabsearchtextbox').fill('Laptop')
    
    await expect(page.locator('#nav-search-submit-button')).toBeEnabled()

    await page.locator('#nav-search-submit-button').click()

})

/*

toBeVisible()
The Search Button Visible on the Screen 

toBeEnabled()
The Search Button is displayed and interact with user
*/

//7. toBeDisabled()

test('toBeDis', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('.ico-login').click()

    let loginBtn = page.locator('.button-1.login-button')

    //await expect(loginBtn).toBeEnabled()
    await expect(loginBtn).toBeDisabled()

})

//8. toBeChecked()
test('toBeChecked', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/register")
    let maleBtn = page.locator('#gender-male')
    await maleBtn.check()
    await expect(maleBtn).toBeChecked()  
})

//9. toHaveCount()
test('toHaveCount', async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('#user-name').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()

    let product = page.locator('.inventory_item_name ')

    await expect(product).toHaveCount(6)
})

//10. toHaveValue() ==> to check the current value  of an input element

test('toHaveValue', async({page})=>{
    await page.goto("https://www.amazon.in/")
    let searchBox = page.locator('input#twotabsearchtextbox')
    await searchBox.fill('Laptop')

    await expect(searchBox).toHaveValue('Laptop')
})

//11. toHaveAttribute
test('toHaveAttribute', async({page})=>{
    await page.goto("https://www.flipkart.com/")
    let searchBtn = page.getByRole('button', {name: 'Search for Products, Brands and More'})

    await expect(searchBtn).toHaveAttribute('title', 'Search for Products, Brands and More')
    await expect(searchBtn).toHaveAttribute('type', 'submit')
})

//Full for elements

//12. toHaveClass()
//13. toBeHidden()


//For Data test
//Generic Assertion (values number, string, boolean, etc.,)

//12. toBe() (Exact Value --> string, number, boolean)
test('toBe', async()=>{
    const total = 100;
    expect(total).toBe(100) 
})

test('toBe_UI', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()   
    
    let userProfile = await page.locator('.account').first().textContent()
    console.log(userProfile) //sonya.a@gmail.com

    expect(userProfile).toBe('sonya.a@gmail.com')
})

//13. toContain() ==> to test partial string value

test('toContain', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()  

    const userProfile = await page.locator('.account').first().textContent()

    expect(userProfile).toContain('sonya')
})

//14. toEqual() ==> array, obejct

test('toEqual', async({page})=>{
    await page.goto("https://automationtesting.co.uk/dropdown.html")

    const cars = await page.locator('#cars option').allTextContents()

    console.log(cars)

    const testCars = ['Audi','BMW','Ford','Honda','Jeep','Mercedes','Suzuki','Volkswagen']

    expect(cars).toEqual(testCars);

})

//15. toMatch() ==> Regex pattern (format check)
test('toMatch', async()=>{
    const phone = 9600393318
    expect(phone.toString()).toMatch(/^\d{10}$/)

})

//16. toBeTruthy()  expect(userProfile).toBeFalsy()
test('toBeTruthy', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()  

    const userProfile = await page.locator('.account').first().isVisible()
    console.log(userProfile) //true

    expect(userProfile).toBeTruthy()
})

//17. toBeTruthy()
test('toBeFalsy', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill("sonya.a@gmail.com")
    await page.locator('#Password').fill("sonya@123")
    await page.locator('.button-1.login-button').click()  

    const userProfile = await page.locator('.accounthjh').first().isVisible()
    console.log(userProfile) 

  
})