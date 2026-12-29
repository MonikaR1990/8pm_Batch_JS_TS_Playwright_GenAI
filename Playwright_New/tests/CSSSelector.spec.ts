import { test } from '@playwright/test'

test('CSS Selector', async({page})=>{
    await page.goto("https://www.amazon.in/")

    //# id
    await page.locator('input#twotabsearchtextbox').fill('Laptop')
    await page.locator('input#nav-search-submit-button').click()

    await page.locator('input#twotabsearchtextbox').fill("Mobile")

    //. class
    await page.locator('.nav-input.nav-progressive-attribute').fill("IPhone")
    await page.locator('.nav-input.nav-progressive-attribute').click()

    //Multiple Attributes
    await page.locator('input.nav-input.nav-progressive-attribute#nav-search-submit-button').fill("Laptop")

    //Other Attributes
    await page.locator('input[aria-label="Search Amazon.in"]').fill("Iphone")
    await page.locator('input[value="Go"]').click()

    //tag name

    await page.goto("https://the-internet.herokuapp.com/login")

    //await page.locator('#username').fill("Mani")
    await page.locator('input').first().fill("Ramu")
    await page.locator('input').last().fill("Raj")


    await page.locator('input').nth(1).fill("Bala")
    await page.locator('input').nth(0).fill("G")
    await page.locator('input').nth(2).fill("hello")
    await page.locator('button').click()

    //contains (*)
    await page.locator('[id*="username"]').fill("Bala")
    await page.locator('[href="/b/?node=6637738031&ref_=nav_cs_amazonbasics"]').click()
    await page.locator('[href*="amazonbasics"]').click()

    //starts-with (^)
    await page.locator('[id^="username"]').fill("Bala")

    //ends-with ($)
    await page.locator('[id$="username"]').fill('Ram')
    await page.locator('[href="/b/?node=6637738031&ref_=nav_cs_amazonbasics"]').click()
    await page.locator('[href$="amazonbasics"]').click()
    
    //Desecntant Selector ( space )
    await page.locator('#nav-search-bar-form input').fill('')
    await page.locator('.nav-fill input').fill('')

    //Direct Child (>)
    await page.locator('#nav-search-bar-form>div').fill('')

    //Adjecent Siblings (+)
    await page.locator('label+input').fill('')
    await page.locator('[value="usa"]+option').click()

    //General Siblings (~)
    await page.locator('[value="usa"]~option').click()

    //Visible Text
    await page.locator('text=Forgot Password').click()
    await page.locator('a:has-text("Forgot Password")').click()
    

})

//CSS Selector

//1. # --> ID
//2. . --> Class
//3. attributr based --> [attributename = "attribute value"] 
//4. Multiple Attributes --> [attributename = "attribute value"][attributename = "attribute value"]#id
//5. tagName+Attribute --> input#name    , input[value="Go"]      
//6. tagName only

//For Dynamic attribute values and large attribute values
//7. contains (*)
//8. starts-with (^)
//9. ends-with ($)

//10. Desecntant Selector (Grand Parent, Parent, Child) for all things use --> space 
//11. Direct child ==> ">"
//12. Adjecent Siblings ==> "+" (next sibling)
//13. General Siblings ==> "~" (all siblings)


//https://testautomationpractice.blogspot.com/
//14. nth-child(position)  ==> #country>option:nth-child(5)
//15. first-child ==> #country>option:first-child
//16. last-child ==> #country>option:last-child