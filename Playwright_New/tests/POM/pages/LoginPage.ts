import { Page, Locator } from '@playwright/test'

export class LoginPage
{
    //Properties
    page: Page
    emailAddress: Locator
    password: Locator
    loginBtn: Locator
    userProfile: Locator
    errorMsg: Locator
    productPageLink: Locator
    constructor(page: Page)
    { 
        this.page = page
        this.emailAddress = page.locator('[data-qa="login-email"]')
        this.password = page.locator('[data-qa="login-password"]')
        this.loginBtn = page.locator('[data-qa="login-button"]')
        this.userProfile = page.getByText('Logged')
        this.errorMsg = page.getByText('incorrect!')

        this.productPageLink = page.getByRole('link', {name: 'Products'})
    }

    async loginAs(username: string, password: string)
    {
        await this.emailAddress.fill(username)
        await this.password.fill(password)
        await this.loginBtn.click()
    }

    async clickProductPage(): Promise<void>
    {
        await this.productPageLink.click()
    }


    // async enterUserName(username: string)
    // {
    //     await this.emailAddress.fill(username)
    // }

    // async enterPassword(password: string)
    // {
    //     await this.emailAddress.fill(password)
    // }

    // async clickLoginBtn()
    // {
    //     await this.loginBtn.click()
    // }
}