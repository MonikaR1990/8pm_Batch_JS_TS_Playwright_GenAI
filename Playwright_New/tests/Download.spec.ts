import { test } from '@playwright/test'

test('Download', async({page})=>{
    await page.goto("https://letcode.in/file")

    //Start listen/wait for the download event
    const downloadPromise = page.waitForEvent('download')

    //Click the download button
    await page.getByText('Download Excel').click()

    //Capture the download result
    const downloadFile = await downloadPromise

    //Save the downloaded file
    await downloadFile.saveAs(`downloadedFiles/${downloadFile.suggestedFilename()}`)

    console.log(downloadFile.url())

    const path = await downloadFile.path()
    console.log(path)
})