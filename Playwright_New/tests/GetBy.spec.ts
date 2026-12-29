import { test } from '@playwright/test'

test('Get By', async({page})=>{
    await page.goto("https://www.amazon.in/")

    // //get the visible text 
    // await page.getByText('AmazonBasics').click()
    // await page.getByText('Grocery & Gourmet Foods').click()

    //placeholder
    await page.getByPlaceholder('Search Amazon.in').fill('')
    await page.getByPlaceholder('Search for Products, Brands and More').fill('')

    //title 
    await page.getByTitle('Search for Products, Brands and More').click()
    await page.getByTitle('Search for Products, Brands and More').fill('')

    await page.getByRole('searchbox', {name: 'Search Amazon.in'}).fill('')
    await page.getByRole('button', {name: 'Go'}).click()
    await page.getByRole('link', {name: 'AmazonBasics'}).click()
    await page.getByRole('combobox', {name: 'searchDropdownDescription'}).selectOption('1')
    await page.getByRole('img', {name: 'AmazonBasics Zero Gravity Reclining Lounge Portable Chair (Beige, Fabric & Steel)'}).click()

    //label tag (visible text) --> input fill
    await page.getByLabel('Search Amazon.in').fill('Laptop')
    await page.getByLabel('Name:').fill('Bala')

    //alt (image)
    await page.getByAltText('V-Tech Solutions').click()
    await page.getByAltText('FACES CANADA Mocha Glam Kit |Strobe Cream').click()


    //data-testid
    await page.getByTestId('ptn-login-email-input').fill('')



    await page.waitForTimeout(3000)
})

//getByRole ==> name ==> property ==> visible text, aria-label, value, aria-describedBy, img(alt)