[Back to Goals](./00_goals.md)

## Express.js - Routing and Middleware

### 1. Basic Routing:

Express allows you to define routes for different HTTP methods and URL patterns.

```javascript
// Example: localhost:3000/
app.get('/', (req, res) => {
  // Handle GET request to the root path
  res.send('Hello, Express!');
});

// Example: localhost:3000/submit
app.post('/submit', (req, res) => {
  // Handle POST request to the '/submit' path
  res.send('Form submitted!');
});
``` 

### 2. Route Parameters:

You can capture values from the URL using parameters.

```javascript
// Example: localhost:3000/user/gandalf
app.get('/users/:id', (req, res) => {
  // Access the user ID from the URL parameters
  const userId = req.params.id;
  res.send(`User ID: ${userId}`);
  //User ID: gandalf
});
``` 

In this example, the route parameter is specified as `:userId` in the route pattern (`/users/:userId`). 

When a request is made to a URL matching this pattern, Express captures the value of the `userId` parameter and makes it available in the `req.params` object. You can then access it using the parameter name, like `req.params.userId`.

For instance, if a user visits the URL "/users/123", the `req.params.userId` will be a string value of "123", and the response will be "User ID: 123".

You can also define multiple route parameters in a single route pattern:

```javascript 
app.get('/users/:userId/books/:bookId', (req, res) => {
  const userId = req.params.userId;
  const bookId = req.params.bookId;
  res.send(`User ID: ${userId}, Book ID: ${bookId}`);
});
``` 

In this case, a URL like "/users/123/books/456" would result in `req.params.userId` being a string value of "123" and `req.params.bookId` being a string value of "456".

Route parameters are a powerful feature in Express, allowing you to create dynamic and flexible routes in your web applications. They are often used to handle variable data, such as user IDs, product IDs, or any other dynamic values in your URLs.

### 3. Query Parameters:

Query parameters are a way to send data to the server as part of a URL. 

They are usually used in HTTP GET requests and are appended to the end of a URL after a question mark **(?)**.

Here's an example URL with query parameters:

`http://example.com/api/users?name=John&age=25` 

In this URL, `name` and `age` are query parameters. Express provides a way to send these parameters on the server side.

Here's a simple example of how you can handle query parameters in an Express route:

```javascript
// Define a route that handles GET requests to /api/users
app.get('/api/users', (req, res) => {
  // Access query parameters using req.query
  const name = req.query.name;
  const age = req.query.age;

  // Do something with the parameters (e.g., send a response)
  res.send(`User: ${name}, Age: ${age}`);
});

``` 

In this example, when you make a GET request to `http://localhost:3000/api/users?name=John&age=25`, Express will extract the `name` and `age` parameters from the query string, and you can use them in your route handler.

Remember that query parameters are always strings by default, so you might need to parse them if you expect a different data type

Another Example: 
```javascript
//Example: localhost:3000/search?author=rlstine
app.get('/search', (req, res) => { 
// Access the 'q' query parameter  
const query = req.query.author; 
res.send(`Search query: ${query}`); });
``` 

#### Difference between `req.query` and `req.params`

In Express.js, `req.params` is like a pattern matcher, capturing values from the route itself. For instance, with a route like `/fruits/:fruit`, whatever comes after `/fruits/` gets matched to `req.params.fruit`.

On the other hand, `req.query` deals with key-value pairs in the URL. Think of it as always having parameters like `/fruit?type=kiwi`, where `req.query.type` gives you the string value of "kiwi".  It's useful for handling optional parameters or data sent through the URL query string.

### 4. Middleware:

Middleware refers to functions that have access to the request object (`req`), the response object (`res`), and the (`next`) function in the application's request-response cycle, before the response is sent to the client. After a response is sent, there is no way to, and no need to, modify either object.

Middleware functions play a crucial role in handling HTTP requests in Express.js. 

They are executed sequentially in the order they are added to the application, and each middleware function has the ability to modify the request and response objects or even terminate the request-response cycle.

Middleware functions can be used for various purposes, such as:

1.  **Logging:** Logging information about incoming requests or other relevant details.
    
2.  **Authentication:** Checking if a user is authenticated before allowing access to certain routes.
    
3.  **Parsing Request Data:** Parsing and modifying the data in the request object, such as parsing JSON or URL-encoded data.
    
4.  **Error Handling:** Handling errors that occur during the request-response cycle.

Express provides built-in middleware functions, and you can also create custom middleware functions to meet the specific needs of your application. 

**Middleware functions can be added globally to the application using `app.use()` or locally to specific routes.** 

They are powerful tools for extending and customizing the behavior of your Express.js application.

```javascript
const express = require('express');
const app = express();

// Global Middleware
app.use((req, res, next) => {
  console.log('Global Middleware');
  next();
});

// Route-specific Middleware
const routeMiddleware = (req, res, next) => {
  console.log('Middleware for the /example route');
  next();
};

// Route handler with middleware
app.get('/example', routeMiddleware, (req, res) => {
  res.send('Hello from the /example route!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
```

In this example:

1.  The `app.use()` function is used to define global middleware that will be executed for every incoming request.
    
2.  The `routeMiddleware` function is a middleware specific to the `/example` route.
    
3.  The `app.get('/example', routeMiddleware, ...)` syntax is used to attach the `routeMiddleware` specifically to the `/example` route. The middleware will only be executed for requests that match this route.
    

When a request is made to the `/example` route, both the global middleware and the route-specific middleware will be executed before reaching the route handler. You can have multiple middleware functions in the chain, and they will be executed in the order they are specified.

This approach allows you to modularize your middleware and apply them selectively to different routes in your Express.js application.

##### Example of Logging Middleware: 

```javascript
const express = require('express');
const app = express();

// Logging Middleware
const loggingMiddleware = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
};

// Use the logging middleware globally
app.use(loggingMiddleware);

// Route handler
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

```

### 5. **Error Handling Middleware:**

Error handling middleware is used to handle errors that occur during the processing of a request. 

It allows you to centralize error handling logic, making your code cleaner and more maintainable. 

Error handling middleware functions typically have four parameters: `err`, `req`, `res`, and `next`.


Here's an example of a basic error handling middleware:

```javascript
const express = require('express');
const app = express();

// Route handler that intentionally throws an error
app.get('/example', (req, res, next) => {
 // Some code that may throw an error  throw  new
  try { 
   Error('This is a simulated error'); } 
   catch (err) { 
   // Call next with the error to pass it to the error handling middleware  
   next(err); 
   }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
```

In this example:

1.  The `/example` route handler intentionally throws an error using `throw new Error('This is a simulated error')`. The 500 status code tells the client that the error occurred on the server.
    
2.  The error handling middleware is registered using `app.use()` after the route handlers. This middleware will be executed when an error occurs in any of the previous middleware or route handlers.
    
3.  The error handling middleware takes four parameters: 
	- `err` (the error object)
	- `req` (the request object)
	- `res` (the response object)
	- `next` (the next middleware function). 

	The error object (`err`) contains information about the error, such as the error message and stack trace.
    
4.  The error handling middleware logs the error stack trace to the console and sends a generic error response with a status code of 500.

By using error handling middleware, you can centralize error handling logic, making it easier to manage and ensuring that all errors are handled consistently. 

You can customize the error response based on the type of error or include additional information in the response.

It's important to place error handling middleware after all your route handlers and other middleware. This ensures that it captures errors from the entire request-response cycle. Also, remember to call `next(err)` in your route handlers or middleware to pass the error to the error handling middleware.

### 6. **Built-in Middleware:**

Built-in middleware are functions that come pre-packaged with the framework and provide common functionality that is often needed in web applications. 

Express includes a set of built-in middleware that you can use to handle various tasks such as parsing request bodies and serving static files. These middleware functions are part of the core Express.js package and can be easily integrated into your application.

Here are some examples of built-in middleware in Express:

#### 1.  **`express.json()` and `express.urlencoded()`:** 

These middleware functions are used to parse incoming request bodies. `express.json()` is for parsing JSON-encoded bodies, while `express.urlencoded()` is for parsing URL-encoded bodies.
    
  ```javascript
  const express = require('express');
  const app = express();
  // Parse JSON bodies
  app.use(express.json()); 
  // Parse URL-encoded bodies 
  app.use(express.urlencoded({ extended: true })); 
  ```

#### 2.  **`express.static()`:** 

This middleware is used to serve static files, such as images, stylesheets, and scripts.
    
  ```javascript
  const express = require('express');
  const app = express();
  
  app.use(express.static('public')); // Serve files from the 'public' directory
  ``` 
In this code:

-   `express.static('public')`: This middleware function takes a string argument representing the directory from which to serve static files. In this case, it's `'public'`. This means that any file inside the directory named `public` can be accessed directly from the browser. These static files do not follow the routes and do not require any authentication. Hence files like Javacript, CSS and images are usually stored in the public folder.

-   `app.use(...)`: This registers middleware in Express. It specifies that the `express.static()` middleware should be used for every incoming request.

With this configuration, if you have a file named `styles.css` inside the `public` directory, it can be accessed from the browser using the URL `http://yourdomain.com/styles.css`. The `express.static()` middleware automatically maps the URL path to the corresponding file in the specified directory.
    
#### 3. `express.Router()`:

While not a middleware function itself, `express.Router()` is often used to create modular route handlers.

It allows you to group route handlers and middleware in a separate module and then use them as a part of your main Express application. 

This makes it easier to organize and structure your code, especially as your application grows in complexity.

For example,

**Route.js**
```javascript
// routes.js (a separate module)

const express = require('express');
const router = express.Router();

// Define a middleware for this router
router.use((req, res, next) => {
  console.log('Middleware for the router');
  next();
});

// Define routes for this router
router.get('/', (req, res) => {
  res.send('Hello from the router!');
});

router.get('/about', (req, res) => {
  res.send('About us');
});

module.exports = router;
```
In the main application file **Index.js:**

```javascript
const express = require('express');
const app = express();
const router = require('./router');

// Mount the router at the '/example' path
app.use('/example', router);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
```

In this example:

1.  In `routes.js`, a separate module, we create an instance of `express.Router` using `const router = express.Router();`.

2.  We define a middleware using `router.use()` that will be applied to all routes within this router.

3.  We define routes using methods like `router.get()` and `router.post()`.

4.  The `module.exports = router;` line exports the router instance, making it available to other parts of your application.

5.  In the main application file, we import the router module using `const router = require('./router');` and then mount it at a specific path using `app.use('/example', router);`. 

	This means that all routes defined in the `router` module will be accessible under the `/example` path.

	So, in your browser, if you navigate to `http://localhost:3000/example/about`, it will trigger the route handler defined in the `router` module for the `/about` route.

Using `express.Router` can help keep your code organized, modular, and maintainable, especially when dealing with a large number of routes and middleware in your Express application.
    
---
---