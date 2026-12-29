import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { ProductPage } from '../pages/ProductPage'
import { CartPage } from '../pages/CartPage'

test('Add Products to Cart Test', async({page})=>{
    const home = new HomePage(page)
    const login = new LoginPage(page)
    const product = new ProductPage(page)
    const cart = new CartPage(page)

    await home.gotoHomePage() //application open
    await home.clickSignupLoginBtn()

    //Login Page Open
    await login.loginAs("newtesting@gmail.com", "newtesting@123")
    await login.clickProductPage()

    //Product Page Open
    //Verify the product page is loaded

    expect(await product.isProductPageLoaded()).toBeTruthy() //Verification

    //Add First Product to Cart
    await product.addProductToCart(0) //Blue Top
    await product.clickContinueShopping()

    //Add Second Product to Cart
    await product.addProductToCart(4) //Winter Top
    await product.clickViewCart()

    //Verify the Cart page is loaded 
    expect(await cart.isCartPageLoaded()).toBeTruthy() //Verification

    //Validate Product Count
    expect(await cart.getProductCount()).toBe(2)  //2

    //Validate Product Name
    expect(await cart.getProductName(0)).toBe('Blue Top')
    expect(await cart.getProductName(1)).toContain('Winter')

    //Validate Product Price
    expect(await cart.getProductPrice(0)).toBe('Rs. 500')
    expect(await cart.getProductPrice(1)).toContain('600')

    //Validate Product Quantity
    expect(await cart.getProductQuantity(0)).toBe(1)
    expect(await cart.getProductQuantity(1)).toBe(1)

})
