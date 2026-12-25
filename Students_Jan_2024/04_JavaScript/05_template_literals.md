[Back to goals](./00_goals.md)

#  JavaScript - Template Literals

Template literals, introduced in ECMAScript 6 (ES6), allow you to create strings with embedded expressions in a more readable and convenient way. 

They are enclosed in backticks (`) instead of single or double quotes. Template literals are often used for string interpolation and multiline strings.

Template literal provide a more concise and readable way to work with strings, especially when you need to include variables or complex expressions within your strings.

You have seen some examples so far that have used template literals...

```javascript
const name = "John"; 
const age = 30; 

// Hard to read, and build
const message = "My name is " + name + " and I am " + age + " years old.";

// Easier to read, cleaner
const message2 = `My name is ${name} and I am ${age} years old.`;


```

### Basic Usage

To create a template literal, wrap your string in backticks (``) and use `${}` to embed expressions within the string.

### Multiline Strings

Template literals make it easy to create multiline strings without the need for concatenation or line breaks.

```javascript
const multilineString = `
  This is a
  multiline string.
`;

console.log(multilineString);
/*
Output:
  This is a
  multiline string.
*/
```

### Expression Evaluation

You can embed not only variables but also expressions within template literals.

```javascript
const x = 10;
const y = 5;

const sum = `The sum of ${x} and ${y} is ${x + y}.`;//Note we are adding x and y here

console.log(sum); // Output: The sum of 10 and 5 is 15.
```
### Escaping Backticks

If you need to include a backtick (``) within a template literal, you can escape it using a backslash (`\`).

```javascript
const withBacktick = `Use the backtick (\`) carefully.`;

console.log(withBacktick); // Output: Use the backtick (`) carefully.
```
## Conclusion

In conclusion, template literals in JavaScript provide a convenient way to intrapolate variable data into fixed strings. 

They use backticks (\` \`) to enclose strings and allow you to easily embed variables and expressions within the string using `${}`. This results in cleaner and more maintainable code compared to traditional string concatenation with `+` .


