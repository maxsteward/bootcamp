[Back to goals](./00_goals.md)

## Types of Data

In JavaScript we have 2 data type categories:

#### 1. Value Types, also known as Primitive Types

1. String
1. Number
1. Boolean
1. Symbol
1. BigInt
1. undefined
1. null    

#### 2. Reference Types also known as Object Types

1. Object
1. Array
1. Function

Remember that in JavaScript, all reference types are objects.  However the primitive types are not objects.

How do these types behave differently? Let's take a look at the following code:

```js
let x = 10;
let y = x;

x = 20;

console.log(y); // 10
```

Here we observe that changing the value of `x` does not affect the value of `y`.  This is because `x` and `y` are value types. As value types they are independant of each other.  When we assign `y = x`, we are copying the value of `x` into `y`.  So `y` is a copy of `x`, and independent of `x`.

The following diagram illustrates this:

![Value Types](./assets/value_types.png)  

Now let's look at the following code:

```js
let x = { value: 10 };
let y = x;

x.value = 20;

console.log(y); // { value: 20 }
```

Here we observe that changing the value of `x` does affect the value of `y`.  This is because `x` and `y` are reference types. As reference types they are not independant of each other.  When we assign `y = x`, we are copying the reference of `x` into `y`.  So `y` is a reference to `x`, and not a copy of `x`.  So when we change the value of `x`, we are changing the value of `y` as well.

##### What's a reference?

A reference is a pointer to a location in memory where the object is stored.  The following diagram illustrates this:

![Reference Types](./assets/reference_types.png)

#### Conclusion

So, in JavaScript when we copy (or pass) a value type, we are copying the value itself.  When we copy (or pass) a reference type, we are copying the reference to the object in memory.

#### Exercise 1

In order to fully comprehend the difference between value types and reference types, let's do the following exercise:

```js
let school_a = { name: 'ACC', city: 'Austin' };
let school_b = { name: 'ACC', city: 'Austin' };

console.log(school_a === school_b); // what would this print?
```

Can you try and explain why this is the case?

#### Exercise 2

Read the following code. Now please try to predict what the output would be, where the comment asks "what would this print?".  Then run the code and check your answer.

```js

let arr1 = [1, 2, 3];
let arr2 = arr1; // arr2 is a reference to arr1

console.log(arr1); // prints: [1, 2, 3]
console.log(arr2); // prints: [1, 2, 3]

arr1.push(4);

console.log(arr1); // prints: [1, 2, 3, 4]
console.log(arr2); // what would this print?

arr2 = [...arr1]; // arr2 is now a copy of arr1

arr1.push(5);

console.log(arr1); // prints: [1, 2, 3, 4, 5]
console.log(arr2); // what would this print?
```

#### Exercise 3

Please carefully read the following code and guess the questions asked in comments. Then run the code and check your answers.

```js
let balance = 10;

function bump(balance) {
  balance++;
}

bump(balance);
console.log(balance); // what would this print?
```

Explanation: 

In the above code, we are passing the value of `balance` to the function `bump`.  So the function `bump` is receiving a copy of the value of `balance`. Remember it is copied by value.  

So when we increment the value of `balance` inside the function `bump`, we are incrementing the copy of the value of `balance`, and not the value of `balance` itself.  The variable `balance` inside the function `bump` is a local variable and not the same as the variable `balance` outside the function `bump`.

So the value of `balance` remains unchanged.

Now look at the same code, but with a slight change. Now we shall pass in an object instead of a value.

```js
let balance = { val: 10 };

function bump(balance) {
  balance.val++;
}

bump(balance);
console.log(balance); // what would this print?

```

Explanation:

You may notice that this time we passed an object inside the function `bump`.  So the function `bump` is receiving a copy of the reference to the object `balance`. Remember it is copied by reference.

Hence the value within the object `balance` is incremented, and the value of `balance` is changed.

---
---