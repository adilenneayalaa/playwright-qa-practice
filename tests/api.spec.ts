import {test, expect} from '@playwright/test'

test('user 3 should GET a reponse', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users/3')

    expect(response.status()).toBe(200)

    const body = await response.json()

    expect(body.name).toBe('Clementine Bauch')

})

test('user 5 should GET a response', async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users/5')
    expect(response.status()).toBe(200)

    const body = await response.json()
    expect(body.name).toBe('Chelsey Dietrich')
    expect(body.address.city).toBe('Roscoeview')
})

test('GET post 1 should return userId and title', async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    expect(response.status()).toBe(200)

    const body = await response.json()
    expect(body.userId).toBe(1)
    expect(body.title).toBeDefined()
})

test('GET users should return a list of 10 users', async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users')
    expect(response.status()).toBe(200)

    const body = await response.json()

    expect(body).toHaveLength(10)
    expect(body[0].name).toBe('Leanne Graham')
})

test('Users should GET not found response', async ({request}) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/users/999')
    expect(response.status()).toBe(404)

    const body = await response.json()

    expect(body.name).toBeUndefined()
})

test('POST should create a comment', async ({request}) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/comments', {
        data: {
            name: 'Mi comentario',
            email: 'adilenne@email.com',
            body: 'Probando POST',
            postId: 1
        }
    })
    expect(response.status()).toBe(999)

    const body = await response.json()
    expect(body.email).toBe('adilenne@email.com')
    expect(body.id).toBeDefined()
})