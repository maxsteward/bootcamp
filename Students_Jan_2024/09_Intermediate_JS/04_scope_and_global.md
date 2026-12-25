[Back to goals](./00_goals.md)

## Scope: Local and Global 

In many programming languages you will hear about the term "global".  What does it mean? And how can we use it?

It refers to a behavior called "scope" and it allows us to organize our code. 

### Scope

Scope is a set of rules that determines where and how a variable (or function) can be looked-up.  In JavaScript, there are two types of scope: **global** and **local**.  Global scope refers to variables that are accessible to every part of the program.  Local scope refers to variables that are only accessible within the function or block that they are declared. Let us see an example,

If we said that "you would find really great bars on MLK Blvd". How would you respond? You may say, "...in which city?". Naming a street without naming what city it is in, is not very useful. The same is true for variables. If we say 

```js
    let i = 0;
```

... you may ask "which `i`, since my code has many `i` variables, scattered all over the place in my code.

In order to deal with this confusion, each variable is organized to belong to containers of code. Each such container in Javascript is called a "block" of code. A block is seen when we see the curly braces `{ }`. These curly braces define a block. Hence ideally each variable should be defined in a block. For example,

```js
    {
        let j = 0;
    }
```

The difference between `i` and `j` variables above is that `i` is defined in the global scope, while `j` is defined in a local scope. The global scope is the entire code, while the local scope is the block of code defined by the curly braces `{ }`.

### Global Scope (aka Global Namespace)

Yeah yeah, we know what you are thinking.  "Global" means "everywhere".  And you are right.  Global scope refers to variables that are accessible to every part of the program.  In JavaScript, any variable declared outside of a function is a global variable.  Let us see an example,

```js
    let i = 5;    // i is a global variable
    function myFunction() {
        console.log(i);
    }
    myFunction(); // logs 5
```

Here the function is able to access the variable `i` because it is defined in the global scope.

Now let's look at the same code with local variable `j`,

```js
    function myFunction() {
        let j = 5;    // j is a local variable as it is defined inside the function
        console.log(j);
    }
    myFunction(); // logs 5
    console.log(j); // ReferenceError: j is not defined
```

Here `j` is within "function scope". That means it is readable from within the function only. Outside the function it is not readable.

### Priority of reading within both scopes

If a variable is defined in both global and local scope, then the local scope takes precedence. For example,

```js
    let i = 5;    // i is a global variable
    function myFunction() {
        let i = 10;    // i is a local separate variable
        console.log(i);
    }
    myFunction(); // logs 10 reading the local variable
    console.log(i); // logs 5 reading the global variable
```


### Global Object

In JavaScript, there's always a `global` object automatically created, when you run a block of code or run a function. All other variables and functions are created as properties of this `global` object. For example, if we ran the following in a browser console, we would see the shown behavior below.

<img src="assets/global_browser.gif" style="1px solid black" width="90%">

In a web browser, there is a variable called `window`.  This variable represents each "tab" within the browser. It is the de facto global within the Javascript runtime environment within the browser. Also, when scripts create global variables, they're created as properties of this window object. 

```js
    var i = 5;    // i is a global variable
    function myFunction() {
        console.log(i); // can read the i on window
    }
    myFunction(); // logs 5
    // i is a property of the global object window
    console.log(window.i); // logs 5
```

In NodeJS that is a bit different, as we shall see later when we discuss NodeJS.

### Global Object in Other Runtime Environments

The global object is a special object that has different names depending on the environment in which the JavaScript code is running.

1. **Browser:** In a web browser, the global object is `window`. All global variables and functions become properties and methods of the `window` object. For example, if you declare a global variable `var x = 10;`, you can access it as `window.x`.

2. **Node.js:** In a Node.js environment, the global object is `global`. Similar to the browser environment, all global variables and functions become properties and methods of the `global` object.

3. **Web Workers:** In a Web Worker, the global object is `self`.

The global object is also the `this` value when a function is called without any context (i.e., not as a method within an object). However, in strict mode, `this` will be `undefined` in such cases.

It's generally best to avoid using the global object when possible, as it can lead to code that's hard to understand and debug. It's usually better to use local variables and avoid polluting the global namespace.

---
---