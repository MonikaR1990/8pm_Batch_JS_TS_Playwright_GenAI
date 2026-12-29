import { test } from '@playwright/test'


test('Xpath', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('//input[@id="twotabsearchtextbox"]').fill("Laptop")
    await page.locator('//input[@name="field-keywords"]').fill("Laptop")
    await page.locator('//input[@name="field-keywords"][@aria-label="Search Amazon.in"]').fill('Laptop')
    await page.locator('//input[@id="twotabsearchtextbox" and @aria-label="Search Amazon.in" ]').fill('Laptop')
    await page.locator('//input[@id="twotabsearchtextbox" or @aria-label="Search Amazon" ]').fill("Laptop")
    await page.locator('//input[contains(@id,"search-submit")]').fill("Laptop")
    await page.locator('//select[starts-with(@class, "nav-search-dropdown")]').fill('Laptop')
    await page.locator('//button').click()
    await page.locator('//a[text()="AmazonBasics"]').click()
    await page.locator('//a[text()="Sell under Amazon Accelerator"]').click()
    await page.locator("//a[contains(text(),'Accelerator')]").click()
    await page.locator("//a[starts-with(text(),'Sell under')]").click()
    await page.locator("//option[text()='Baby']/parent::select").fill("Laptop")
    await page.locator("//select[@name='url']/child::option[4]").fill("Laptop")
})

//Xpath

//1. Attribute based ==> //tagname[@attribute="attribute value"]
//2. Multiple Attribute ==> //input[@name="field-keywords"][@aria-label="Search Amazon.in"]
//3. and, or operators/conditions ==> //input[@id="twotabsearchtextbox" and @aria-label="Search Amazon.in" ]
//4. contains (attribute) ==> //input[contains(@id,'search-submit')]
//5. starts-with (attribute) ==> //select[starts-with(@class, "nav-search-dropdown")]
//6. no ends-with in Xpath
//7. tagname alone  ==> //button ,   //a, //p
//8. Exact Visible Text ==> //a[text()="AmazonBasics"]
//9. contains Visible Text ==> //a[contains(text(),'Accelerator')]
//10. Starts-with ==> //a[starts-with(text(),'Sell under')]

//11. Find the parenet element using the child element
        //option[text()='Baby']/parent::select

//12. Find the child element using the parent element
        //select[@name='url']/child::option[4]

//13. Find the ancestor element using the descendant element
        //option[text()="Baby"]/ancestor::form

//14. Find the descendant element using the ancestor element
        //form[@id="nav-search-bar-form"]/descendant::option[2]

//15. Find the following element using the current element
        //option[text()="Baby"]/following::option[2]

//16. Find the Following-sibling element using the current element
        //option[text()="Baby"]/following-sibling::option[2]  

//17. Find the preceding element using the current element
        //option[text()="Baby"]/preceding::option[2]

//18. Find the preceding-sibling element using the current element
        //option[text()="Baby"]/preceding-sibling::option[2]