import { test, expect } from '@playwright/test'

test('GET', async({request})=>{
    const response = await request.get("https://fakestoreapi.com/products")

    console.log(response)
    
    console.log(response.status())
    console.log(response.ok())
    
    const body = await response.json()
    console.log(body)  //ARRAY OF json

    console.log(response.headers())
    console.log(response.statusText())

    console.log(body[0].title)
    console.log(body[6].price)

    expect(response.status()).toBe(200)
    expect(response.ok()).toBeTruthy()
    expect(body.length).toBe(20)
    expect(body[0].title).toContain('Apple')
    
})

test('Get on Product', async({request})=>{
    const response = await request.get('https://fakestoreapi.com/products/3')

    console.log(response.status())  //200
    
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy()

    let body = await response.json()
    console.log(body)

    //expect(body.length).toBe(1)
    expect(body.id).toBe(3)
    expect(body.price).toBe(55.99)

})

test('Get Limited Product', async({request})=>{
    const response = await request.get('https://fakestoreapi.com/products?limit=5')

    console.log(response.status())
    expect(response.status()).toBe(200)
    expect(response.ok()).toBeTruthy()

    const body = await response.json()
    expect(body.length).toBe(5)
    expect(body.length).toBeDefined()
    expect(body.length).toBeGreaterThan(4)
})

test('Post Request', async({request})=>{
    const response = await request.post('https://fakestoreapi.com/products', {
        data: {
        "title": "ABC Jewelery",
        "price": 1000.67,
        "description": "Daily wear jewelery",
        "category": "Jewelry Section",
        "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
        "rating": {
        "rate": 4.4,
        "count": 160
        }
        },
    })

    console.log(response.status())  //201
    console.log(response.statusText())

    const body = await response.json()
    console.log(body)
    
    expect(response.status()).toBe(201)
    expect(response.ok()).toBeTruthy()
    expect(body.id).toBe(21)
})

test('Put Request', async({request})=>{
    const response = await request.put('https://fakestoreapi.com/products/1', { 
        data: { 
            "price": 75
        }
    })

    console.log(response.status())  //200
    console.log(response.statusText())

    const body = await response.json()
    console.log(body)
    
    expect(response.status()).toBe(200)
    expect(body.price).toBe(75);
})

test('Delete Request', async({request})=>{
    const response = await request.delete('https://fakestoreapi.com/products/2')

    expect(response.status()).toBe(200)
    expect(response.ok()).toBeTruthy()
    
    const body = await response.json()
    console.log(body)

    expect(body.length).toBeEmpty()


})