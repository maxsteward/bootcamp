[Back to goals](./00_goals.md)

# JavaScript Conditionals

In JavaScript, conditionals are essential for decision-making in your code, building upon the foundational knowledge of boolean logic. 

They enable you to selectively execute distinct blocks of code depending on whether a specified condition evaluates to true or false.

 This portion will delve into the core conditional statements in JavaScript, including `if`, `else if`, and `else`, while offering illustrative examples to enhance your comprehension of their functionality.

**Control Flow**: You can think of control flow in your code as the order in which instructions are executed. Conditionals help you shape this flow by allowing your program to take different paths or branches based on the conditions you define. 

It's like navigating through a maze where you make decisions at each intersection, determining whether to turn left, right, or go straight. 

JavaScript's conditionals give you the power to design and control the path your program takes, making it a crucial tool for creating dynamic and responsive applications.

## The `if` Statement

The `if` statement is the most basic conditional statement in JavaScript. It is used to execute a block of code if a specified condition is true. 


The general syntax is as follows: In parenthesis you put what condition you are testing for `age > 21` if this evaluates to `true` the code between the `{}` will be executed.

```javascript
if (condition) {
  // Code to be executed if the condition is true
}
``` 

### Example:

```javascript 
const age = 21;

if (age >= 18) { //Because age is 21 we are testing 21 >= 18 which evals to true
  console.log("You are an adult."); //This line of code will be executed
}
``` 

In this example, the code inside the `if` block is executed because the condition `age >= 21` is true.


## The `else` Statement

The `else` statement is used to specify a block of code that should be executed when the condition of the `if` statement is false. 

Here's the syntax:
```javascript
if (condition) {
  // Code, if the condition is true
} else {
  // Code, if the condition is false
}
``` 

### Example:

```javascript
const age = 15;

if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are a minor.");
}
``` 

In this example, if the condition `age >= 18` is false, the code inside the `else` block is executed. A block is any part of code enclosed in curly braces `{ }`.

## The `else if` Statement

The `else if` statement is used when you want to **check multiple conditions**. It comes after an initial `if` statement and before the `else` statement. 

Here's the syntax:
```javascript
if (condition1) {
	  // Code if condition1 is true
} else if (condition2) {
	  // Code if condition2 is true
} else {
	  // Code if neither condition is true
}
``` 

### Example:

```javascript
const score = 75;

if (score >= 90) {
  console.log("You got an A.");
} else if (score >= 80) {
  console.log("You got a B.");
} else if (score >= 70) {
  console.log("You got a C.");
} else {
  console.log("You need to improve your score.");
}
``` 

In this example, the code checks multiple conditions and outputs the corresponding message based on the score. 

Note: Between the syntax example and the score example notice how there are multiple **else if** you can put more than one else if.

## Exercises

Let's practice what we've learned:

1.  Write a JavaScript program that checks if a given number is even or odd and logs the result to the console.
    
2.  Create a program that takes a person's age as input and logs a message indicating whether they are a child, teenager, or adult.
    
3.  Develop a grading system that takes a student's score as input and logs their letter grade (A, B, C, D, or F) based on the score.
    
4.  Build a simple calculator that takes two numbers and an operator (+, -, *, /) as input and performs the corresponding operation.

Remember to use the `if`, `else if`, and `else` statements as appropriate in your solutions.

Feel free to ask if you have any questions or need further clarification on conditionals in JavaScript.


## The Ternary Operator

Now, that you have the basis of `if/else` statements let's introduce the `ternary operator`, which is a concise way to write simple `if/else` statements.

The ternary operator allows you to write a conditional expression in a single line. It's particularly useful when you have a straightforward decision to make.

The syntax of the ternary operator is as follows:

```
condition ? expressionIfTrue : expressionIfFalse;
``` 

The condition is evaluated, and if it's true, the `expressionIfTrue` is executed; otherwise, the `expressionIfFalse` is executed.

### Example:

Here's an `if/else` statement and its equivalent using the ternary operator:

**Using `if/else`**:

```javascript
const age = 20;
let message;

if (age >= 18) {
  message = "You are an adult.";
} else {
  message = "You are a minor.";
}

console.log(message);
``` 

**Using Ternary Operator**:

Using the same code as above but converted to a ternary operator

```javascript
const age = 20;
const message = age >= 18 ? "You are an adult." : "You are a minor.";
console.log(message);
``` 

In this example, we've achieved the same result with the ternary operator in a more concise form.

The ternary operator is a powerful tool for simplifying your code when dealing with basic conditional assignments. 

However, for more complex conditions and code blocks, it's often better to use traditional `if/else` statements for readability and maintainability.

## Conclusion

We've covered the essential conditional statements, including `if`, `else if`, and `else`, which help you execute different code blocks depending on whether conditions are true or false. 

Additionally, we introduced the ternary operator as a concise alternative for simple `if/else` statements.

As you continue your programming journey, remember that mastering these concepts will empower you to create more sophisticated and interactive applications they are a fundamental building block. 

Practice and experimentation are key to becoming proficient in using conditionals effectively. Each topic forward will be layered upon the fundamental blocks.

If you have any questions or need assistance with exercises, please don't hesitate to ask. 

Happy coding!

[<= Previous - Operators](./07_operators.md)

[Proceed - Homework =>](./08h_homework.md)