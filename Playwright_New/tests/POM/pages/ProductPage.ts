import { Page, Locator } from '@playwright/test'
import { AsyncLocalStorage } from 'async_hooks'

export class ProductPage
{
    //Properties
    readonly page: Page
    readonly productPageHeader: Locator  //Declartion
    readonly productBadge: Locator
    readonly addtoCartBtn: Locator
    readonly continueShopping: Locator
    readonly viewCartLink: Locator
    constructor(page: Page)
    {
        this.page = page
        this.productPageHeader = page.getByText('ALL PRODUCTS')
        this.productBadge = page.locator('.product-image-wrapper')
        this.addtoCartBtn = page.locator('.productinfo.text-center>.btn.btn-default.add-to-cart')
        this.continueShopping = page.getByText('Continue Shopping')
        this.viewCartLink = page.getByText('View Cart')
    }
    //Methods
    async isProductPageLoaded(): Promise<boolean>
    {
        await this.page.waitForLoadState('load')
        return await this.productPageHeader.isVisible()
    }
    async addProductToCart(index: number): Promise<void>
    {
        await this.productBadge.nth(index).hover()
        await this.addtoCartBtn.nth(index).click()
    }
    async clickContinueShopping()
    {
        await this.continueShopping.click()
    }
    async clickViewCart()
    {
        await this.viewCartLink.click()       
    }
}