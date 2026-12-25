[Back to goals](./00_goals.md)

# Async Nature of and Async Process Flow in JavaScript

## Objectives:

1. Understand the Synchronous and Asynchronous modes of code execution in modern JavaScript.

    1. What is synchronous execution? When is it used?
		1. What is asynchronous execution? When is it used?
		2. What is single threaded execution?
    2. What is the event queue?
    3. How to use asynchronous feature via code?
       - Callbacks
       - Promises
       - Async/Await

### Introduction:

JavaScript's asynchronous nature allows it to perform non-blocking operations in an efficient manner. This means that it can perform long-running actions without stopping the execution of further lines of code that come after the long running command.

In traditional, synchronous code, operations must complete in a sequence, one after the other. If you have an operation that takes a long time to complete (e.g. a network request), it can freeze or block the rest of the code execution until that operation completes.

In JavaScript, async programming patterns let you handle these long-running operations without blocking the main thread. This allows for a more responsive and fluid user experience, particularly in web browsers where JavaScript often runs.

### Restaurant Analogy

Asynchronous programming in Node.js is like ordering food at a restaurant. Imagine you're sitting at a table in a busy restaurant, and you want to order some food. You tell the waiter what you want, and they write it down and take the order back to the kitchen. While you are waiting for your food, the waiter does not just stand next to you. They might go check on other tables, refill drinks, or take more orders from other customers. The waiter is able to do multiple things at once, which is what makes them efficient.

In JavaScript engine (JSE), asynchronous programming works in a similar way. When you make a request to do something, like read a file asynchronously or send a request to a web server, the JSE doesn't stop and wait for the response to return before moving on to the next task. 

Instead, it goes ahead and starts working on the next task in the file. This is like the waiter taking other orders while your food is being prepared in the kitchen. As soon as the waiter gets free, they check the ready table for completed orders received from the kitchen. Once your order is ready, the waiter switches their attention back to your order and brings you the food. Similarly, once Node.js gets a request, it does the following in order:

1. Makes the request and places it on an event queue.
2. Goes and starts working on the next task in the code file.
3. Every time it completes its current set of tasks (all the synchronus tasks in the code file), it checks the queue to see if there are any tasks that are completed.
4. If a task is not completed, it is retained on the queue.
5. If a task has completed, JSE takes the response from the completed task and sends that response back to your code and removes the task from the queue.

This allows the JSE to handle multiple tasks at the same time, which can increase the throughput of your computer. Just like a busy restaurant with an efficient waiter, the JSE can handle many requests at once and keep everything running efficiently.

### Single Threaded Execution

In the above example, why not have multiple waiters performing tasks at the same time? Why not have the multiple waiters serve one table at a time? This would be more efficient, right? However this would not be efficient use of waiter resources. If the restaurant is not busy, then having multiple waiters would be a waste. It would be better to have one waiter who can handle all the tasks.

The computer analogy to multiple waiters is having multiple threads. In the case of JS, the designer of JS decided to keep it to one thread per process only. This is called single threaded execution. This means that the JSE can only handle one task at a time. This is why it is important to have asynchronous programming in JS. It allows the JSE to handle multiple tasks at the same time, even though it can only execute one task at a time.

Mind you, there are multiple threads in JS and on the computer. However, the JSE can only handle one task at a time for a single process. As an example, each browser tab is a separate process. Each process has its own JSE. Each JSE can only handle one task at a time. 

### Sync and Async Commands

In JavaScript, there are both synchronous (sync) and asynchronous (async) commands. JSE treats these two differently depending on whether these can be executed instantly or it needs to wait for them to complete. Let's take a look:

##### 1. Sync Commands:

The following lines of code each have a sync command. JSE doesn't need to wait to complete them, even if they take a small amount of CPU time.

```js
// sync command
const pi = 3.1415926;
// sync command
var animals = {land: "Elephant", sea: "Beluga whale"};
// sync command
console.log(animals);
// sync command
let critters = animals
// sync command
let file = fs.readFileSync('file.txt');
```
##### 2. Async Commands:

Here are some examples of async commands. JSE needs to wait for these to complete before moving on to the next command. But JSE is not designed to wait. So it starts these and puts them on a queue. It then moves on to the next command. The queue is called the event queue. 

```js
// async
setTimeout(someFunction, 0);
// async
setTimeout(someFunction, 1000);
// async
setInterval(someFunction, 2000);
// async - fetch makes a http request which is async
fetch(someURL, optionsObject, function(response) {
  console.log(response);
});
// async - fs is a Node.js module for file operations
fs.readFile('file.txt', function(err, data) {
  if (err) throw err;
  console.log(data);
});
// database operation - pg is a Node.js module for PostgreSQL
pg.query('Select * from table', (err, data) => {
  if (err) throw err;
  console.log(data);
});
```

#### Example of Async Behavior of JavaScript

Let's take an example (I would suggest copy it and run it in your browser console, a browser snippet in devtools or on Node.js). While working on this, think about which of these are sync and which are async?

```js
function f() {
  console.log("jason");
  setTimeout(g, 1000);
  console.log("javier");
  h();
}

function g() {
  console.log("jenny");
}

function h() {
  console.log("miguel");
}

f();
```

What order of names would you expect to see?  Try running this and see what happens. You should see the following:

```
jason
javier
miguel
jenny
```

Why did "jenny" show up last though it was called second? Unfair, right?

It is because of the `setTimeout` function. This function is an example of an asynchronous function. It takes two parameters: a function and a time in milliseconds. The function is placed on the queue. The function is not executed until the specified time in milliseconds has elapsed.

In the meantime, the JSE continues to execute the rest of the code and prints out "javier" and "miguel". Then it waited for the 1 second to elapse, before printing out "jenny".

This behavior can be a bit confusing. It may also not what we want. So how do we control the order in which various tasks are executed? This is where asynchronous programming comes in. How do you write code that can handle asynchronous operations in a way that is easy to read and understand and does what we want?

### How to Handle Asynchronous Operations in JavaScript

Here's an overview of some key asynchronous programming code patterns in JavaScript:

#### Callbacks

A callback is a function (let's call it cb) that is passed to another function (call it parent) as a parameter, and then cb is invoked inside that parent function at the appropriate time. Callbacks were one of the earliest ways to handle asynchronous operations in JavaScript.

Here's an example of a callback:

```js
function doSomethingAsync(mycb) {
  setTimeout(function () {
    mycb("Done");
  }, 1000);
}
```

In this example, the `doSomethingAsync` function takes a callback `mycb` as a parameter. It then uses the `setTimeout` function to run an asynchronous operation that takes 1000 milliseconds to complete in this example. Once the operation is complete, `mycb` is invoked with the string "Done" as an argument. This ensures that `mycb` is called after the long running operation is complete.

Now how can we call this function?  Here's how you can call the `doSomethingAsync` function and pass a callback to it:

```js
doSomethingAsync(function (result) {
  console.log(result);
});
```

In the above example, the `doSomethingAsync` function is called with an anonymous callback function (i.e. a function without a name is passed as an argument to `doSomethingAsync` function). This anonymous function is the callback that will be invoked once the asynchronous operation is complete. When the callback is invoked, the anon function will log the result to the console.

This pattern of code allows us to run the callback, after the long running operation is complete.

Limitations of Callbacks:

1. Callbacks can lead to "callback hell" or "pyramid of doom" when you have multiple nested callbacks. This can make the code hard to read and maintain.
2. Error handling can be difficult with callbacks. If you have multiple callbacks, you need to handle errors in each one of them. This can lead to a lot of error handling code, which can make the code hard to read and maintain.
3. Callbacks can be difficult to debug. If you have multiple nested callbacks, it can be hard to figure out which callback is being called and which one is causing a bug.
4. Callbacks can be difficult to test. If you have multiple nested callbacks, it can be hard to write tests for each one of them.

Hence we have other ways to handle async operations in JS.

#### Promises: 

These were introduced in ECMAScript 6. Prior to ES6 release they were only available as 3rd party modules outside JavaScript (e.g. Bluebird, Q etc).

A promise is an object that represents a contract which is invoked at some undetermined time in the future, after the successful completion (or failure) of the async task.

Promises are more readable and manageable compared to callbacks. That's their advantage. They are also more flexible and powerful. They can be chained, and they can be used to handle errors in a more elegant way.

Here's an example of a Promise:

```js
function doSomethingAsync() {
  // Promise is a constructor that gives us a promise object
  // (note the capital P). It is built into JavaScript.
  var mypromiseObject = new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve("Done");
    }, 1000);
  });
  return mypromiseObject;  // remember to return the promise
}
```

In the above example, the `doSomethingAsync` function returns a Promise. The Promise constructor (new Promise) is given an "executor" function as an argument. This function has two parameters: `resolve` and `reject`. These are placeholder functions that are used to resolve (when the long running op is successful) or reject (when the op errors) the Promise. In this example, the `resolve` function is called after 1 second, which resolves the Promise with the string "Done".

But how to use the doSomethingAsync function? Here's how:

```js
doSomethingAsync().then(function (result) {
  console.log(result);
});
```

In this example, the `doSomethingAsync` function is called, and the `then` method is used to handle the result of the Promise. The function given to the `then` method is run when the async request is completed. In other words, the `then` method takes a function as an argument, which is invoked when the Promise is resolved. In this example, the function logs the result to the console.

So we saw how to handle success, but what if the operation fails? We can handle that too. Here's how, using the `catch` method:

```js
doSomethingAsync().then(function (result) {
  console.log(result);
}).catch(function (error) {
  console.log(error);
});
```

In the next section, we shall learn more about Promises. We shall learn how to chain Promises (e.g. do A --> then do B --> then do C), how to run a bunch of Promises in parallel, and how to run something after either success or failure. We'll learn how to provide multiple handlers and wait for all of them to complete or just wait for one of them to complete.  It provides us with a lot of flexibility and power. That is why promises are so popular and my favorite way to handle async operations.

#### 1. Async/Await: 

Introduced in ECMAScript 8, `async` and `await` keywords make writing asynchronous code even more straightforward. An async function returns a Promise, and the `await` keyword is used inside an async function to pause and wait for a Promise to resolve or reject. For example, to use the `doSomethingAsync` function, you can use the `await` keyword inside an `async` function:

```js
async function main() {
  try {
    var result = await doSomethingAsync();
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

main();
```

### References

Mozilla Developer Network (MDN) has extensive documentation and examples related to asynchronous programming in JavaScript:

1. [Callbacks](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function)
1. [Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
1. [Async/Await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
1. [Async Promises Youtube by Chris Roberts](https://www.youtube.com/watch?v=li7FzDHYZpc)

### Additional Resources

Here are some resources to learn more about Asynchronous JavaScript:

1. [JavaScript Promises: An Introduction (Google Developers)](https://developers.google.com/web/fundamentals/primers/promises): This is a guide from Google Developers that provides an introduction to Promises, which are a core part of asynchronous programming in JavaScript.

2. [Async/Await: Modern Concurrency in JavaScript (DigitalOcean)](https://www.digitalocean.com/community/tutorials/js-async-functions): This tutorial from DigitalOcean explains async/await, a modern way to handle asynchronous operations in JavaScript.

3. [Asynchronous JavaScript (YouTube Playlist by The Net Ninja)](https://www.youtube.com/playlist?list=PL4cUxeGkcC9jAhrjtZ9U93UMIhnCc44MH): This YouTube playlist covers callbacks, promises, and async/await in detail.

Remember, understanding asynchronous programming is key to being a successful JavaScript developer, as it allows you to handle operations that would complete at some point in the near future, such as fetching data from a server, without blocking the rest of your code.

---
---