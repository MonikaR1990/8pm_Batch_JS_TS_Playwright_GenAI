import { test } from '@playwright/test'

test('My Test', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('#twotabsearchtextbox').fill("Laptop")
})

//Locator is a method that allows you to find elements on the page using CSS selectors, XPath, or other strategies. In this case, we are using a CSS selector to locate the search textbox on the Amazon India homepage and fill it with the text "Laptop".

//1. CSS Selector - locator()
//2. XPath - locator()
//3. GetByMethods - GetByRole(), GetByText(), GetByLabelText(), GetByPlaceholderText(), GetByAltText(), GetByTitle(), GetByTestId()