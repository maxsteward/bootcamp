[Back to goals](./00_goals.md)

## JavaScript Events

A big way in which JavaScript becomes more useful is through events.

We don't necessarily want our JavaScript to run immediately when the page first loads. There are many times when we want the JavaScript to run when an event occurs.

So what is an "event"?

These are examples of events in the browser:

- Clicking on something on the page
- Pressing a key on the keyboard
- Hovering over links

These are examples of events on the server:

- Some data is received from the client or another server (like a database)
- A certain amount of time has passed, when using timers like `setTimeout` or `setInterval`
- A file that is being watched has changed.
- A process has exited.
- A process has errored.
- A chunk of data has been read from a stream (we'll learn this later)
- etc.

The process of handling events is twofold:

1. Select an element.
1. Then add an event listener, which is a function that will run whenever the event occurs.

Here is an example of how to add an event listener to a button:

```js
//Add a button to your HTML file and run this in the console or js file
document.querySelector("button").addEventListener("click", function () {
  alert("How's it going?");
});
```
- The first argument it takes is the type of event.
- The second argument is the function to call.

Here is another example:

```js
document.querySelector("h1").addEventListener("mouseover", function () {
  document.querySelector("p").textContent = "Cheesecake bites";
});
```

To test the above code, make an `<h1>` element on a test page and hover your mouse over it.

## Server Events

We will learn about server events later in the course, when we are working with Node.js, databases, streams, fs module and socket.io.

---
---