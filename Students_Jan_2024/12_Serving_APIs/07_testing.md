[Back to Goals](./00_goals.md)

### Testing APIs

In this lesson, we will learn how to test APIs using VSC Thunderclient and Jest.

Thunderclient allows you to test APIs directly from its VSC interface. It is a powerful tool that allows you to create and send requests to an API, and view the responses. It also allows you to create collections of requests, and to run tests on these collections. This makes it easy to automate the process of API testing.

Jest is a JavaScript testing framework that allows you to test your code. It is used to test the functionality of your code, and to ensure that it works as expected. Custom business rules can be tested using Jest. 

We shall cover both the methods of testing here.

#### How to Use VSC Thunderclient

Once you have installed the app, you can use it to create and send requests to an API. You can also use it to view the responses.  You may write tests within the results panel of the Thunderclient. The following are the steps to use Thunderclient:

1. Open the Thunderclient app in VSC.
2. Click on the "New Request" button to create a new request.
3. Enter the details of the request, such as the URL, the method, the headers, and the body.
4. Click on the "Send" button to send the request to the API.
5. View the response in the app.

<img src="./assets/Run_GET.gif" alt="running thunderclient request" style="border: 1px solid black;  height=100vh">

6. Click on the "Tests" tab to define our tests on the API (see above).  Then watch the results in the "Results" dropdown in the pane below (see below).

<img src="./assets/Run_Test.gif" alt="running thunderclient request" style="border: 1px solid black; height=100vh;">

You may notice that the first test has failed. This is because the response Content-Type is not equal to `application/json`. What would you need to change to fix this? Try a few things and see if you can get the test to pass.

### Using Jest to Test APIs

Jest is a JavaScript testing framework that allows you to test your code. It is used to test the functionality of your code, and to ensure that it works as expected. Custom business rules can be tested using Jest.

To use Jest, you need to install it using npm. You can then use it to write tests for your code. The following are the steps to use Jest:

1. Install Jest using npm:

```bash
npm install --save-dev jest
```

2. Create a new file called `api.test.js` in the `tests` directory. Note: all js files in this tests directory will be run by Jest.
3. Write a test for the API in the `api.test.js` file.
4. Run the test using the following command:

```bash
jest
```

The following is an example of a test for an API using Jest:

```javascript
const axios = require('axios');

test('should return a 200 status code', async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
  expect(response.status).toBe(200);
});
```

It is customary to place the testing command in the `package.json` file.  This is done by adding the following line to the `scripts` section of the `package.json` file as follows. This allows us to run the tests using the `npm test` command, which is well known to developers.

```json
  "scripts": {
    "test": "jest",
    "start": "node ."
  }
```

After making these changes, you may run the tests using the following command:

```bash
npm test
```

Now, how about we write tests for the API we created in the previous lesson?  We want to test that the API returns a Content-Type of `application/json` and that the response takes less than 1 second.  We will use Jest to write these tests.

```javascript
const axios = require('axios');

test('Bucketlist API should return a 200, have a Content-Type header of json and take less than 1s', async () => {
  const startTime = Date.now();
  const response = await axios.get('https://jwdueahu21.execute-api.us-east-1.amazonaws.com/dev/bucket');
  const endTime = Date.now();

  // Test 1: 200 status code
  expect(response.status).toBe(200);
  // Test 2: Content-Type header of json
  expect(response.headers['content-type']).toEqual(expect.stringContaining('application/json'));
  // Test 3: Response takes less than 1s
  expect(endTime-startTime).toBeLessThan(1000);
});
```

After making this change, please run the `npm test` command to see the results of the tests.

Now how do we test our PUT, POST and DELETE requests?  We can use the `axios` library to make these requests and test the responses. 

Create a new file called `api.post.test.js` in the `tests` directory.  Then write the following tests:

```javascript
const axios = require('axios');

test('Bucketlist API should return a 201, have a Content-Type header of json and take less than 1s', async () => {
  const startTime = Date.now();
  const response = await axios.post('https://jwdueahu21.execute-api.us-east-1.amazonaws.com/dev/bucket', {
    "description": "Bucket Item 1"
  });
  const endTime = Date.now();

  // Test 1: 201 status code
  expect(response.status).toBe(201);
  // Test 2: Content-Type header of json
  expect(response.headers['content-type']).toEqual(expect.stringContaining('application/json'));
  // Test 3: Response takes less than 1s
  expect(endTime-startTime).toBeLessThan(1000);
  // Test 4: Response body contains the description
  expect(response.data.description).toBe("Bucket Item 1");
});
```

One of the tests above is failing.  Can you fix it?  Try a few things and see if you can get the test to pass.

#### Exercise

1. Write tests for the PUT and DELETE requests of the API we created in the previous lesson.
  **Note:**  Remember that your test should not rely on any data being available on the API.  Hence, ideally, your test should create the data it needs to test the PUT and DELETE requests. As such, your test may be a combination of a POST and a DELETE request. Even with a PUT request, your test needs to DELETE the data you created to test the PUT request.  This is to ensure that your tests are independent of each other.


2. Run the tests using the `npm test` command.
3. Fix any failing tests.
4. Push the changes to your GitHub repository.

### Test Driven Development (TDD)

Test Driven Development (TDD) is a software development process that relies on the repetition of a very short development cycle: first the developer writes an (initially failing) automated test case that defines a new function, then produces the minimum amount of code to pass that test, and finally refactors the new code to acceptable standards.  This process is repeated for each new feature or improvement.

### Behaviour Driven Development (BDD)

Behaviour Driven Development (BDD) is a software development process that emerged from TDD.  It is a process that encourages collaboration among developers, QA and non-technical or business participants in a software project.  It encourages the use of a common language to describe the expected behaviour of the software.  This language is called Gherkin and is used to write tests in a human-readable format.

### Conclusion

In this lesson, we learned how to test APIs using VSC Thunderclient and Jest. We also learned about Test Driven Development (TDD) and Behaviour Driven Development (BDD). We wrote tests for the API we created in the previous lesson, and we learned how to run these tests using Jest. We also learned how to fix failing tests.


---
---