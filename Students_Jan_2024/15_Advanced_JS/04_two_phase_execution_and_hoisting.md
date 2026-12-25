[Back to Goals](./00_goals.md)

## Two-Pass Execution

Two-pass execution is a common process in compilers and interpreters for programming languages. It's a way of handling code that involves going through the code twice, each time with a different purpose. JavaScript uses a two-pass execution process.

1. **Defining Pass:** In the first pass, the compiler or interpreter typically goes through the code to gather information without actually executing the code. This might involve building a symbol table with information about variables and functions declared in the code, checking for syntax errors, and doing some initial analysis of the code structure. In this pass, the declared variables and functions are created in memory. This pass helps the compiler understand the overall structure of the code and the relationships between different parts of the code.

2. **Execution Pass:** In the second pass, the compiler or interpreter actually executes the code. Because it has already gathered information about the code in the first pass, it can handle things like variable and function references, even if the actual declaration comes later in the code (out of linear top to bottom order of execution).

Let's look at an animation that demonstrates this process:

<!-- <img src="assets/two_pass_execution.gif" style="1px solid black" width="90%"> -->

### Hoisting

Hoisting refers to a behavior where variables and functions can be used in a program, before they have been declared. 

This happens due to the 2 phase execution process. The first phase "defines" the variables and functions, and the second phase "executes" the code.  So in the second phase, the variables and functions are already defined, and can be used.

Two phase execution and hoisting can be viewed with an example:

```javascript
console.log(a); // undefined
var a = 5;
console.log(a); // 5
```

In the above example, the line `var a = 5;` is executed in 2 phases. In the first phase, the variable `a` is defined and assigned a value of `undefined`, and in the second phase, the value `5` is assigned to `a`, as shown by the following code:

```javascript
var a;
a = 5;
```

Then the first `console.log` statement doesn't throw an error, even though `a` is not defined at that point. This is because of hoisting. The variable `a` is defined in the first phase, and is `undefined` at that point. In the second phase, the value `5` is assigned to `a`, and the second `console.log` statement prints `5`.

Just for kicks, modify the code above and try to `console.log(b)` without declaring `b`. What happens?

Note: 

Why is this phenomenon called `hoisting`? It's because the variable and function declarations are "hoisted" to the top of their scope during the first phase of execution. This means that the variable and function declarations are moved to the top of their scope, and are available for use throughout the scope, even before they are actually declared in the code.

## Resources:

Often, reading about a topic from multiple sources can help you understand it better. Here are some resources to help you understand two-phase execution and hoisting:

1. [JS Execution Content and Hoisting (freeCodeCamp)](https://www.freecodecamp.org/news/javascript-execution-context-and-hoisting/)

1. [Execution Content and 2 Phase Execution - Youtube (Traversy Media)](https://www.youtube.com/watch?v=Fd9VaW0M7K4&t=115s)

---
---