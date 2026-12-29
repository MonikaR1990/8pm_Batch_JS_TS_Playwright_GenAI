import { Page, Locator } from '@playwright/test'

export class CartPage
{
    readonly page: Page
    readonly cartPageHeader: Locator
    readonly cartProduct: Locator
    readonly productName: Locator
    readonly productPrice: Locator
    readonly productQuantity: Locator
    readonly productTotalPrice: Locator
    constructor(page: Page)
    {
        this.page = page
        this.cartPageHeader = page.getByText('Shopping Cart')
        this.cartProduct = page.locator('.cart_product')
        this.productName = page.locator('.cart_description h4 a')
        this.productPrice = page.locator('.cart_price p')
        this.productQuantity = page.locator('.cart_quantity button')
        this.productTotalPrice = page.locator('.cart_total_price')
    }

    //Methods
    async isCartPageLoaded(): Promise<boolean>
    {
        await this.page.waitForLoadState('load')
        return await this.cartPageHeader.isVisible()
    }
    async getProductCount(): Promise<number>  //return total elements (product count in cart page)
    {
        return await this.cartProduct.count()
    }
    async getProductName(index: number): Promise<string | null>
    {
        return await this.productName.nth(index).textContent()
    }
    async getAllProductName()
    {
        let productNames = await this.productName.allInnerTexts()
        console.log(productNames)

        for(let pName of productNames)
        {
            console.log(pName)
        }
    }
    async getProductPrice(index: number): Promise<string | null>
    {
        return await this.productPrice.nth(index).textContent()
    }
    async getProductQuantity(index:number): Promise<number>
    {
        const quantity = await this.productQuantity.nth(index).textContent()   //"5" string
        return Number(quantity)
    }
}