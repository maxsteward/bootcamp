##  Intermediate JS - Homework

## Var, Let, Const

1. In this exercise, you will explore the function scope and hoisting behavior of **var**.

    1. Declare a variable x inside a function and try to log it outside the function. What do you observe?

    1. Declare a variable y at the end of a function and try to log it at the beginning of the function. What do you observe?

1. In this exercise, you will explore the block scope behavior of **let**.

    1. Declare a variable a inside a block (e.g., an if statement) and try to log it outside the block. What do you observe?

1. In this exercise, you will explore the immutability of **const**.

    1. Declare a constant b and try to reassign it. What do you observe?
    1. Declare a constant object c and try to change a property of the object. What do you observe?

## JavaScript Coercion

1. Coercion with Logical Operators

    1. What is the output of undefined || 'default'? 
    1. What is the output of '' && 'Hello'? 
    1. What is the output of Boolean([]) && 'Hello'? 

1. Coercion with Equality Operators

    1. What is the output of null == undefined? 
    1. What is the output of null === undefined? 
    1. What is the output of true == 1? 
    1. What is the output of true === 1? 

## Variables: Scope & Global

1. In this exercise, you will explore how global variables can be accessed from anywhere in your code.

    1. Declare a global variable x and try to log it inside a function. What do you observe?
    1. Change the value of x inside the function and log it after the function call. What do you observe?

1. In this exercise, you will explore how local variables can only be accessed within the function where they are declared.

    1. Declare a local variable y inside a function and try to log it outside the function. What do you observe?

1. In this exercise, you will explore how let and const variables are block scoped.

    1. Declare a let variable z inside a block (e.g., an if statement) and try to log it outside the block. What do you observe?

## Decomposition

In this exercise, you will be given two arrays representing employees in two different offices. Your task is to create a single list of all employees, removing any duplicates.

1. **Problem Identification:** Identify the problem to be solved - in this case, removing duplicates from two arrays and combining them into one.

1. **Decomposition:** Break down the problem into smaller parts:
    1. Combine the two arrays into one.
    1. Remove duplicates from the combined array.

1. **Pseudocode:** Write pseudocode for each part of the problem:

    1. Create a new array that includes elements from both arrays using the spread operator (...).
    1. Use the Set object to remove duplicates, and convert it back to an array.

1. **Coding:** Convert the pseudocode into actual code

```js
let office1 = ['Alice', 'Bob', 'Charlie'];
let office2 = ['Bob', 'Dave', 'Eve', 'Alice'];
```