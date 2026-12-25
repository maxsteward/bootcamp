[Back to goals](./00_goals.md)

## Errors and Exceptions in JavaScript

In JavaScript, the terms "error" and "exception" are often used interchangeably, but they have slightly different meanings:

- An "error" generally refers to a built-in Error object or a user-defined object that is thrown when a runtime error occurs. JavaScript has several built-in error constructors, such as `Error()`, `TypeError()`, `RangeError()`, `SyntaxError()`, and others. These constructors create an object that has a `name` property (which is the name of the error) and a `message` property (which is a description of the error).  
  Note: a constructor is a function that creates an object. The `new` keyword is used to call a constructor and create an object. For example, `let myError = new Error('This is an error');` creates a new Error object and assigns it to the variable `myError`.

- An "exception" is any condition that alters the normal flow of program execution. Exceptions can be thrown (either by the JavaScript engine or your code) and caught using a `try...catch` statement. When an exception is thrown, the JavaScript engine immediately stops execution of the current block of code and looks for the nearest enclosing `catch` block. If it doesn't find one, the program terminates.

In other words, an "error" is subset of "exception". For example, you can throw your own exceptions with the `throw` statement, and these exceptions do not have to be instances of the Error object (though it is often a good practice to use Error objects or objects that inherit from Error).

### throw Statement

Use the throw statement to throw an exception. A throw statement specifies the value to be thrown:

```js
throw expression;
```

You may throw any expression, not just expressions of a specific type. The following code throws several exceptions of varying types:

```js
// throw a string value
throw "Error2";
// throw number value
throw 42;
// throw boolean value
throw true;
// throw an object
throw {
  toString() {
    return "I'm an object!";
  },
};
```

A throw statement interrupts the normal flow of execution if certain condition is met.

### Error Handling in JavaScript

In JavaScript, errors and exceptions are handled using the `try...catch` statement. Handling allows us to gracefully recover from errors and continue executing the program.

The `try` block contains the code that might throw an exception. If an exception is thrown in the `try` block, the `catch` block is executed. The `catch` block takes a parameter which is the error object that provides information about the error.

Here's a basic example:

```javascript
try {
  // Code that might throw an exception
  let a = b; // b is not defined, so this will throw an error
} catch (error) {
  // Handle the error
  console.error(error); // This will log the error to the console
}
```

In this example, the `try` block contains code that throws an error (because `b` is not defined). When the error is thrown, execution moves to the `catch` block, which logs the error to the console.

There's also a `finally` block that can be added after `catch`. The `finally` block will be executed regardless of whether an exception was thrown or caught.

```js
try {
  // Code that might throw an exception
  let a = b; // b is not defined, so this will throw an error
} catch (error) {
  // Handle the error
  console.error(error); // This will log the error to the console
} finally {
  // This code will run whether an exception was thrown or not
  console.log('Cleaning up...');
}
```

In this example, 'Cleaning up...' will be logged to the console whether an error was thrown or not.


---
---