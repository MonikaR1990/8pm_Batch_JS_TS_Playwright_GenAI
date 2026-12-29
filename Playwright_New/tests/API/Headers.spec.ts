
import { test, expect } from '@playwright/test';


test('API Headers', async({request})=>{
    const response = await request.get('https://jsonplaceholder.typicode.com/users', {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }
    })

    console.log(response.status())
    const responseBody = await response.json()
    console.log(responseBody)

    const responseHeaders = response.headers()
    console.log(responseHeaders)

    expect(responseHeaders['content-type']).toContain('application/json');
    expect(response.status()).toBe(200)
    console.log(responseHeaders.date)

})

//HTTP Headers are key-value pairs that provide additional information about an API request or response, such as data format, authentication, and client details.


//- Request headers: Information we send to the server.
//- Response headers: Information the server sends back to us.

/*

Header	        Additional information	Real-time example
Accept	        Expected response format	I need JSON response
Content-Type	Request body format	My data is in JSON format
Authorization	Authentication details	Here is my access token
User-Agent	    Client application details	Request sent from Playwright
Cookie	        Session information	This is my logged-in session
custom headers

*/