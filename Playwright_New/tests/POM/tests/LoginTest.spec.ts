import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'

let home: HomePage             //Global Declaration only
let login: LoginPage

test.beforeEach(async({page})=>{
   home = new HomePage(page) //HomePage Object Create
   login = new LoginPage(page)  //HomePage Object Create

    await home.gotoHomePage() //home page open
    await home.clickSignupLoginBtn()  //Signup / Login will be clicked
})

test('Valid Login Test', async({page})=>{
    await login.loginAs("newtesting@gmail.com", "newtesting@123")   //Login process

    await expect(login.userProfile).toBeVisible()           //Verification

    await expect(login.userProfile).toHaveText('Logged')
})

test('Invalid Login Test', async({page})=>{
    await login.loginAs("wronguser@gmail.com", "wronguser@123")

    await expect(login.errorMsg).toBeVisible()
})

test.afterEach(async({page})=>{
    await page.screenshot({path:`POMTestResult/test_${Date.now()}.jpg`})
})
