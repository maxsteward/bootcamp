[Back to goals](./00_goals.md)

# Javascript - Scope

In JavaScript, "scope" is a critical concept that defines where variables and functions are accessible within your code. 

Scope determines the context in which a variable can be used and how it interacts with other parts of your program. 

There are two primary types of scope in JavaScript: 
- local scope 
- global scope

## Local Scope:

 When a variable is declared inside a function in JavaScript, it has local scope.
 This means the variable is only visible and accessible within that specific function.
 They do not exist outside the function, and  is not accessible from outside the function.

Local scope is essential for encapsulating data and ensuring that variables don't interfere with other parts of your code.

```javascript 

function myFunction() {
    var x = 10; // x has local scope within this function
    console.log(x);
}

myFunction();
console.log(x); 
// This will result in an error because x is not defined in the global scope
```
## Global Scope:

Variables declared outside of any function have global scope. 

They can be accessed and modified from anywhere in your JavaScript program, including within functions. 

However, it's important to be cautious when modifying global variables within functions to prevent unintended side effects.

```javascript

var y = 5; // y has global scope

function anotherFunction() {
    y = 15;
    console.log(y);
}

anotherFunction();
console.log(y); // The value of y has been modified globally

```

Global scope in JavaScript should be used sparingly and with caution because it can lead to naming conflicts, code unpredictability, and the potential for malicious manipulation of critical variables and functions, which could compromise the security and integrity of the code. 

While it is suitable for constants, configuration settings, or globally accessible objects, it is generally recommended to encapsulate data within local or block scopes to maintain code clarity and prevent unintended modifications.

## Block Scope: 

JavaScript also supports block scope introduced with the `let` and `const` keywords.

 Variables declared with `let` and `const` are block-scoped, meaning they are only accessible within the block in which they are defined.

```javascript
function blockScopeExample() {
    if (true) {
        let z = 20; // 'z' is block-scoped to this 'if' block
    }
    
    // The following line will result in an error because 'z' is not defined in this scope
    console.log(z);
}
```