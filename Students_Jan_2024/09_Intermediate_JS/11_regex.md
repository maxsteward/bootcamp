[Back to goals](./00_goals.md)

## Regular Expressions (Regex)

### Short Introduction

In JavaScript, a regular expression (regex) is an object that describes a pattern of characters. Regular expressions are used to perform pattern-matching and "search-and-replace" functions on text. 

The logic behind regular expressions may be recreated using javascript or other programming language based loops, but regular expressions provide a more concise, portable and elegant solution.

Here's a simple example:

```javascript
let regex = /hola/;
let myString = 'hola, que tal?';
let result = regex.test(myString);  // returns true
```

In this example, `/hola/` creates a regular expression object that matches the string "hola". The `test` method is a Regex object method that is used to test if the regular expression matches the string. In this case, it returns `true` because "hola" is found in the string.

Regular expressions can be much more complex and can include special characters to match a wider variety of patterns. For example, `\d` matches any digit, `.` matches any single character, `*` matches zero or more of the preceding element, and so on.

### Where can I use Regular Expressions?

Regex is available in slightly different implementations within most programming languages, operating systems, and databases. For example, you can use regular expressions in

- JavaScript, 
- Java, 
- Perl
- Python, etc.

and databases like 

- PostgreSQL
- MongoDB

and text editors like
- VS Code
- Sublime Text
- NotePad++

and many command line tools like
- findstr (cmd)
- grep
- sed/awk etc.


### Creating a Regular Expression

There are two ways to create a regular expression in JavaScript:

1. Using a **regular expression literal**, which consists of a pattern enclosed between slashes, as follows:

  ```javascript
   let regex = /pattern/;
  ```

2. Calling the **constructor function** of the RegExp object, as follows:

  ```javascript
    let regex = new RegExp('pattern');
  ```

### Regular Expression Patterns

A regular expression pattern is composed of simple characters, such as `/abc/`, or a combination of simple and special characters, such as `/ab*c/` or `/Chapter (\d+)\.\d*/`. The last example includes parentheses, which are used as a memory device. The match made with this part of the pattern is remembered for later use.

### Regular Expression Methods

Regular expression objects have a number of methods. The most commonly used ones are:

- `test`: Tests whether the regular expression matches the string. Returns `true` or `false`.

- `exec`: Tests for a match in a string. Returns an array of information or `null` on a mismatch.

  Example:

  ```javascript
  let regex = /hola/;
  let myString = 'hola, que tal?';
  let result = regex.exec(myString);  
  // returns [ 
  //   'hola', 
  //    index: 0, 
  //    input: 'hola, que tal?', 
  //    groups: undefined 
  // ]
  ```

- `match`: (String method) : Tests for a match in a string. Returns an array of information or `null` on a mismatch.

- `search`: (String method) : It tests for a match in a string. Returns the index of the match, or `-1` if the search fails.

  Example - positive case:
  ```js
  let regex = /hola/;
  let myString = 'hola, que tal?';
  let result = myString.search(regex);

  console.log(result);  // outputs: 0
  ```
  Example - negative case:
  ```js
  let regex2 = /hello/;
  let myString2 = 'hola, que tal?';
  let result2 = myString.search(regex);

  console.log(result2);  // outputs: -1
  ```


- `replace`: (String method) : Executes a search for a match in a string, and replaces the matched substring with a replacement substring.

  Example:
  ```js
  let regex = /hola/g;
  let myString = 'hola, hola, que tal?';
  let result = myString.replace(regex, 'hello');

  console.log(result);  // outputs: 'hello, hello, que tal?'
  ```

- `split`: (String method) : Uses a regular expression or a fixed string to break a string into an array of substrings.

  Example:
  ```js
  let regex = /, /;
  let myString = 'apple, banana, cherry';
  let result = myString.split(regex);

  console.log(result);  // outputs: ['apple', 'banana', 'cherry']
  ```

### Regular Expression Modifiers

Modifiers are used to perform case-insensitive and global searches.

| Modifier | Description |
| --- | --- |
| `i` | Perform case-insensitive matching |
| `g` | Perform a global match (find all matches rather than stopping after the first match) |
| `m` | Perform multiline matching |

### Regular Expression Patterns

| Pattern | Description |
| --- | --- |
| `[abc]` | Find any character between the brackets |
| `[^abc]` | Find any character NOT between the brackets |
| `[0-9]` | Find any digit from 0 to 9 |
| `[a-z]` | Find any character from lowercase a to lowercase z |
| `[A-Z]` | Find any character from uppercase A to uppercase Z |
| `[A-z]` | Find any character from uppercase A to lowercase z |
| `[adgk]` | Find any character in the given set |
| `[^adgk]` | Find any character NOT in the given set |
| `red|blue|green` | Find any of the alternatives specified |
| `.` | Find a single character, except newline or line terminator |
| `\w` | Find a word character |
| `\W` | Find a non-word character |
| `\d` | Find a digit |
| `\D` | Find a non-digit character |
| `\s` | Find a whitespace character |
| `\S` | Find a non-whitespace character |
| `\b` | Find a match at the beginning/end of a word, beginning like this: `\bHI`, end like this: `HI\b` |
| `\B` | Find a match, but not at the beginning/end of a word |
| `\0` | Find a NUL character |
| `\n` | Find a new line character |
| `\f` | Find a form feed character |
| `\r` | Find a carriage return character |
| `\t` | Find a tab character |
| `\v` | Find a vertical tab character |
| `\xxx` | Find the character specified by an octal number xxx |
| `\xdd` | Find the character specified by a hexadecimal number dd |
| `\uxxxx` | Find the Unicode character specified by a hexadecimal number xxxx |


### Regular Expression Quantifiers

| Quantifier | Description |
| --- | --- |
| `n+` | Matches any string that contains at least one `n` |
| `n*` | Matches any string that contains zero or more occurrences of `n` |
| `n?` | Matches any string that contains zero or one occurrences of `n` |
| `n{X}` | Matches any string that contains a sequence of `X` `n`'s |
| `n{X,Y}` | Matches any string that contains a sequence of `X` to `Y` `n`'s |
| `n{X,}` | Matches any string that contains a sequence of at least `X` `n`'s |
| `n$` | Matches any string with `n` at the end of it |
| `^n` | Matches any string with `n` at the beginning of it |
| `?=n` | Matches any string that is followed by a specific string `n` |
| `?!n` | Matches any string that is not followed by a specific string `n` |

### Regular Expression Examples

| Example | Description |
| --- | --- |
| `/\d/` | Matches any string that contains a digit |
| `/\d+/` | Matches any string that contains one or more digits |
| `/\d{2}/` | Matches any string that contains two digits |
| `/\d{2,4}/` | Matches any string that contains two to four digits |
| `/\d{2,}/` | Matches any string that contains at least two digits |
| `/^\d{2,}$/` | Matches any string that contains at least two digits and nothing else |
| `/^\d{2,}$/` | Matches any string that contains at least two digits and nothing else |
| `/^\d{2,}$/` | Matches any string that contains at least two digits and nothing else |
| `/^\d{2,}$/` | Matches any string that contains at least two digits and nothing else |
| `/^\d{2,}$/` | Matches any string that contains at least two digits and nothing else |
| `/^\d{2,}$/` | Matches any string that contains at least two digits and nothing else |
| `/^\d{2,}$/` | Matches any string that contains at least two digits and nothing else |
| `/^\d{2,}$/` | Matches any string that contains at least two digits and nothing else |
| `/^\d{2,}$/` | Matches any string that contains at least two digits and nothing else |

### Exercise 1

Write a function that takes a string and returns `true` if the string contains only digits, or `false` otherwise.

```javascript
function containsOnlyDigits(str) {
  // your code here
}

console.log(containsOnlyDigits('123')); // true
console.log(containsOnlyDigits('abc')); // false
console.log(containsOnlyDigits('1a2b3c')); // false
```

### Exercise 2

Write a function that takes a string and returns `true` if the string contains only letters, or `false` otherwise.

```javascript
function containsOnlyLetters(str) {
  // your code here
} 

console.log(containsOnlyLetters('abc')); // true
console.log(containsOnlyLetters('123')); // false
console.log(containsOnlyLetters('1a2b3c')); // false
```

### Exercise 3

Write a function that takes a string and returns `true` if the string contains only letters and digits, or `false` otherwise.

```javascript
function containsOnlyLettersAndDigits(str) {
  // your code here
}

console.log(containsOnlyLettersAndDigits('abc')); // true
console.log(containsOnlyLettersAndDigits('123')); // true
console.log(containsOnlyLettersAndDigits('1a2b3c')); // true
console.log(containsOnlyLettersAndDigits('1a2b3c!')); // false
```

### Resources

1. [MDN - Regular Expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions)

1. [Regular Expressions 101](https://regex101.com/): An online interactive tool to learn, build, and test regular expressions. It provides a regular expression tester, debugger, and a reference.

1. [RegExr](https://regexr.com/): An online tool to learn, build, and test regular expressions. It provides explanations for your regular expression.

1. [The Net Ninja - Regular Expressions Tutorial](https://www.youtube.com/playlist?list=PL4cUxeGkcC9g6m_6Sld9Q4jzqdqHd2HiD): A YouTube playlist that covers regular expressions in detail.

1. [FreeCodeCamp - Regular Expressions](https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/regular-expressions/): A part of FreeCodeCamp's JavaScript Algorithms and Data Structures Certification.

1. [Eloquent JavaScript - Regular Expressions Chapter](https://eloquentjavascript.net/09_regexp.html): A chapter from the Eloquent JavaScript book dedicated to regular expressions.

Remember, regular expressions can be quite complex, so take your time to understand the basics before moving on to more advanced topics.



### Solutions:

```javascript
function containsOnlyDigits(str) {
  return /^\d+$/.test(str);
}

function containsOnlyLetters(str) {
  return /^[a-zA-Z]+$/.test(str);
}

function containsOnlyLettersAndDigits(str) {
  return /^[a-zA-Z0-9]+$/.test(str);
}
```

---
---
