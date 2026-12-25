[Back to goals](./00_goals.md)

# JavaScript - Variables

 In JavaScript, variables are essential for storing and manipulating data. 

They act as containers for values, allowing you to work with different types of data like numbers, text, and more.

Variables serve as labeled containers for data.

The term "variables" is used because the stored information can fluctuate or assume different values. Think of variables in a way similar to what you encountered in high school Algebra.

 We will cover the basics of JavaScript variables, including how to declare, assign, and use them effectively.
 
## 1. Introduction to Variables 

Variables are named storage locations in your JavaScript code. 

They allow you to store and retrieve data for various purposes, making your code more dynamic and flexible. 

In JavaScript, variables can hold different data types, such as numbers, strings, and objects. 

## 2. Variable Declaration in JavaScript

In JavaScript, you have the flexibility to declare variables using three distinct keywords.

 Each keyword has its own set of characteristics and use cases:

-   **`var`**: This keyword has a historical legacy in JavaScript, but it comes with certain quirks and is not considered best practice in modern JavaScript.

	 An example of declaring a variable using `var`:

    ```javascript
    var count = 5; // Variable declaration using var
    ``` 
    
-   **`let`**: Introduced in ECMAScript 2015 (ES6), `let` provides block-scoped variables, which are more predictable and recommended in contemporary JavaScript.

	 An example of declaring a variable using `let`:
   
    ```javascript
    let age = 30; // Variable declaration using let
    ``` 
    
-   **`const`**: Also introduced in ES6, `const` is used for constants. Once you assign a value to a `const` variable, its value cannot be reassigned, making it suitable for unchanging values.

	 An example of declaring a constant variable using `const`:
    
    ```javascript
    const pi = 3.14; // Constant variable declaration using const
    ``` 
    
<hr>

 Why does the console say "undefined" even when I type the correct value?

<img  src="./assets/intro/intro3.png"  width="50%">


JavaScript statements, like declaring a variable or creating a function, do not return anything, and the browser tries to automatically return a value from any code run in the browser- so it returns undefined by default. In any case, don't worry too much about it for now.

<hr>

### **Best Practices**

 The best convention in modern JavaScript is to primarily use `const` for variables when you don't intend to reassign the value, and use `let` when the value might change over time. The use of `var` is generally discouraged due to its quirks and lack of block scope.

**Variable Naming Conventions:**

-   Variable names should start with a letter (a-z or A-Z) or an underscore (_).
-   Subsequent characters can include letters, numbers, or underscores.
-   Variable names are case-sensitive.

 Use meaningful and descriptive names for variables to improve code readability.

 Try to stay away from `let x = 5` or `let n = "Hello World!"`

Please note that variables cannot use reserved keywords (e.g., 'true' cannot be used as a variable name). 

Think of variables as memory locations on your computer, where using something like 'dog' is more understandable than a cryptic hexadecimal representation, such as '45f4f34fdx0'.

You can choose from different naming conventions for variables. Some common options include:

1.  `PascalCase:` Use capital letters at the beginning of each word, like IsHighest, FirstName, AgeRequirement, IsFalse.
2.  `camelCase`: Start with a lowercase letter and capitalize the first letter of subsequent words, such as isHighest, firstName, ageRequirement, isFalse.
3.  `snake_case`: Separate words with underscores and typically use uppercase letters for constants or booleans, like is_highest, FIRST_NAME, age_requirement, IS_false.
    

Consistency in your naming convention within your codebase is crucial for readability and maintainability.

Here are some examples following the best conventions:
```javascript
const maxSignInAttempts = 3; // A constant variable for maximum attempts

let userName = "John"; // A variable that might change, declared using let
```
By following these conventions, your code will be more robust and easier to maintain.

## JavaScript - Assignment
When we use the term assignment, we are saying something is assigned the value of something.

Common uses include:

```javascript 
let color = "green"; // String
let age = 22; // Number
let drinkingAge = false; // Boolean

// Example of concatenation and assignment
let data = "George is " + age + " and has a " + color + " car.";
```

### JavaScript Exercise

Go ahead and create these variables in your `script.js`:

```javascript
// We can store the data types we've seen so far
let name = "Gary";
let age = 27;
let isSmart = false;

// We can call the stored data by calling the variable name 

console.log(`${name} what do you think you're doing?`)
console.log(`You're making this very awesome ${name}`);
 
// We can do addition
console.log(age + 3); 
console.log(age - 5); 

// We can update variables 
name = "Jimmy"; 
console.log(`You're making this very awesome ${name}`);

```

## Conclusion

JavaScript variables are the bedrock of dynamic and adaptable coding. They function as containers for various data types, mirroring the versatility of algebraic variables.

In our journey, we unraveled the complexities of variable declaration and assignment, introducing var, let, and const, where the latter two have become favored choices in modern JavaScript.

Emphasis was placed on best practices and naming conventions, enhancing code clarity. Variables were likened to memory locations with meaningful names following PascalCase, camelCase, or snake_case.

In conclusion, JavaScript variables and best practices are essential companions on the journey to becoming a skilled developer. Armed with this knowledge, you're well-prepared to craft efficient and robust code, establishing a firm foundation for your programming endeavors.











