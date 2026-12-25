[Back to goals](./00_goals.md)

# Javascript - Iteration

Iteration is another fundamental concept in programming that allows us to perform repetitive tasks, such as processing arrays, lists, or executing a block of code multiple times. It is another building block that will be layered in logical operators, conditionals etc.

 In JavaScript, we have several loop constructs to achieve this: `while`, `for`, and `do...while` loops.

 In this section, we'll explore each of these loops, their syntax, real-life examples, and when to use one over the other while adhering to the "DRY" (Don't Repeat Yourself) concept. Ensuring your code is DRY reduces errors, and is more efficient. 

For example take the code below  It wouldn't make sense to write it out 100 times- that would be too much work. Misspelling could happen, punctuation, syntax errors could happen.  This code is not `DRY`.

```javascript
console.log("Hello, My favorite language is Javascript!");
console.log("Hello, My favorite language is Javascript!");
console.log("Hello, My favorite language is Javascript!");
```

## 1. The `for` Loop

The `for` loop is used for more structured iterations. 
It consists of three parts: `initialization`, `condition`, and an `update expression`. 

The loop runs as long as the condition is true. 

Here's the syntax:

```javascript
for (initialization; condition; update) {
    // Code to be executed while the condition is true
}
``` 

**Example:**

```javascript
for (let i = 0; i < 5; i++) {
    console.log(`Iteration: ${i}`);
}
``` 

In this example, the loop will run for `i` values from 0 to 4, ensuring that the same code is executed for each value of `i`.

## 2. The `while` Loop

The `while` loop executes a block of code as long as a specified condition is true.

It is a powerful tool for adhering to the "DRY" concept because it allows you to write code once and repeat it as long as the condition holds true.


 Here's the syntax:
 
```javascript
while (condition) { //Condition must eval to true
    // Code to be executed while the condition is true
}
``` 

**Example:**

```javascript

let count = 0;

while (count < 5) {
    console.log(`Count: ${count}`);
    count++;
}
``` 

In this example, the loop will run as long as `count` is less than 5, eliminating the need to write the same code multiple times.  

**IMPORTANT:**
However, it's crucial to remember that you need a condition to terminate the loop; otherwise, you may end up with infinite loops. 

In the example above if we didn't have `count++` `count` would would always be `0` keeping the condition `count < 5 ` thus creating an infinite loop.

## 3. The `do...while` Loop

The `do...while` loop is similar to the `while` loop but guarantees that the block of code is executed at least once before the condition is checked.

Here's the syntax:
```javascript
do {
    // Code to be executed
} while (condition);
``` 

**Example:**

```javascript
let num = 1;

do {
    console.log(`Number: ${num}`);
    num++;
} while (num <= 5);
``` 

In this example, the loop will run at least once, ensuring that the same code is executed regardless of the initial condition, contributing to code reusability.

## When to Use Each Loop

1.  **Use `for` when:**
    -   You know the exact number of iterations needed.
    -   You want a clear and concise way to manage the loop's variables.

1.  **Use `while` when:**
    -   You don't know in advance how many times the loop needs to run.
    -   The condition may not be met initially, and you still want to execute the code at least once.
   
1.  **Use `do...while` when:**
    -   You want to ensure that the code block runs at least once, regardless of the condition.
    -   You want to validate user input before entering a loop.

## Conclusion

Understanding iteration and the different loop constructs in JavaScript is essential. 

The `while`, `for`, and `do...while` loops provide developers with the flexibility to handle various looping scenarios, making it easier to manage repetitive tasks in your programs.

 Choose the loop that best fits your specific use case to ensure your code is both readable and functional while minimizing code duplication.

