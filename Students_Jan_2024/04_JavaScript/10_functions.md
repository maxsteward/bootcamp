[Back to goals](./00_goals.md)

# Javascript - Functions

Functions  are the most important part of JavaScript they serve as building blocks for creating reusable and modular code. 
  
Knowing how to write and work with functions is critical because you are going to be using functions **_ALL THE TIME_**

  

## So what is a function?

Functions allow us to store code in an `object` that we can run at any time.
These objects are reusable, which is very useful and powerful.

For instance, you could have a function that contains 20 lines of code, and you could reuse this function again and again in your program.

Functions are a two step process. 
First you have to declare it, then you call ( or invoke) it.

## Why functions?

Functions allow us to make our code more modular, which consists of separate, self-contained modules or functions performing specific tasks, is crucial for making code more readable, maintainable, and reusable. 

Additionally, it simplifies the debugging process and facilitates collaboration. In this context, we will delve into functions in depth, examining their syntax, parameters, return values, and various use cases.

**Function Basics:**

-   A function is a self-contained block of code that carries out a specific task or operation.
-  Functions are like specialized tools in programming, designed to perform a particular job. Reusable set of instructions for accomplishing a particular purpose.
- Think of a function as a mini-program within your larger program, responsible for a single, well-defined function. Functions in code act as organized, task-oriented building blocks, enhancing code structure and reusability.
-   Functions can be defined using the `function` keyword.
-   They can accept input data known as parameters and return output using the `return` statement.

**Cooking Analogy:**

In cooking, think of a function like a recipe. It can accept input data, which are like the ingredients you use in a recipe. These input data are known as parameters in programming. Just as you add various ingredients to a recipe, you can provide different values as parameters to a function to customize its behavior.

Similarly, the output of a function, often achieved using the `return` statement in programming, is like the final dish you create in cooking. The function processes the input (ingredients) and produces a result (the dish), which can be used in your program just as you serve and enjoy the meal you prepared.

Similar to how you can produce intermediate products in cooking, e.g. a sauce or dough, functions can perform intermediate calculations and return values at different stages of processing. This modularity and step-by-step processing make functions a powerful tool for organizing and executing code efficiently.

## 1. Function Definition 

Defining a function is also known as Declaration or Creation of a function.

The basic syntax of a JavaScript function declaration is as follows:
    
 ```javascript
 function exampleFunctionName() {
      // Set of instructions here
      return result;
    }
 ```
## 2. Function Invocation (or Calling or Execution)

Calling a function is done by using its name followed by parentheses. **Anytime you see code that ends with parentheses, it's a function call.**

For example:

```javascript
let sum = add(5, 3); // sum is now 8
```

## 3. Function Return

Functions can return values using the `return` statement. 

**If a function doesn't explicitly return a value, it returns `undefined`.**

We recommend always returning a value from a function, even if it's true (representing success), false (representing failure or negation) or `undefined`, to make the function's behavior explicit.

Here's an example:

```javascript 
function greet(name) {
  return `Hello, ${name}!`;
}
let greeting = greet("Alice"); // greeting is "Hello, Alice!"
```
## Function Parameters

Parameters are variables that hold values passed to the function when it's called. 

Here's an example of a function with parameters:
```javascript 
function add(a, b) {
 // 'a' and 'b' are parameters
 // They are placeholders for values
   return a + b;
}
```

**Parameters** in functions are variables that act as placeholders for values that you will provide when you call or execute the function. 
  
**Arguments** in functions are the actual values you provide When you call or execute the function, that correspond to the parameters defined in the function. For example:
    
   ```javascript
   const result = add(3, 4);
    // Here, 3 and 4 are the arguments provided to the 'add' function
    // 'a' is now 3, and 'b' is now 4 within the function
   ```

The provided arguments are assigned to the parameters in the order they appear in the function call. In the example above, `a` is assigned the value `3`, and `b` is assigned the value `4`.

## Capturing the return value(s)

If you want to use the value returned by a function, you can assign it to a variable.  If you skip this step then the returned value is lost.

The line `const result = add(3, 4);` is how you capture the value returned by the function. Here's how it works step by step:

1.  The `add(3, 4)` function call is made.
2.  Inside the `add` function, the calculation `a + b` is performed, which results in `7`.
3.  The `return` statement in the function sends this `7` back to the point where the function was called.
4.  The value `7` is then assigned to the `result` variable.

Now, the `result` variable holds the value `7`, which you can use in the main program for further processing or display. 

This is how functions communicate their results or computed values to the main program, making your code modular and more organized by encapsulating specific tasks within functions.

In some cases, you may embed the function call directly in another operation or function call, without assigning the return value to a variable. This is known as an inline function call, where the function is called and its return value is used immediately without storing it in a variable. For example,

```javascript
let total = add(3, 4) + 5; // total is 12
```

Here the `add(3, 4)` function call is used directly in the addition operation, and the result is added to `5`, resulting in `12`. This inline approach can be useful for concise operations where you don't need to store the return value for later use.

## Function Expression

A JavaScript function can be assigned to a variable. Then the variable can be used to execute that function. This is known as a function expression. 

For example:

```javascript 
const multiply = function(a, b) {
  return a * b;
};
let product = multiply(4, 5); // product is 20
```

## Arrow Functions

ES6 introduced arrow functions for concise function expressions.
-   They are typically used for shorter, more straightforward functions that perform a single operation.
-   When the function body consists of a single statement, you can omit the curly braces `{}` and the `return` keyword, resulting in a one-liner arrow function.

 Here's an example of an arrow function:

```javascript
const square = (x) => x * x; //arrow function
const add = (a, b) => { return a + b} //arrow function

let result = square(3); // result is 9
let sum = add(3, 3); //result is 6
```

-   **Implicit**: In programming, "implicit" means that something is automatically understood or assumed without being explicitly stated. For example, in JavaScript arrow functions, an implicit return means that the value is returned without explicitly using the `return` keyword when there's a single expression.
    
-   **Explicit**: "Explicit" means that something is clearly and directly stated or defined. In programming, an explicit action or statement leaves no room for interpretation. For example, an explicit `return` statement in a function specifies what value to return, making it clear and unambiguous.

```javascript
// Regular Function with return statement  
function regularAdd(a, b) { 
	return a + b; 
} 

// Arrow Function with implicit return  
const  arrowAdd = (a, b) => a + b; 

// Regular Function with multiple statements  
function  regularMultiply(a, b) { 
	const product = a * b; 
	return product; 
} 

// Arrow Function with a block and explicit return  
const  arrowMultiply = (a, b) => { 
	const product = a * b; 
	return product; 
}
```

## Default Parameters

In JavaScript, you can provide default values for function parameters. 

This allows you to specify a default value to be used if a parameter is not provided when calling the function. 

Here's an example:

```javascript 
//Add function with default params
function  add(a = 0, b = 0) { 
	return a + b; 
} 

let result1 = add(); // result1 is 0  
let result2 = add(5); // result2 is 5  
let result3 = add(3, 4); // result3 is 7

```

In this example, the `add` function takes two parameters, `a` and `b`, with default values of 0. 

If you don't provide values for `a` and `b`, the function will use the default values, resulting in a sum of 0. 

However, you can provide your own values for `a` and `b when calling the function, as shown in the examples.

## Higher-Order Functions

Higher-order functions are functions that can accept other functions as parameters or return functions as results. 

They are a powerful concept in Functional Programming model, for creating more flexible and reusable code.

### Example: Using Higher-Order Functions for Math Operations

In this example, we'll showcase the flexibility of higher-order functions by performing mathematical operations on numbers using the `operate` function. 

The `operate` function takes two numbers, `num1` and `num2`, along with an operation function (defaulting to `add`).

```javascript
// Functions for basic math operations
function add(a = 0, b = 0) {
  return a + b;
}

function subtract(a = 0, b = 0) {
  return a - b;
}

function multiply(a = 1, b = 1) {
  return a * b;
}

// Higher-order function to perform operations
function operate(num1, num2, operation = add) {
  return operation(num1, num2);
}

// Example usages
let result1 = operate(5, 3); // result1 is 8 (addition operation by default)
let result2 = operate(8, 2, subtract); // result2 is 6 (subtraction operation)
let result3 = operate(4, 6, multiply); // result3 is 24 (multiplication operation)
```

In this example, the `operate` function showcases how higher-order functions allow us to switch between different math operations (addition, subtraction, multiplication) seamlessly by providing different operation functions. 

This flexibility demonstrates the power of higher-order functions in choosing operations at runtime.

Another Example:

```javascript 

function greet() { 
console.log("Hello! How's your day going?"); 
} 

function encourage() { 
console.log("You're doing great! Keep it up!"); 
} 

function displayMessage(messageFunction, delay) { 
  // execute the function after some delay
  setInterval(
    () => messageFunction() , 
    delay
  ); 
} 

// Usage 
displayMessage(greet, 3000); // Display a greeting every 3 seconds
displayMessage(encourage, 5000); // Display an encouragement every 5 seconds

```

In this example, we have two functions, `greet` and `encourage`, each of which provides a different message. The `displayMessage` function is a higher-order function that takes two parameters: a message function and a delay. It uses `setInterval` to execute the message function at the specified time interval.

## Conclusion 

In this module, we delved into the world of JavaScript functions, one of the fundamental building blocks of programming. Functions are crucial for creating reusable, modular, and organized code, and they play a significant role in enhancing code readability and maintainability.

We learned that functions are like mini-programs within a larger program, designed to perform specific tasks. They can accept input data, known as parameters, and return results using the `return` statement. Just as a recipe takes ingredients and produces a dish, a function processes input data and generates output.

We explored various aspects of functions, including function declarations, parameters, function invocation, and function return. We also discussed function expressions and arrow functions, which provide concise ways to define functions, making code more elegant.

Default parameters allow us to set default values for function parameters, making our code more robust by handling cases when certain inputs are not provided.

Moreover, we delved into the concept of higher-order functions, which are versatile and powerful functions capable of accepting other functions as parameters or returning functions as results. This concept allows us to create more flexible and reusable code, as demonstrated in examples where we performed different math operations or displayed different messages using higher-order functions.
