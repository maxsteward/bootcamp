[Back to goals](./00_goals.md)

## JavaScript Built-in Objects

JavaScript has a number of built-in objects within the JavaScript language, that provide functionality beyond the basic language constructs. Below we will discuss some of the most common built-in objects in JavaScript in greater detail. 

Please note that you only need to remember what the high level objects are and what can they do.  You do not need to remember each property or method, nor how to use them. When needed, you may refer to this document or on the Mozilla Development Network pages by web searching for the specific object type you need.

These objects include the following:

1. **Global Objects:** These are available in all parts of your code. Some examples are:
   - [Math](#Math): Provides mathematical constants and functions.
   - [Date](#Date): Provides date and time functionality.
   - `JSON`: Provides methods for parsing and stringifying JSON data.

2. **Primitive Wrappers:** These are objects that correspond to primitive data types. They provide methods and properties that allow you to manipulate primitive data. Examples include:
   - [String](#String): Represents a string and provides methods for manipulating text.
   - [Number](#Number): Represents a numeric value and provides methods for manipulating numbers.
   - [Boolean](#Boolean): Please do not use it as it is confusing and not needed most of the time.

3. **Data Structure Objects:** These are used to store and structure data. Examples include:
   - [Array](#Array): Represents an ordered list of values.
   - [Object](#Object): Represents a collection of properties, each of which can contain any value.
   - `Map` and `Set`: These are newer additions to JavaScript that provide alternative ways to structure data.

4. **Error Objects:** These are thrown when runtime errors occur, and can also be used to create custom error types.
   - [Error](#Error): Represents a generic error.
   - `TypeError`: Represents an error when a value is not of the expected type.
   - `RangeError`: Represents an error when a value is not within a specified range.
   - `SyntaxError`: Represents an error when a value is not of the expected syntax.

5. **Other Objects:** JavaScript also includes other objects that provide various functionality. Examples include:
   - `Promise`: Represents a value that may not be available yet.
   - `RegExp`: Represents a regular expression for pattern matching within strings.


<span id="Global"></span>
## Global Objects ([Ref](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects))

#### 1. <span id="Math">Math</span>

The `Math` object in JavaScript is a built-in object that has properties and methods for mathematical constants and functions. Unlike many other global objects, `Math` is not a constructor. All properties and methods of `Math` are static and can be called by using `Math` as an object itself.

Here are some examples of `Math` properties:

- `Math.PI`: Returns the ratio of the circumference of a circle to its diameter, approximately 3.14159.

And here are some examples of `Math` methods:

- `Math.abs(x)`: Returns the absolute value of a number.
- `Math.floor(x)`: Returns the largest integer less than or equal to a number.
- `Math.ceil(x)`: Returns the smallest integer greater than or equal to a number.
- `Math.random()`: Returns a pseudo-random number between 0 and 1.
- `Math.min(...values)`: Returns the smallest of zero or more numbers.
- `Math.max(...values)`: Returns the largest of zero or more numbers.
- `Math.pow(x, y)`: Returns base to the exponent power, that is, base^exponent.
- `Math.sqrt(x)`: Returns the square root of a number.

Here's an example of using some of these:

```javascript
console.log(Math.PI); // Outputs: 3.141592653589793
console.log(Math.abs(-7)); // Outputs: 7
console.log(Math.floor(3.7)); // Outputs: 3
console.log(Math.ceil(3.2)); // Outputs: 4
console.log(Math.random()); // Outputs: a random number between 0 and 1
console.log(Math.min(0, 150, 30, 20, -8, -200)); // Outputs: -200
console.log(Math.max(0, 150, 30, 20, -8, -200)); // Outputs: 150
console.log(Math.pow(2, 3)); // Outputs: 8
console.log(Math.sqrt(64)); // Outputs: 8
```

#### 2. <span id="Date">Date</span>

The `Date` object in JavaScript is used to work with dates and times. Date objects are created with the `new Date()` constructor.

Here are some ways to create `Date` objects:

- `new Date()`: Creates a new date object with the current date and time.
- `new Date(year, month, day, hours, minutes, seconds, milliseconds)`: Creates a new date object with a specified date and time. Note: month is 0-indexed, so January is 0 and December is 11.
- `new Date(milliseconds)`: Creates a new date object as zero time plus the milliseconds.
- `new Date(date string)`: Creates a new date object from a date string.

Here are some methods of the `Date` object:

- `getDate()`: Returns the day of the month (from 1-31).
- `getDay()`: Returns the day of the week (from 0-6).
- `getFullYear()`: Returns the year.
- `getHours()`: Returns the hour (from 0-23).
- `getMinutes()`: Returns the minutes (from 0-59).
- `getSeconds()`: Returns the seconds (from 0-59).
- `getMilliseconds()`: Returns the milliseconds (from 0-999).
- `getTime()`: Returns the number of milliseconds since midnight, Jan 1, 1970.
- `setDate()`, `setFullYear()`, `setHours()`, `setMinutes()`, `setSeconds()`, `setMilliseconds()`, `setTime()`: Used to set date and time components.

Here's an example of using some of these:

```javascript
let date = new Date();

// Outputs: the current year
console.log(date.getFullYear()); 

// Outputs: the current month (0-11)
console.log(date.getMonth());

// Outputs: the current day of the month (1-31)
console.log(date.getDate());

// Outputs: the current hour (0-23)
console.log(date.getHours());

// Outputs: the current minutes (0-59)
console.log(date.getMinutes()); 

// Outputs: the current seconds (0-59)
console.log(date.getSeconds()); 

// Outputs: the current milliseconds (0-999)
console.log(date.getMilliseconds()); 

// Outputs: the number of milliseconds since midnight, Jan 1, 1970
console.log(date.getTime());
```

## <span id="Primitive">Primitive Wrappers</span> (Ref: [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String), [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number))

#### 1. <span id="String">String Object</span>

The `String` object in JavaScript is a built-in object that is a wrapper around a string primitive. It provides methods and properties to work with strings.

Here are some methods of the `String` object:

- `charAt(index)`: Returns the character at the specified index.
- `concat(string2, string3, ..., stringX)`: Joins two or more strings, and returns a new joined string.
- `includes(searchvalue, start)`: Checks whether a string contains the specified string/value.
- `indexOf(searchvalue, start)`: Returns the position of the first found occurrence of a specified value in a string.
- `slice(start, end)`: Extracts a part of a string and returns a new string.
- `split(separator, limit)`: Splits a string into an array of substrings.
- `toLowerCase()`: Converts a string to lowercase letters.
- `toUpperCase()`: Converts a string to uppercase letters.
- `trim()`: Removes whitespace from both ends of a string.

Here's an example of using some of these:

```javascript
let str = "Hello, World!";

// Get the character at the specified index
console.log(str.charAt(0)); 

// Join two or more strings, and return a new joined string
console.log(str.concat(" How are you?")); 

// Check whether a string contains the specified string/value
console.log(str.includes("World")); 

// Return the position of the first found occurrence of a specified value in a string
console.log(str.indexOf("World")); 

// Extract a part of a string and return a new string
console.log(str.slice(0, 5)); 

// Split a string into an array of substrings
console.log(str.split(",")); 

// Convert a string to lowercase letters
console.log(str.toLowerCase()); 

// Convert a string to uppercase letters
console.log(str.toUpperCase()); 

// Remove whitespace from both ends of a string
console.log("   Hello, World!   ".trim()); 
```

Note: All string methods return new values. They do not change the original string.

#### 2. <span id="Number">Number</span>

The `Number` object in JavaScript is a wrapper object allowing you to work with numerical values. A `Number` object is created using the `Number()` constructor.

Here are some properties of the `Number` object:

- `Number.MAX_VALUE`: The largest positive representable number.
- `Number.MIN_VALUE`: The smallest positive representable number.
- `Number.NaN`: Special "Not a Number" value.
- `Number.NEGATIVE_INFINITY`: Represents negative infinity.
- `Number.POSITIVE_INFINITY`: Represents positive infinity.

Here are some methods of the `Number` object:

- `Number.isFinite(value)`: Checks whether the passed value is a finite number.
- `Number.isInteger(value)`: Determines whether the passed value is an integer.
- `Number.isNaN(value)`: Determines whether the passed value is NaN.
- `Number.parseFloat(string)`: Parses a string argument and returns a floating point number.
- `Number.parseInt(string, radix)`: Parses a string argument and returns an integer of the specified radix.

Here's an example of using some of these:

```javascript
// Get the largest positive representable number
console.log(Number.MAX_VALUE); 

// Get the smallest positive representable number
console.log(Number.MIN_VALUE); 

// Get the special "Not a Number" value
console.log(Number.NaN); 

// Get the representation of negative infinity
console.log(Number.NEGATIVE_INFINITY); 

// Get the representation of positive infinity
console.log(Number.POSITIVE_INFINITY); 

// Check whether the passed value is a finite number
console.log(Number.isFinite(123)); 

// Determine whether the passed value is an integer
console.log(Number.isInteger(123)); 

// Determine whether the passed value is NaN
console.log(Number.isNaN(NaN)); 

// Parse a string argument and return a 
// floating point number
console.log(Number.parseFloat("123.45")); 

// Parse a string argument and return an integer
// of the specified radix
console.log(Number.parseInt("123", 10)); 
```


<span id="DataStructure"></span>
## Data Structure Objects

#### 1. <span id="Array">Array</span> ([Ref](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array))

The `Array` object in JavaScript is a global object that is used in the construction of arrays and the manipulation of data within them.

Here are some methods of the `Array` object:

- `push(element1, ..., elementN)`: Adds one or more elements to the end of an array, and returns the new length of the array.
- `pop()`: Removes the last element from an array and returns that element.
- `shift()`: Removes the first element from an array and returns that element.
- `unshift(element1, ..., elementN)`: Adds one or more elements to the front of an array, and returns the new length of the array.
- `join(separator)`: Joins all elements of an array into a string.
- `slice(start, end)`: Returns a shallow copy of a portion of an array.
- `splice(start, deleteCount, item1, ..., itemX)`: Changes the contents of an array by removing or replacing existing elements.
- `sort(compareFunction)`: Sorts the elements of an array in place and returns the array.
- `reverse()`: Reverses the order of the elements of an array in place.
- `filter(callback(element, index, array), thisArg)`: Creates a new array with all elements that pass the test implemented by the provided function.
- `map(callback(currentValue, index, array), thisArg)`: Creates a new array with the results of calling a provided function on every element in the calling array.

Here's an example of using some of these:

```javascript

let arr = [1, 2, 3];
let arr2 = [...arr, 4, 5];

console.log(arr2);

// Add elements to the end of an array
arr.push(6, 7); 

// Remove the last element from an array
arr.pop(); 

// Remove the first element from an array
arr.shift(); 

// Add elements to the front of an array
arr.unshift(0, 1); 

// Join all elements of an array into a string
console.log(arr.join("-")); 

// Return a shallow copy of a portion of an array
console.log(arr.slice(1, 3)); 

// Change the contents of an array by removing or 
// replacing existing elements
arr.splice(2, 0, 'a', 'b'); 

// Sort the elements of an array in place
console.log(arr.sort()); 

// Reverse the order of the elements of an array in place
console.log(arr.reverse()); 

// Create a new array with all elements that pass the 
// test implemented by the provided function
console.log(arr.filter(num => num > 2)); 

// Create a new array with the results of calling 
// a provided function on every element in the 
// calling array
console.log(arr.map(num => num * 2)); 
```

#### 2. <span id="Object">Object</span>

The `Object` object in JavaScript is a built-in object that provides a collection of properties and methods.

Here are some methods of the `Object` object:

- `Object.assign(target, ...sources)`: Copies the values of all enumerable own properties from one or more source objects to a target object.
- `Object.create(proto, [propertiesObject])`: Creates a new object, using an existing object as the prototype of the newly created object.
- `Object.keys(obj)`: Returns an array of a given object's own enumerable property names.
- `Object.values(obj)`: Returns an array of a given object's own enumerable property values.
- `Object.entries(obj)`: Returns an array of a given object's own enumerable string-keyed property [key, value] pairs.
- `Object.freeze(obj)`: Freezes an object. A frozen object can no longer be changed.
- `Object.isFrozen(obj)`: Determines if an object is frozen.
- `Object.seal(obj)`: Prevents new properties from being added to an object and marks all existing properties as non-configurable.
- `Object.isSealed(obj)`: Determines if an object is sealed.

Here's an example of using some of these:

```javascript
let obj1 = { a: 1, b: 2 };
let obj2 = { b: 3, c: 4 };

// Copy the values of all enumerable own 
// properties from one or more source objects 
// to a target object
let obj3 = Object.assign({}, obj1, obj2); 

// Create a new object, using an existing object 
// as the prototype of the newly created object
let obj4 = Object.create(obj1); 

// Get an array of a given object's own enumerable
// property names
console.log(Object.keys(obj1)); 

// Get an array of a given object's own enumerable 
// property values
console.log(Object.values(obj1)); 

// Get an array of a given object's own enumerable 
// string-keyed property [key, value] pairs
console.log(Object.entries(obj1)); 

// Freeze an object
Object.freeze(obj1); 

// Determine if an object is frozen
console.log(Object.isFrozen(obj1)); 

// Prevent new properties from being added to 
// an object and marks all existing properties
// as non-configurable
Object.seal(obj2); 

// Determine if an object is sealed
console.log(Object.isSealed(obj2)); 
```

Note 1: The `Object` object is not a constructor. You cannot use it with the `new` operator.

Note 2: All `Object` methods are static methods and can be called by using `Object` as an object itself (e.g., `Object.keys(obj)`), or by using it as a prototype object on any instance of an object (e.g., `obj.keys()`).

Note 3: A property of an object is said to be **enumerable** if it can be returned by a for...in loop, Object.keys(), or Object.values(). They are set as enumerable by default. You can make a property non-enumerable by using the `Object.defineProperty()` method.

Note 4: A **sealed object** can have its existing properties changed, but cannot have new properties added to it. A **frozen object** cannot have its existing properties changed, nor can new properties be added to it. You can make an object sealed or frozen by using the `Object.seal()` or `Object.freeze()` methods, respectively.

Reference: [Object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object)

#### 2. `Map` and `Set` Objects

The `Map` and `Set` objects are newer additions to JavaScript that provide alternative ways to structure data.

The `Map` object is a simple key/value map and can iterate its elements in insertion order. The `Set` object is a collection of unique values and can iterate its elements in insertion order.

Reference: [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map), [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)


## Other Objects

#### 1. `Promise` Object

The `Promise` object in JavaScript represents the eventual completion (or failure) of an asynchronous operation, and its resulting value.

We will discuss promises in greater detail in a later lesson.

Reference: [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)

#### 2. `RegExp` Object

The `RegExp` object in JavaScript is used for matching text with a pattern. It is used with the `exec()` and `test()` methods of the `RegExp` object, and with the `match()`, `replace()`, `search()`, and `split()` methods of the `String` object.

We will discuss regular expressions in greater detail in a [later lesson](./10_regex.md).

---
---