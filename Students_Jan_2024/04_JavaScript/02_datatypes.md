[Back to goals](./00_goals.md)

##  JavaScript - Data Types

Data is a concept we're familiar with, encompassing a wide array of information like names, email addresses, passwords, phone numbers, and social security numbers.

However, the way computers perceive data differs from human perception.

Data is a fundamental concept in programming, and how computers interpret data is different from how humans perceive it.

In the world of JavaScript, there are several data types that the language recognizes. We'll focus on the essential primitive data types in JavaScript:

1.  **Number:**
- The `Number` data type is used to represent numeric values.
- It includes integers and floating-point numbers (decimal numbers).
- Examples: 42, 3.14, -10

2.  **String:**

- The `String` data type is for representing textual data, such as words, sentences, or characters.
- Enclose strings in single (' '), and double quotes (" "), or backticks ``.
- Examples: "Hello, World!", 'JavaScript', `` `123` ``.

3.  **Boolean:**

- The `Boolean` data type has two possible values: `true` and `false`.
- It's used to express logical values and conditions.
- Examples: `true`, `false`

4.  **Undefined:**

- The `Undefined` data type represents a variable that has been declared but hasn't been assigned a value yet.
- It essentially means the absence of a value.
- Example: `let x;` // x is undefined.

5.  **Null:**
- The `Null` data type represents the intentional absence of any object value.
- It's often used to indicate that a variable has no value or is empty.
- Example: `let y = null;` // y is explicitly set to null.

It's important to note that JavaScript has other data types like `Symbol` and `BigInt`, but we'll keep our focus on the commonly used primitive data types in this discussion.

Understanding these data types is crucial because they form the building blocks for more complex data structures and objects in JavaScript. 

As you become more proficient with the language, you'll learn how to work with these data types and manipulate them to create powerful and dynamic applications.

## JavaScript - Numbers

In JavaScript, numbers are fundamental data types that allow you to work with numeric values. You can define numbers in various forms, including:

**Try these out in your `script.js` file!**

- **Whole Numbers**: These are non-decimal numbers like `42`, `0`, or `-7`.

- **Decimal Numbers**: These are numbers with decimal points, such as `3.14`, `0.5`, or `-123.45`.

- **Negative Numbers**: You can represent negative numbers, like `-10`, `-0.75`, or `-1000.23`.

### Numbers - Basic Arithmetic Operations

JavaScript supports common mathematical operations, including addition, subtraction, multiplication, and division. 

Here are some examples:
```javascript
console.log(3 + 4); // Addition
console.log(5 - 2); // Subtraction
console.log(5 * 10); // Multiplication
console.log(77 / 11); // Division
``` 

Additionally, you can use parentheses to control the order of operations. For example:

```javascript
console.log(77 / 11 * (7 + 3)); // Parentheses calculated first
```


<img src="./assets/intro/intro4.png" width="70%" style="border: 1px solid black">

#### Modulus Operator (%)

The `%` symbol in JavaScript is known as the modulus operator.

In JavaScript, the modulo is used to find the remainder of the division of one number by another. 

It calculates the remainder left over when one number is divided by another.

Example : `dividend % divisor`

The result of the modulo operation is the remainder, which is always a non-negative integer less than the divisor.


 For example:
```javascript
console.log(23 % 5); // This gives us 3 (remainder of 23 / 5)
console.log(15 % 4); // This gives us 3 (remainder of 15 / 4)
console.log(30 % 7); // This gives us 2 (remainder of 30 / 7)
``` 

Understanding the modulus operator is important, as it has some really cool features that you will see later on into your journey as a developer.

A couple of the ways you will use modulo early on is: 
1.  Checking for even or odd numbers: You can use `num % 2` to determine if a number is even (remainder is 0) or odd (remainder is 1).
   
2.  Wrapping around arrays or lists: Modulo is often used to ensure that an index stays within the bounds of an array or list, allowing for circular or cyclic behavior.

Practice with these basic numeric operations to solidify your understanding of JavaScript numbers.


## JavaScript - Strings

In JavaScript, strings are fundamental data types used to represent text. They are composed of individual characters (``chars``) and can be created by enclosing text within either double quotes (`" "`) or single quotes (`' '`) or backtics (`` ` ` ``). 

The characters are the building blocks of strings and can include letters, numbers, symbols, spaces, and even special characters.

The individual characters are combined into a collection which is called a `string`. Later when we learn about Arrays, we will see that strings share some characteristics of arrays.

### Creating Strings

Here are examples of creating strings:
```javascript
console.log("I love programming"); // Created with double quotes
console.log('Yogurt'); // Created with single quotes
```
**Try these out in your `script.js` file!**
 
These quotes are interchangeable for creating strings, but it's essential to maintain consistency within your codebase. 

If you start a string with double quotes, you should end it with double quotes, and the same rule applies to other quote types.

### Character Composition

For example, the string `"Hello"` is composed of the following characters:

-   `"H"`
-   `"e"`
-   `"l"`
-   `"l"`
-   `"o"`

### Escaping Characters

Sometimes, you may need to include characters within a string that have special meanings in JavaScript. In such cases, you can use backslashes to escape these characters. 

For example:
```javascript

console.log("He said, \"Buy me a sausage burrito.\""); // Using escaped double quotes

console.log('Hey guys, how\'s it going?'); // Using an escaped single quote

``` 

Escape characters in JavaScript are special characters that are used to insert characters that are illegal in a string, control characters, or special symbols that cannot be typed directly.

An escape character is a backslash `\` followed by the character you want to insert. Here are some common escape characters:

- `\'` : Single quote
- `\"` : Double quote
- `\\` : Backslash
- `\n` : New line
- `\r` : Carriage return
- `\t` : Tab
- `\b` : Backspace
- `\f` : Form feed

### String Concatenation

String concatenation is an operation allowing you to combine multiple strings into a single, longer string. 

This is achieved by using the `+` operator. Here are some examples:

```javascript
console.log("How's it" + " going guys?"); // Concatenating two strings

console.log("Barbra " + "Streisand"); // Combining two names

console.log("She is " + "81" + " years old."); // Mixing strings and numbers
``` 

Additionally, JavaScript introduced a more modern and convenient way to create strings using **template literals**.

### Template Literals

Template literals are enclosed in backticks (`` ` ` ``) and allow you to embed variables and expressions directly within the string. They offer a more readable and versatile way to construct strings:


```javascript
const name = "John";
const age = 30;

const message = `My name is ${name}, and I am ${age} years old.`;

console.log(message) //Pass the value of message 
``` 
**Try these out in your `script.js` file!**

Template literals make it easier to include variables and expressions in your strings, enhancing code readability and maintainability.

Understanding how strings are composed of characters, how to escape special characters, and leveraging template literals for more dynamic string construction are essential aspects of effective text processing in JavaScript.


## JavaScript - Undefined

When you declare a variable and not initialize it, you have created a placeholder variable in the memory of your browser without any information in it. For example,

```javascript
var firstName;
```
or
```javascript
var firstName = undefined;
```

Here, the data type of the variable is set to be `undefined`. Undefined is one of the JavaScript primitive types. It is like creating a container but not putting anything inside of it yet.

## JavaScript - Null

On the other hand, `null` is a deliberate assignment to indicate that a variable contains no value or that it points to no object or address in memory. It's used when you want to explicitly say that a variable should have no value. It is not absent of value. It has the value of `null`.


Here's an example:
```javascript
let name = null; // Assign the value 'null' to the variable 'name' 
console.log(name); // Output: null
``` 

In this example, we have intentionally assigned the value `null` to the variable `name`, indicating that the variable has no meaningful value at this point.

It's a way of saying, "I want this variable to be null."

<hr>

### Determining Datatypes

In JavaScript, you can use the `typeof` operator to determine the data type of a value. It returns a string indicating the type of the operand (the variable you are testing).

For example, before concatenating two variables, you might wish to ensure that both are `strings`.

Here's an example:

```javascript
let a = 5;
console.log(typeof a); // Output: "number"

let b = "Hello";
console.log(typeof b); // Output: "string"

let c = true;
console.log(typeof c); // Output: "boolean"

let d = {};
console.log(typeof d); // Output: "object"

let e = [];
console.log(typeof e); // Output: "object"

let f = null;
console.log(typeof f); // Output: "object"

let g;
console.log(typeof g); // Output: "undefined"

let h = function() {};
console.log(typeof h); // Output: "function"
```

In this example, the `typeof` operator is used to determine the data type of various values. Note that `typeof` returns "object" for arrays and null, even though they are technically different types.


### Undefined ~vs~ Null

#### Key Differences:
1.  **Initialization:**
    -   `undefined`: It occurs when a variable is declared but not initialized. May be initialized with `undefined` data type.
    -   `null`: It is an intentional assignment to indicate the absence of a value. Assignment is an operation by which we are copying a value into a variable. 
  
2.  **Use Cases:**
    -   `undefined`: Typically, it indicates that a variable hasn't been assigned a value yet.
    -   `null`: It is often used when you want to explicitly state that a variable should have no value or that an object doesn't exist.
3.  **Type:**
    -   `undefined` is a type itself, representing the absence of a value.
    -   `typeof null` returns an object. Weird, eh??

**Struggling still understanding the difference between `undefined` vs` null`?**

[Explanations about `null` and `undefined` on Stackoverflow](https://stackoverflow.com/questions/5076944/what-is-the-difference-between-null-and-undefined-in-javascript).


## JavaScript  - Booleans: True or False

In JavaScript, Booleans are a fundamental data type that represents one of two values: `true` or `false`. 

Booleans are used to express the truth or falsity of a condition, making them essential for decision-making and control flow in your code. 

Think of them as binary switches or a light switch, where `true` can be likened to "on" (1), and `false` to "off" (0).  They are NOT the strings `'true'` and `'false'`. 

**Example of Booleans:**

Here's how Booleans are used in JavaScript:

```javascript
let isLoggedIn = true; // user is logged in
let paymentSuccesful = false; // payment not successful
let lakeFull = false; // lake is not full
```

**Binary Nature of Booleans:**

Booleans are inherently binary, just like a light switch that can be either on (1) or off (0). In JavaScript, they serve as the basis for conditional statements, loops, and other decision-making processes.

For example, you might use a Boolean condition in an `if` statement:
(We will learn about if statements coming in control flows)

```javascript
if (isAlive) {
    // Execute this code if 'isAlive' is true (1)
} else {
    // Execute this code if 'isAlive' is false (0)
}
``` 

This demonstrates how Booleans are at the core of controlling the flow of your program. 

They help you make choices and execute specific code blocks based on whether a condition is `true` or `false`.
