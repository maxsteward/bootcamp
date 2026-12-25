[Back to Goals](./00_goals.md)

## APIs - Promises

In JavaScript, a promise is an object that symbolizes the eventual success or failure of an asynchronous operation.

Promises offer a streamlined and organized approach to managing asynchronous code, simplifying the handling of tasks that involve potential delays, like API requests, file reading, or database queries.

When consuming APIs, promises become crucial because we can't predict how long it will take for the server to respond. 

By using promises, we ensure a structured and efficient way to handle the outcome of the asynchronous operation, whether it succeeds or encounters an error, without blocking the rest of the code execution.

### What is asynchronous code? 

Asynchronous in JavaScript means the program can do multiple tasks simultaneously without waiting for each one to finish. 

This boosts efficiency and responsiveness by avoiding unnecessary pauses.

`Synchronous` code is like a waiter waiting at a restaurant table for your order to be done cooking, doing nothing else until the food arrives. 

`Asynchronous` code is the waiter placing your order and doing other things while the kitchen prepares your meal. It doesn't block the waiter from continuing with other tasks.

A promise has three states:

- **Pending:** The initial state when the asynchronous operation is still in progress.
- **Fulfilled:** The operation completed successfully, and the promise has a resulting value.
- **Rejected:** The operation failed, and the promise has a reason for the failure.

Promises are especially powerful when dealing with asynchronous tasks like fetching data from APIs because they allow you to structure your code in a way that makes it more readable, maintainable, and avoids the **callback hell** problem associated with nested callbacks.

## Promises in Consuming APIs

When consuming APIs in JavaScript, promises are commonly used with the `fetch` function, which is used to make HTTP requests. 

The `fetch` function returns a promise, enabling you to handle the asynchronous nature of the HTTP request more efficiently.

Here's a simple example of using promises to fetch data from an API:

```javascript
const apiEndpoint = 'https://api.example.com/data';

// Fetch data from the API using the fetch function
fetch(apiEndpoint)
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not okay');
    }
    return response.json(); // Convert the response to JSON
  })
  .then(data => {
    // Process the data obtained from the API
    console.log('API Response:', data);
  })
  .catch(error => {
    // Handle errors during the fetch or JSON parsing
    console.error('Error:', error);
  });
  ``` 

In this example:

-   The `fetch` function returns a promise representing the asynchronous request.
-   The first `.then` block handles the response, checking if it's okay and converting it to JSON.
-   The second `.then` block processes the data obtained from the API.
-   The `.catch` block handles any errors that might occur during the fetch or JSON parsing.

## Promises in JavaScript with an Analogy

**Analogy: Waiting for a Package Delivery**

Imagine you've ordered a package online, and you're eagerly waiting for its delivery. The ordering process is asynchronous—you place the order, and it takes some time for the package to arrive. 


In JavaScript, promises are like tracking the delivery status of your package:

-   **Placing the Order (Creating the Promise):** You place an order online and receive a promise that your package will be delivered.
-   **Delivery in Progress (Pending State):** The package is on its way, and you're in a pending state, waiting for it to be delivered.
-   **Package Delivered (Fulfilled State):** The promise is fulfilled when the package arrives at your doorstep.
-   **Delivery Failed (Rejected State):** If there's an issue (e.g., wrong address), the promise is rejected, and you handle the issue.


```javascript
// JavaScript Promise Analogy
const orderPackage = new Promise((resolve, reject) => {
  // Simulate a delivery after some time
  setTimeout(() => {
    const deliverySuccessful = true;

    if (deliverySuccessful) {
      resolve('Package delivered! 📦');
    } else {
      reject('Delivery failed. 🚫');
    }
  }, 2000); // Simulating a 2-second delivery time
});



// Handling the Promise
orderPackage
  .then(message => {
    console.log(message); // Package delivered
  })
  .catch(error => {
    console.error(error); // Delivery failed
  });
  ``` 

In this analogy:

-   The `orderPackage` is like creating a promise for your package delivery.
-   `resolve` is equivalent to the successful delivery of the package.
-   `reject` is like encountering an issue during delivery.
-   The `.then` block handles the successful delivery (fulfillment), and the `.catch` block handles the delivery issue (rejection).