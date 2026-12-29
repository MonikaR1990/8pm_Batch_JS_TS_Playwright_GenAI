import { test } from '@playwright/test'

test('Interactions', async({page})=>{
    /*
    await page.goto("https://www.amazon.in/")
    
    //1. fill() ==> Enter the text as quick (textbox, inputbox, textarea)
    await page.locator('input#twotabsearchtextbox').fill('Laptop')
    await page.fill('input#twotabsearchtextbox', 'Laptop')

    //2. pressSequentially() ==> typing character by character (textbox, inputbox, textarea)
    await page.locator('input#twotabsearchtextbox').pressSequentially("iPhone")
    
    //3. click() (button, radio, link, image link)
    await page.locator('#nav-search-submit-button').click()
    await page.click('#nav-search-submit-button')

    //4. clear()
    await page.locator('input#twotabsearchtextbox').clear()

    

    //5. radio button (click, check)
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('#male').click()
    await page.click('#female');

    await page.locator('#male').check()
    await page.check('#female')

    //6. check box (check(), uncheck())
    await page.locator('#sunday').check()
    await page.locator('#sunday').uncheck()

    

    //7. DropDown 
    await page.locator('#country').selectOption('germany') //select by value
    
    await page.locator('#country').selectOption({label: 'Japan'}) //select by visible text

    await page.locator('#country').selectOption({index: 4}) //select by index
    

    //8. DropDown Multiple option
    await page.locator('#colors').selectOption(['green', 'yellow', 'white'])  //select by multiple values
    

    await page.locator('#colors').selectOption([{label: 'Red'}, {label: 'Green'}, {label: 'Yellow'}])
    
    await page.locator('#colors').selectOption([{index: 1}, {index: 2}, {index: 5}])
    

    //9. hover()
    await page.locator('button.dropbtn').hover()  //double click ==> dblclick()
    await page.getByText('Copy Text').dblclick()

    //10. Right Click
    await page.locator('#field2').click({button: 'right'})

    //11. dragAndDrop()
    await page.dragAndDrop('#draggable', '#droppable')
    await page.waitForTimeout(3000);

    //12. File Upload
    await page.locator('#singleFileInput').setInputFiles('F:\\TechNG\\Resumes_Prep\\Venkatesh\\Harish_Resume.docx')
    await page.locator('#multipleFilesInput').setInputFiles(['F:\\TechNG\\Resumes_Prep\\Venkatesh\\Harish_Resume.docx', 'F:\\TechNG\\Resumes_Prep\\Venkatesh\\Venkadesh_Resume.docx', 'F:\\TechNG\\Resumes_Prep\\Venkatesh\\Venkatesen_Resume.docx'])

    await page.waitForTimeout(2000);

    //13. Press()
    await page.goto("https://www.google.com/")
    await page.locator('[aria-label="Search"]').fill("Selebium")
    await page.locator('[aria-label="Search"]').press('Enter') 

    

    //Keyboard Shortcut
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('#phone').fill('Trichy')
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+X")
    await page.keyboard.press("Tab")
    await page.keyboard.press("Control+V")

    //Scroll
    await page.locator('#singleFileInput').scrollIntoViewIfNeeded()

    await page.waitForTimeout(3000)
    */
    //Mouse Scroll
    // await page.goto("https://testautomationpractice.blogspot.com/")
    // await page.mouse.wheel(0, 1000) //Scroll Down
    // await page.mouse.wheel(0, -500) //Scroll Up

    // await page.waitForTimeout(3000)

    // await page.mouse.wheel(1000, 0)  //Scroll Right
    // await page.mouse.wheel(-1000, 0) //SCroll Left

     //12. File Upload
    await page.goto("https://testautomationpractice.blogspot.com/") 
    await page.locator('#singleFileInput').setInputFiles('E:\\amazon.jpg')
    await page.locator('#multipleFilesInput').setInputFiles(['E:\\amazon.jpg', 'E:\\amazon1.jpg', 'E:\\myletcode.jpg'])
    await page.waitForTimeout(5000)

})