const request = require('supertest');
const server = require('../server');

//Closes the server instance after all test are completed
afterAll((done) => {
    server.close(done)
})


describe('GET /bucket', () => {
    //Test implementation here
    test('Should return all bucketlist items', async () => {
        const response = await request(server).get('/bucket')
        expect(response.status).toBe(200) //Sends okay response back
        expect(Array.isArray(response.body)).toBe(true) //That we have our bl array
        expect(response.body).toHaveLength(3) //Checks we have the initial three items
        expect(response.headers['content-type']).toMatch(/application\/json/) //Server is sending us the content type we expect
    })
})


describe('POST /bucket',  () => {
    //Happy case
    test('Should create a new bucketlist item', async () => {
        const newItemDescription = `Test test item`

        const response = await request(server)
            .post('/bucket')
            .send({ description: newItemDescription})
        
        expect(response.status).toBe(201)
        expect(response.body.description).toBe(newItemDescription)
        expect(response.body.isComplete).toBe(false)
    })


    //Sad case
    test('Should return an error if no description is provided', async () => {
        const response = await request(server)
        .post('/bucket')

        expect(response.status).toBe(400)
        expect(response.body.error).toBeDefined()
        expect(response.body.error).toBe('Need a valid description as a string!!')
    })


})


describe('PUT /bucket/:id', () => {

    //Happy Case
    test("Should update a bucketlist item", async () => {
            const itemId = 1

        const response = await request(server)
        .put(`/bucket/${itemId}`)

        expect(response.status).toBe(200)
        expect(response.body.isComplete).toBeDefined()
        expect(response.body.isComplete).toBe(true)

    })

    //Sad Case
    test("Should return error if item id does not exist", async () => {
        const itemId = `w345wsdf9`

        const response = await request(server)
        .put(`/bucket/${itemId}`)


        expect(response.status).toBe(404)
        expect(response.body.error).toBeDefined()
        expect(response.body.error).toBe("Id does not exist for updating")


    })


})



//Delete
describe("DELETE /bucket/:id", () => {


//Happy Case
test('Should delete a bucketlist item', async () => {
    const itemId = 1;

    const response = await request(server).delete(`/bucket/${itemId}`)

    expect(response.status).toBe(200)
    expect(response.body.message).toBe("Success")
    expect(response.body.deletedItem[0].id).toBe(itemId)
})


//Sad Case
test("Should return error if item ID does not exist", async () => {
    const itemId = 999;

    const response = await request(server).delete(`/bucket/${itemId}`)
    expect(response.status).toBe(404)
    expect(response.body.error).toBeDefined()


})


})