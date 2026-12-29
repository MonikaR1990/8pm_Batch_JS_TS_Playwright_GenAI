
import { test, expect } from '@playwright/test';

test('Generate Authentication Token', async ({ request }) => {

    const response = await request.post(
        'https://reqres.in/api/login',
        {
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': 'reqres-free-v1'
            },

            data: {
                email: 'eve.holt@reqres.in',
                password: 'cityslicka'
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    const token = responseBody.token;

    console.log('Generated Token:', token);

});
