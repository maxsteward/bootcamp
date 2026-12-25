[Back to Goals](./00_goals.md)


## Error Handling in ExpressJS

### Learning Goals
- Understand the difference between synchronous and asynchronous code
- Understand how to handle errors in ExpressJS
- Understand how to handle errors in asynchronous code
- Understand how to handle errors in asynchronous code in ExpressJS

### Overview
- [Error Handling in ExpressJS](#error-handling-in-expressjs)
  - [Learning Goals](#learning-goals)
  - [Overview](#overview)
  - [Synchronous vs Asynchronous Code](#synchronous-vs-asynchronous-code)
  - [Error Handling in ExpressJS](#error-handling-in-expressjs-1)
  - [Error Handling in Asynchronous Code](#error-handling-in-asynchronous-code)
  - [Error Handling in Asynchronous Code in ExpressJS](#error-handling-in-asynchronous-code-in-expressjs)
  - [Resources](#resources)

### Error handling in JavaScript

For information related to error handling in JavaScript, please refer to the [Error Handling in JavaScript](../09_error_handling.md) lesson.

### Error Handling in ExpressJS


Error handling in Express.js is done using middleware functions. Express has a built-in error handler that takes care of any errors that might occur in the app.

Here's a basic example of how to define an error-handling middleware function:

```javascript
app.use(function (err, req, res, next) {
  console.error(err.stack);
  res.status(500).send('Something broke on server!');
});
```

In this example, the middleware function takes four arguments. The first argument is the error object, the next two are the request and response objects, and the last one is the `next` function. This is how Express identifies error-handling middleware functions.

When an error is passed to `next()`, Express will skip all remaining route and middleware functions and go straight to the error-handling middleware function. If no error-handling middleware functions are defined, Express will send the error stack trace as the response (in non-production environments).

Here's an example of how to pass an error to the error-handling middleware:

```javascript
app.get('/', function (req, res, next) {
  fs.readFile('/file-does-not-exist', function (err, data) {
    if (err) {
      next(err); // Pass the error to the error-handling middleware
    } else {
      res.send(data);
    }
  });
});
```

In this example, if an error occurs while reading the file (for example, if the file does not exist), the error is passed to `next()`, and Express will skip to the error-handling middleware function. If no error occurs, the file data is sent as the response.

---
---