[Back to goals](./00_goals.md)

#  Javascript - Properties & Methods 

### What Are JavaScript Methods?

In JavaScript, a method is a function which is built-in to different data type, that can be performed on any variable of that type. We use methods to manipulate and work with data in various ways.

These methods are like pre-packaged functions that allow us to utilize pre-built solutions instead of reinventing the wheel. They provide us with a set of tools that we can use to perform common actions on data without the need to create these tools from scratch.

In JS, these are pre-loaded on each variable. For example all String methods are available with each string. For example, we can call properties and methods as follows:

- Property:  `myString.property`
- Method: `myString.method()`

Note that properties are not followeed by parentheses e.g. `()`, whereas methods are.

### What are properties and how are they different?

Normally, a property is a characteristic of the data, an object or a function, that often describe that data, object or function. For example, a string has a length property, an array has a length property, a function has a name property, etc.

---

#### Exercise:

Let's explore some common examples of properties and methods associated with basic data types such as **strings** and **numbers**.

Under your `javascript` folder create a folder called `methods`. Create a `index.html` and `script.js` in it. Make sure the files are linked properly, open the `index.html` using live/five server. Follow along with these examples and see the output in the browser devtools console.

## Strings

#### 1. `length` property

The `length` is a property. It tells us how many characters are in a string.

```javascript 
const myString = "Hello, World!";
console.log(myString.length) // 13
```

#### 2. `toUpperCase()` and `toLowerCase()` Methods

These two methods change the case of the characters in a string.

```javascript
const myString = "Hello, World!";

const upperCase = myString.toUpperCase();
console.log(upperCase)  // "HELLO, WORLD!"

const lowerCase = myString.toLowerCase(); 
console.log(lowerCase) // "hello, world!"
```

#### 3. `charAt(index)`

Returns the character at the specified index. Remember that the index starts at 0.

```javascript
const str = "Hello, World!";
console.log(str.charAt(4)); // Output: "o" the 5th char
```

#### 4. `substring(start, end)`

Extracts a portion of a string between `start` and `end` (end index is exclusive ... that means it is not included in the substring).

```javascript 
const str = "Hello, World!";
console.log(str.substring(0, 5)); // Output: "Hello"
```


#### 5. `replace(old, new)`

Replaces the first occurrence of `old` with `new` in a string.

```javascript
const str = "Hello, World!";
const newStr = str.replace("Hello", "Hi");
console.log(newStr); // Output: "Hi, World!"
```

#### 6. `trim()`

Removes leading and trailing white spaces from a string.

```javascript
const str = "   Hello, World!   ";
const trimmedStr = str.trim();
console.log(trimmedStr); // Output: "Hello, World!"
```

#### 7. `split(separator)`

Splits a string into an array of substrings based on the specified separator.
Note: We will learn about arrays in a future lesson

```javascript
const str = "apple,banana,cherry";
const fruits = str.split(",");
console.log(fruits); // Output: ["apple", "banana", "cherry"]
```

#### 8. `indexOf(substring)` and `lastIndexOf(substring)`

Returns the index of the first or last occurrence of a substring.
 
```javascript
const text = "Mary had a little lamb, and her little lamb followed her."; 
console.log(text.indexOf("little")); // Output: 12 (index of the first occurrence of "little")  

console.log(text.lastIndexOf("little")); // Output: 39 (index of the last occurrence of "little")
```


## Number Methods

#### 1. `toFixed(digits)`

-   The `toFixed` method gives us a new number with a specific number of decimal places.

```javascript
const myNumber = 3.14159;
const rounded = myNumber.toFixed(2); // 3.14
```
 

#### 2. `toPrecision(precision)`

-   The `toPrecision` method provides a new number with a particular number of significant digits.

```javascript
const myNumber = 123.456789;
const precision = myNumber.toPrecision(4); // 123.5
```


#### 3. `parseInt(string, radix)`

parseInt will take a string and return a Number data type as long as the number portion is at the beginning of a string. 

```javascript
let example1 = parseInt("24"); // returns 24 as a Number
let example2 = parseInt("24 is a GREAT show"); // returns 24 as a Number
let example3 = parseInt("Is 24 a great show?"); // returns NaN <- Not a Number

console.log(example1, example2, example3)
```

We may also extract any number in a string that is written in different number base (radix). For example, other popular numbering systems are binary (base 2), octal (base 8), and hexadecimal (base 16). So we may run the following code:

```javascript
//here we are converting the number 101 binary to its value in base 10. 
let example1 = parseInt("101", 2); // returns 5 as a Number
let example2 = parseInt("77", 8); // returns 63 as a Number
let example3 = parseInt("2A", 16); // returns 42 as a Number
```


#### 4. `Math.abs()`

Returns the absolute value of a number.

```javascript 
console.log(Math.abs(-5)); // Output: 5
```

#### 5. `Math.floor()` and `Math.ceil()`

- Round a number down or up to the nearest integer, respectively.
- Easy way to remember (floor) is down and (ceil) is up above you

```javascript
console.log(Math.floor(3.7)); // Output: 3 Rounds Down
console.log(Math.ceil(3.2)); // Output: 4 Rounds Up
```

#### 6. `Math.min()` and `Math.max()`

- Returns the minimum and maximum of a provided set of numbers.
```javascript
console.log(Math.min(2, 4, 1, 7, 5)); // Output: 1
console.log(Math.max(2, 4, 1, 7, 5)); // Output: 7
```

#### 7. `Math.random()`

 - Generates a random number between 0 (inclusive) and 1 (exclusive).
```javascript
console.log(Math.random()); // Output: A random number between 0 and 1
```

To generate random numbers within a specific range, such as between 50 and 100, you can use the following formula:

```javascript
const min = 50;
const max = 100;
const randomNum = Math.random() * (max - min) + min;
console.log(randomNum);
```

Here's how this works:

1.  `Math.random()` gives you a random number between 0 (inclusive) and 1 (exclusive).
2.  We then multiply it by the difference between `max` and `min` (in this case, `100 - 50` which is 50). This scales the random number to the desired range.
3.  Finally, we add the `min` value to the result to ensure the random number is at least `min` and at most `max`.

So, `randomNum` will be a random number between 50 (inclusive) and 100 (exclusive).

You can use this technique to generate random numbers within any desired range by adjusting the `min` and `max` values accordingly. This is a useful tool for various applications, such as games, simulations, or random data generation.

## Conclusion 

JavaScript methods are built-in actions or operations that can be performed on specific data types. 

They provide pre-packaged solutions for manipulating and working with data, making it easier to perform common tasks without having to build these functionalities from scratch. 

We explored various string and number methods and provided examples for each.

For strings, we covered methods like `length`, `toUpperCase`, `toLowerCase`, `charAt`, `substring`, `replace`, `trim`, `split`, `indexOf`, and `lastIndexOf`. These methods enable us to work with and manipulate text data effectively.

For numbers, we discussed methods like `toFixed`, `toPrecision`, `parseInt`, `Math.abs`, `Math.floor`, `Math.ceil`, `Math.min`, `Math.max`, and `Math.random`. These methods are essential for performing mathematical operations and generating random numbers within specified ranges.

Understanding and mastering these methods is crucial for JavaScript developers, as they provide powerful tools for handling a wide range of data manipulation and mathematical operations. These tools help streamline the development process and make code more efficient.

[<= Previous - Template Literals](./05_template_literals.md)

[Proceed - Homework =>](./06h_homework.md)