[Back to goals](./00_goals.md)

# JavaScript - Arrays

JavaScript arrays are a very useful data structure that plays a crucial role in web development and programming.

In this section, we will explore why arrays are important, common array methods, chaining of methods, and their versatility for storing data.

## What are Arrays?

In JavaScript, arrays are list-like objects used to store ordered collections of data. Each item in an array has an index, starting from 0, and can be accessed using that index.

Arrays can store any type of data including numbers, strings, objects, functions, and even other arrays. This makes them very versatile for storing data.

Here's an example of a JavaScript array:

```javascript
let mentors = ['Jon', 'Britt', 'Monica'];
console.log(mentors[0]); // Output: 'Jon'
```

In this example, `mentors` is an array that contains three strings. The `console.log(mentors[0]);` statement prints the first element of the array, which is 'Jon'.


## Why JavaScript Arrays are Important

Arrays are essential in programming for various reasons:

1.  **Ordered Collection:** Arrays are used to store multiple values in an ordered sequence, which means each item has an index or position in the array.
    
2.  **Versatility:** They can hold a mix of data types, including numbers, strings, objects, functions, and even other arrays.
    
3.  **Iterability:** Arrays provide a straightforward way to access and manipulate their elements, making it easy to perform tasks like sorting, searching, and filtering.
    
4.  **Memory Efficiency:** Arrays are memory-efficient because they allow you to store and access a large number of elements using a single variable.


## Arrays - how to access the data within them?

Arrays use a zero-based index system, which means that the index of the first element is 0, the second element is 1, and so on. 

Remember that array indices start at 0. If you try to access an index that doesn't exist in the array, you'll get `undefined` as the result. Ensure that the index you're trying to access is within the bounds of the array to avoid errors.

```javascript 
// Creating an empty array  
const emptyArray = []; 

// Creating an array of strings  
const fruits = ['apple', 'banana', 'cherry'];

// Get the length of an array
console.log(fruits.lengths) //3

// Accesses the first element of the 'fruits' array, which is 'apple' 
console.log(fruits[0]); 
 
// Creating an array of numbers 
const numbers = [1, 2, 3, 4, 5];

// Accesses the third element of the 'numbers' array
console.log(numbers[2]);

// Array of mixed data types
const data = ["Wind", 5, "SW", 98, { city: "Austin", state: "Texas"}, [1, 2, 3], "October"]

```

<img src="./assets/arrays/array1.png" width="80%">


## Array Methods

JavaScript arrays come with a wide range of built-in methods that allow you to manipulate and transform data. Just like how we had methods for working with Strings and Numbers. 

We will use these methods to manipulate data that we get from third parties like Nasa, Weather, Video Games, Movies etc....

Here are a few methods to explore, there are many methods that you will learn and master over time. 

## Array length property:

-   You can use the `length` property of an array to get the number of elements in the array.

Example:

```javascript 
let pets = ["Tater", "Gooby", "Scooby", "Tony", "Riggs"];

let numberOfPets = pets.length; // 5
``` 

## Getting the Last Element of an Array:

To get the last element of an array, you can use the `length` property along with indexing. Since array indexes are zero-based, you can access the last element using `array[array.length - 1]`.

Example:
```javascript
let pets = ["Tater", "Gooby", "Scooby", "Tony", "Riggs"];

let lastPet = pets[pets.length - 1]; // "Riggs"
``` 

## `toString()` Method:

The `toString()` method converts an array to a string of (comma-separated) array values. This method does not change the original array.

Example:

```javascript
let pets = ["Tater", "Gooby", "Scooby", "Tony", "Riggs"];

let petString = pets.toString(); // "Tater, Gooby, Scooby, Tony, Riggs"
```

## `join()` Method:

The `join()` method joins all array elements into a string, allowing you to specify the separator. This method does not change the original array.

Example:

```javascript 
let pets = ["Tater", "Gooby", "Scooby", "Tony", "Riggs"];

let joinedString = pets.join(" * "); // "Tater * Gooby * Scooby * Tony * Riggs"
```

## `indexOf()` Method:

The `indexOf()` method searches the array for the specified item and returns its (index) position. It returns -1 if the item is not found. You may specify a starting position for the search with the optional `fromIndex` parameter.

Example:

```javascript
let fruits = ["Banana", "Orange", "Apple", "Tangerine"];

let appleIndex = fruits.indexOf("Apple"); // 2

let mangoIndex = fruits.indexOf("Mango"); // -1 (DOES NOT EXIST)

let appleIndexFromStart = fruits.indexOf("Apple", 1); // 2

let appleIndexFrom4 = fruits.indexOf("Apple", 4); // -1 (NOT EXIST - search started at index 4)
```


## `push()` and `pop()` Methods:

`push()` adds elements to the end and `pop()` removes elements from the end of the array.

Example: 

 ```javascript 
const fruits = ['apple', 'banana'];

fruits.push('cherry');

console.log(fruits); // ['apple', 'banana', 'cherry']
    
```

Example:

 ```javascript
const fruits = ['apple', 'banana', 'cherry'];

const removedFruit = fruits.pop();

console.log(removedFruit); // 'cherry'
console.log(fruits); // ['apple', 'banana']

```

## `unshift()` and `shift()` Methods:

`unshift()`: adds elements to the beginning of an array.

Example:

```javascript
const fruits = ['banana', 'cherry'];

fruits.unshift('apple');
console.log(fruits); // ['apple', 'banana', 'cherry']
``` 

`shift()`: Remove and return the first element of an array.

Example:

```javascript
const fruits = ['apple', 'banana', 'cherry'];

const removedFruit = fruits.shift();

console.log(removedFruit); // 'apple'
console.log(fruits); // ['banana', 'cherry']
```

## `concat()` Method:

`concat()`: Combine two or more arrays into a new array.

Example:

```javascript
const arr1 = [1, 2];
const arr2 = [3, 4];

const combinedArray = arr1.concat(arr2);

console.log(combinedArray); // [1, 2, 3, 4]
```

## `slice()` Method:

`slice()`: Extract a portion of an array and return it as a new array.

Example:

```javascript
const fruits = ['apple', 'banana', 'cherry', 'date'];

const slicedArray = fruits.slice(1, 3);

console.log(slicedArray); // ['banana', 'cherry']
```

## `map()` Method:

This is an iterator method that returns a new array containing the results of applying a function to each element in the original array.

Example:

```javascript
const numbers = [1, 2, 3, 4];

const doubledNumbers = numbers.map((num) => num * 2);

console.log(doubledNumbers); // [2, 4, 6, 8]
```

## `filter()` Method:

This is an iterator method that returns a new array containing only the elements that satisfy a certain condition.

Example:

```js
const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter((num) => num % 2 === 0);

console.log(evenNumbers); // [2, 4, 6]
```

## Chaining 

Chaining in JavaScript refers to the practice of combining multiple method calls on an object or value. 

When you chain methods together, the result of one method becomes the input for the next method. 

This allows you to perform a series of operations on a value in a more concise and readable manner.

In the context of arrays, chaining is commonly used with array methods to process and transform data efficiently. 

You can chain multiple array methods together to create a sequence of operations that are applied to the array elements one after another.

Example:

```javascript
let pets = ["Tater", "Gooby", "Scooby", "Tony", "Riggs"];

// Chaining array methods to transform the array
let result = pets
  .filter(pet => pet.length > 4) // Filter out names with length <= 4
  .map(pet => pet.toUpperCase()) // Convert remaining names to uppercase
  .sort(); // Sort the names alphabetically

console.log(result); // [ 'GOOBY', 'RIGGS', 'SCOOBY', 'TATER' ]
```

In this example, we're performing the following operations in a chained manner:

1.  `.filter()`: Filters out names with a length less than or equal to 4 characters.
1.  `.map()`: Converts the remaining names to uppercase.
1.  `.sort()`: Sorts the names alphabetically.

The `pets` array goes through each of these methods sequentially, and the result is an array containing the filtered, uppercase, and sorted names.

Chaining is a powerful technique for processing data because it allows you to write more concise and readable code while performing complex operations on arrays and other objects. It's particularly useful when working with arrays and data transformation.

---
---