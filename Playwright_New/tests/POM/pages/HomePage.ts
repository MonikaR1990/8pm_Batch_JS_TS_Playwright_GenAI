import { Locator, Page } from '@playwright/test'

export class HomePage
{
    //Properties
    page: Page           //declartion only
    signupLoginBtn: Locator //declatrion only
    constructor(page: Page)
    {
        this.page = page   //initialization
        this.signupLoginBtn = page.getByRole('link', {name: 'Signup / Login'})
    }

    async gotoHomePage()
    { 
        await this.page.goto("https://automationexercise.com/")
    }

    async clickSignupLoginBtn()
    {
        await this.signupLoginBtn.click()
    }

}

//let stu1: Studets

// interface Page
// {
//     goto()
//     locator()
//     getBy()
//     click()
//     fill()
//     ....
//     url()
//     title()
// }

// interface Locator
// {
//     click()
//     fill()
//     clear()
//     hover()
//     setInpuFile()
//     check()
//     uncheck()
// }