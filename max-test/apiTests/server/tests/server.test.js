const request = require("supertest"); // supertest for making HTTP requests
const server = require("../server");

// Initial bucket list array for resetting state
const initialBucketListArray = [
  { id: 1, description: "Backpack New Zealand", isComplete: false },
  { id: 2, description: "Train ride", isComplete: false },
  { id: 3, description: "Visit Canada", isComplete: false },
];

// Closes server instance after all tests complete
afterAll((done) => {
  server.close(done);
});

// Reset the initial state before each test
beforeEach(() => {
  // Directly modifying the server's bucketListArray
  const app = require("../server");
  app.bucketListArray = [...initialBucketListArray];
});

test("should return all bucketlist items", async () => {
  const response = await request(server).get("/bucket");
  expect(response.status).toBe(200);
  expect(Array.isArray(response.body)).toBe(true);
  expect(response.body).toHaveLength(3); // Checks we have initial 3 items
  expect(response.headers["content-type"]).toMatch(/application\/json/);
});

describe("POST /bucket", () => {
  // Happy case
  test("Should create a new bucketlist item", async () => {
    const newItemDescription = "Test item";
    const response = await request(server)
      .post("/bucket")
      .send({ description: newItemDescription });
    expect(response.status).toBe(201);
    expect(response.body.description).toBe(newItemDescription);
    expect(response.body.isComplete).toBe(false);
  });

  // Sad case
  test("Should return an error if no description is provided", async () => {
    const response = await request(server).post("/bucket").send({});
    expect(response.status).toBe(400);
  });
});

// TEST: PUT -- BUCKETLIST
describe("PUT /bucket/:id", () => {
  // Happy Case
  test("should update a bucketlist item", async () => {
    const itemId = "1";
    const response = await request(server).put(`/bucket/${itemId}`);
    expect(response.status).toBe(200);
    expect(response.body.isComplete).toBeDefined();
    expect(response.body.isComplete).toBe(true);
  });
});

// TEST: DELETE -- BUCKETLIST
describe("DELETE /bucket/:id", () => {
  // Happy Case
  test("should delete a bucketlist item", async () => {
    const itemId = "1";
    const response = await request(server).delete(`/bucket/${itemId}`);
    expect(response.status).toBe(200);
    expect(response.body.message).toBe("item deleted");
    expect(response.body.deletedItem[0].id).toBe(parseInt(itemId, 10));
  });

  // Sad Case
  test("Should return error if item id does not exist", async () => {
    const itemId = "999";
    const response = await request(server).delete(`/bucket/${itemId}`);
    expect(response.status).toBe(404);
    expect(response.body.error).toBeDefined();
    expect(response.body.error).toBe(
      "Failure to Delete Item, ID was not Found"
    );
  });
});
