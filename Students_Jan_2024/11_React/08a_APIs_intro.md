[Back to Goals](./00_goals.md)

# APIs - Intro

In the world of web development, APIs (Application Programming Interfaces) play a crucial role in enabling communication between different software applications. They allow developers to retrieve or send data from/to a server, making it possible to create dynamic and interactive web applications. We will explore the basics of working with APIs using the fetch function in a React application.

## What is an API?

An API, or Application Programming Interface, is essentially a set of rules and protocols that allow different software applications to communicate with each other. It defines the methods and data formats that applications can use to request and exchange information. APIs enable developers to access the functionality of a system, service, or platform without needing to understand its internal workings.

## Types of APIs

Let's take a look at some of the various types of APIs with examples:

**Web APIs (HTTP/RESTful APIs):**
- **Example:** Consider a weather application that needs to display the current temperature. Instead of implementing a weather data retrieval system from scratch, the application can make use of a weather API. The API could have a URL endpoint like https://api.weather.com/current?location=city_name, and the application sends an HTTP request to this endpoint. The API responds with the current temperature in the requested city.

**Library-based APIs:**
- **Example:** JavaScript libraries often provide APIs for developers to use predefined functions and methods. For instance, the React library has a set of APIs for creating and managing components, handling state, and interacting with the virtual DOM.

**Operating System APIs:**
- **Example:** An operating system provides a set of APIs that applications can use to perform tasks like file manipulation, network communication, and process control. For instance, the Windows API allows applications to create windows, handle user input, and interact with other system components.

**Database APIs:**
- **Example:** Database systems like MySQL or MongoDB expose APIs that applications use to perform database operations. These APIs allow developers to insert, update, delete, and query data in the database.

## Key Concepts of APIs

These main concepts are crucial to understanding the flow of APIs, 

**Endpoints:**
- Endpoints are specific URLs or URIs provided by an API for accessing its functionality. For example, a social media API might have endpoints like /users, /posts, or /comments.

**HTTP Methods:**
- APIs use HTTP methods (GET, POST, PUT, DELETE) to define the type of operation being requested.
        Example: A GET request to /users might retrieve a list of users, while a POST request to /users could create a new user.

**Request and Response:**
- API communication involves sending a request from the client to the server and receiving a response. The request contains information such as the HTTP method, headers, and sometimes a payload. The response contains the requested data or indicates the success or failure of the operation.

**Authentication:**
- Many APIs require authentication to ensure that only authorized users or applications can access their resources. This is often done using API keys, OAuth tokens, or other authentication mechanisms.

## Real World Analogy

Let's bring in all the above knowledge together into coherent example:

Think of an API as a waiter in a restaurant. The menu (API documentation) provides a list of dishes (endpoints) that customers (developers) can order. The waiter takes the order (HTTP request) to the kitchen (server), where the chef (server-side logic) prepares the dish. The waiter then brings the dish (HTTP response) back to the customer's table.