[Back to goals](./00_goals.md)

## Declaring Variables

Javascript provides a few juicy choices in how to declare a variable. Declaring is asking Javascript Engine (JSE) to setup the memory for the variable. The choices are `var`, `let`, and `const`.  Let's look at each of these and how they help us.

## var

In JavaScript, `var` is a keyword used to declare a variable. It has been part of JavaScript since the beginning.

Here's an example of how to use `var`:

```js
var school = "Austin Community College";
```

In this example, `var` is used to declare a variable named `school`, and the string `"Austin Community College"` is assigned to it.

There are a few important things to know about `var`:

1. **Function Scope:** Variables declared with `var` are function-scoped, not block-scoped. This means that if a variable is declared with `var` inside a function, it can be accessed anywhere within that function. But if it's declared inside a block (like an `if` statement or a loop), it can be accessed outside that block as well.

2. **Hoisting:** Variables declared with `var` are hoisted to the top of their scope. This means that they can be accessed before they're declared in the code. However, until the declaration is reached, the variable will have the value `undefined`.

3. **Re-declaration:** You can re-declare a variable that was declared with `var` without getting an error. The new declaration will simply overwrite the old one.

Side Note: In modern JavaScript, `let` and `const` are often used instead of `var` because they have block scope, which can make code easier to understand and debug. However, `var` is still used in many existing codebases and in certain situations it can still be useful.

## let 

`let` is a keyword that was introduced in ES6. It's used to declare a variable, just like `var`. Here's an example of how to use `let`:

```js
let school = "Austin Community College";
```

In this example, `let` is used to declare a variable named `school`, and the string `"Austin Community College"` is assigned to it. You would use `let` in the same situations where you would use `var`. So why use let?

There are a few important things to know about `let`:

1. **Block Scope:** Variables declared with `let` are block-scoped, not function-scoped. This means that if a variable is declared with `let` inside a block (like an `if` statement or a loop), it can only be accessed within that block. If you try to access it outside the block, you'll get an error.

2. **Hoisting:** Variables declared with `let` are NOT hoisted to the top of their scope. This means that they can't be accessed before they're declared in the code. If you try to access a variable before it's declared, you'll get an error.

Side Note: we will learn more about hoisting in the Advanced JavaScript section, later. 

## const

`const` is a keyword that was introduced in ES6. It's used to declare a variable, just like `var` and `let`. Here's an example of how to use `const`:

```js   
const school = "Austin Community College";
```

In this example, `const` is used to declare a variable named `school`, and the string `"Austin Community College"` is assigned to it. You would use `const` in the same situations where you would use `var` or `let`. So why use const?

There are a few important things to know about `const`:

1. **Block Scope:** Variables declared with `const` are block-scoped, not function-scoped, just like `let`.

2. **Hoisting:** Variables declared with `const` are NOT hoisted to the top of their scope.
<br>

3. **Re-assignment:** Variables declared with `const` cannot be re-assigned. This means that once a value is assigned to a variable with `const`, **it cannot be changed**. That is why this declaration is called `const`. If you try to re-assign a value to a variable declared with `const`, you'll get an error. For example, if you try to do this:

    ```js
    const school = "Austin Community College";
    school = "University of Texas";
    ```

    ... you will get an error that says `TypeError: Assignment to constant variable.`

4. **Re-declaration:** You cannot re-declare a variable that was declared with `const`. If you try to re-declare a variable declared with `const`, you'll get an error. For example, if you try to do this:

    ```js
    const school = "Austin Community College";
    const school = "University of Texas";
    ```

    ... you will get an error that says `SyntaxError: Identifier 'school' has already been declared`.
    <br>

5. **Initialization:** Variables declared with `const` must be initialized. This means that when you declare a variable with `const`, you must assign a value to it. If you don't, you'll get an error. For example, if you tried to do this:

    ```js
    const school;
    ```

    ... you would get an error that says `SyntaxError: Missing initializer in const declaration`.

    <br>

6. **Object Properties:** If you declare an object with `const`, you can still change the properties of that object. This is called **mutation**, which is permitted. This is because the object itself is not being re-assigned, only its properties are being changed. For example, if you do this:

    ```js
    const school = {
        name: "Austin Community College",
        location: "Austin, TX"
    };
    school.name = "University of Texas";
    ```

    ... you will NOT get an error. The object itself is not being re-assigned, only its properties are being changed.
    Note: We shall learn all about JS Objects later in this Javascript section. The same behavior applies to arrays as well. This is where you cannot reassign an array variable, but you may change the contents of the array. We will learn about Arrays a little later in this Javascript section.

---
---