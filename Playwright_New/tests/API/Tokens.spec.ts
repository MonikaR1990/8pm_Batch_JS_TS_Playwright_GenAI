import { test, expect } from '@playwright/test';

test('Get Token', async({request})=>{
    const loginResponse = await request.post('https://jsonplaceholder.typicode.com',{
        data: {
            username: 'admin',
            password: 'admin123'
        }
    })

    const loginData = await loginResponse.json()

    const token = loginData.accessToken;

})

test('Use Token', async({request})=>{
    const response = await request.get('https://jsonplaceholder.typicode.com/posts', {
        headers: {
            Authorization: 'Bearer Token' //your token
        }
    })

    

})