[Back to goals](./00_goals.md)

## Javascript - Coercion

Coercion in JavaScript refers to the process of converting a value from one data type to another. This can happen implicitly (automatically by the JavaScript engine) or explicitly (forced by the programmer).

Here's an example of implicit coercion:

```javascript
let num = 5;
let str = "5";
console.log(num + str); // Output: "55"
```

In this example, JavaScript automatically converts the number `5` to a string when it's added to the string `"5"`. The result is the string `"55"`.

And here's an example of explicit coercion:

```javascript
let num = "5";
console.log(5 + Number(num)); // Output: 10 and not '55'
```

In this example, the `Number()` function is used to explicitly convert the string `"5"` to a number.  We may also use the parseInt function to parse a string and convert it to an integer. Or use parseFloat function to convert a string to a floating point number (with fractional parts).

Coercion is a powerful feature of JavaScript, but it can also lead to unexpected results if you're not careful. It's important to understand how and when coercion happens so you can write predictable code.

## Coercion and Strict Equality

The difference between equality (`==`) and strict equality (`===`) operators is that equality allows coercion before comparing two variables of different data types.

For example,

```js
    console.log('5' == 5) // evaluates to true as it allows coercion of the '5' into 5 before comparing.

    console.log('5' === 5) // evaluates to false as it doesn't allow coercion before comparing.
```

## Some Useful Coercion Examples

When coercing from any type to boolean, for example when a `true` or `false` is needed, the following rules are applied. A boolean is returned by a conditional statement. So if we had code like this, the code inside the () is expected to return a `true` or `false`.

```js
var anObject = {}
if(anObject) {      // the output of the code inside () is either true or false
    // some code runs here
}
```

In such cases, the following rules are applied:

- `0` coerces to `false`
- any other number coerces to `true`
- any object filled with properties or empty (for example, `{}`) coerces to `true`
- any array filled with members or empty (for example `[]` or `[1, 2]`) coercse to `true`
- any function coerces to `true`


- any `undefined` coerces to `false`
- any `null` coerces to `false`
- any `''` that is, empty string, coerces to `false`
- any other string coerces to `true`

These behaviors are very important to understand in various JavaScript based applications, where you are testing a condition. For example, the idea of coercion is useful when we are validating a form input entry.  Did the user enter something or not?  We may write

```js
   var userNameEntry = ''
   if(userNameEntry) {
    // do something
   } else {
    // ask the user to enter their name
   }
```

## Coercion to other types

If a number is expected in a JavaScript expression, then the following rules apply:

- `true` coerces to `1`
- `false` coerces to `0`
- `"55"` coerces to `55`

**Exercise:**

Try the following two tests in your JS testing files:

```js
console.log('5' + 5)
```

```js
console.log(5 + '5')
```

What do you observe? In both cases the expression inside the console.log function gives us a concatenation (i.e. joining of strings), and not an addition. What if we wanted an addition?  Look at the next article below.

## How to deal with coercion issues

**Exercise:**

Now try the above code like this and see if the results are different:

```js
console.log(
    '5' - 0 + 5
)
```

Here by using the `-` operator, we have forced a string to numeric coercion. After that a + 5 works like a regular arithmetic addition.

We could also use an explicit type conversion by using `Number()` or `parseInt()` functions.

---

--- 