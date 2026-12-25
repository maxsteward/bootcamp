[Back to goals](./00_goals.md)

# JavaScript - Operators

Programming languages are incredibly powerful because they allow us to make decisions and implement logic. In HTML and CSS, we lacked this capability, but JavaScript empowers us to control the flow of our programs. 

In this portion, we'll delve into JavaScript operators, which are crucial for decision-making and complex evaluations.

## JavaScript Booleans

In boolean logic, every statement can be either `true` or `false`. JavaScript relies heavily on booleans for decision-making. Let's explore some basic concepts and operators.

## Comparison Operators

Comparison operators are used to compare values and return a boolean result.

1.  **Equality (==)**: Checks if two values are equal.
    
	 ```javascript
	 console.log(5 == 5); // true
	console.log("hello" == "world"); // false
	``` 
    
2.  **Inequality (!=)**: Checks if two values are not equal.
    
    ```javascript
    5 != 10; // true
    "apple" != "apple"; // false
    ``` 
    
3.  **Strict Equality (===)**: Compares both **value** and **data type**.
    
    ```javascript
    5 === 5; // true
    "5" === 5; // false
    ``` 
    
4.  **Strict Inequality (!==)**: Compares both **value** and **data type**.
    
    ```javascript
    5 !== "5"; // true
    5 !== 5; // false
    ``` 
    
5.  **Greater Than (>) and Less Than (<)**: Compares if one value is greater or less than another.
    
    ```javascript
    10 > 5; // true
    5 < 2; // false
    ``` 
    
6.  **Greater Than or Equal (>=) and Less Than or Equal (<=)**: Checks if one value is greater or equal to or less than or equal to another.

    ```javascript
    5 >= 5; // true
    3 <= 2; // false
    ``` 
    
## Increment and Decrement Operators

The increment operator (++) increases a variable by 1, and the decrement operator
(--) decreases it by 1. 

**Prefix Operator**:

-   In the context of increment and decrement operators (++ and --), a prefix operator is placed before the operand.
-   When you use a prefix increment operator, the operand is incremented (or decremented) before its current value is used in an expression.
-   This means that the value of the operand is modified first, and then the updated value is used in the expression.
-   Prefix increment is denoted as `++x` for increment and `--x` for decrement.

**Postfix Operator**:

-   In contrast, a postfix operator is placed after the operand.
-   When you use a postfix increment operator, the current value of the operand is used in the expression, and then the operand is incremented (or decremented).
-   This means that the original value of the operand is used in the expression, and the update occurs after the value is used.
-   Postfix increment is denoted as `x++` for increment and `x--` for decrement.

These operators can be used in both postfix and prefix forms.

1.  **Postfix Increment (x++)**: First, use the current value of `x`, and then increment `x` by 1.
    
    ```javascript
    let x = 5;
    let y = x++; // y gets the original value of x (5), and then x is incremented
    console.log(y); // Output: 5
    console.log(x); // Output: 6
    ``` 
    
2.  **Postfix Decrement (x--)**: First, use the current value of `x`, and then decrement `x` by 1.
    
    ```javascript
    let x = 5;
    let y = x--; // y gets the original value of x (5), and then x is decremented
    console.log(y); // Output: 5
    console.log(x); // Output: 4
    ``` 
    
3.  **Prefix Increment (++x)**: First, increment `x` by 1, and then use the new value of `x`.
    
    ```javascript 
    let x = 5;
    let y = ++x; // x is incremented, and then y gets the new value of x
    console.log(y); // Output: 6
    console.log(x); // Output: 6
    ``` 
    
4.  **Prefix Decrement (--x)**: First, decrement `x` by 1, and then use the new value of `x`.

    ```javascript
    let x = 5;
    let y = --x; // x is decremented, and then y gets the new value of x
    console.log(y); // Output: 4
    console.log(x); // Output: 4
    ```

## Logical Operators

Logical operators are used to combine multiple conditions and create more complex evaluations.


Note: **Console Log the examples below through a script.js. Write you notes as comments in the code using `//`**



1.  **Logical AND (&&)**: Returns true if both conditions are true.
    
    ```javascript
    (5 > 3) && (10 < 15); // true
    (true) && (false); // false
    ``` 
    
2.  **Logical OR (||)**: Returns true if at least one condition is true.
    
    ```javascript
    (5 > 10) || (10 < 15); // true
    (false) || (false); // false
    (true) || (false); // true
    ``` 
    
3.  **Logical NOT (!)**: Negates a condition.
   
    ```javascript
    !(5 > 10); // true
    !(true); // false
    ``` 
    
## JavaScript Operator Associativity

Associativity refers to the order in which operators with the same precedence are evaluated. Most operations in JavaScript follow left-to-right associativity, meaning they are processed from left to right. 

For example, in the expression `a + b + c`, the addition operations are evaluated from left to right.

However, assignment operations, such as the `=` operator, have right-to-left associativity. 

This means that the right-hand side of the assignment is evaluated first, and then the result is assigned to the variable on the left.

### Example:

```javascript
var num = 1;
var newNum = 2;
console.log(num + newNum); // The addition is evaluated from left to right
// Result: 3
``` 

In the case of assignment, the right-hand side is computed first:


```javascript
num = newNum + num; // The right side is evaluated first
// Result: 3
console.log(num);
``` 

Associativity is also relevant when using compound assignment operators like `+=`, which is equivalent to an addition operation followed by an assignment:

```javascript
var dog = 10;
dog += 2; // Equivalent to dog = dog + 2
console.log(dog);
// Result: 12 will be stored in the variable  dog 
```

## Conclusion 

JavaScript operators are the building blocks of decision-making and logic in programming. 

They grant us the power to control program flow and manipulate data effectively.

In contrast to HTML and CSS, where such capabilities are limited, JavaScript empowers us to make informed choices and execute actions based on conditions.

Boolean logic, rooted in the concepts of true and false, forms the foundation of decision-making in JavaScript. 

With comparison operators, we can assess the equality, inequality, and relative values of different data. These operators offer a means of making informed choices based on conditions.

Furthermore, increment and decrement operators, available in both prefix and postfix forms, allow us to modify variables efficiently. By understanding the order of operations and associativity, we can manipulate data with precision, ensuring the intended results in our programs.

Logical operators provide the means to combine and evaluate complex conditions. The logical AND (&&), OR (||), and NOT ! operators help us craft intricate decision-making processes, crucial for applications requiring multiple criteria for making choices.

Lastly, the knowledge of operator precedence and associativity is essential for determining the order in which operations are executed. This understanding is fundamental in preventing unintended behavior and achieving the desired outcomes in our code.


[<= Previous - Homework](./06h_homework.md)

[Proceed - Conditionals =>](./08_conditionals.md)