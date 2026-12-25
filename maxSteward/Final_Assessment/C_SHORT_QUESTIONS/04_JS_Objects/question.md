1. Consider the following code. Why is apple type reported incorrectly as "Clementine", where it is set to "Granny Smith"?

```js
const apple = {
  type: "Granny Smith",
  weight: 4,
};
var orange = apple;
orange.type = "Clementine";
console.log("Apple type is ", apple.type); // returns "Clementine"
```

<!-- it's set to a value of Granny Smith in the correct key (apple) BUT "var orange = apple" redeclares the variable apple, equating it to 'orange'. -->

1. What would you change to address this issue whereby the apple.type is reported as it was set originally i.e. "Granny Smith". In other words, how would you make a true copy of the apple object?

<!-- we learned true copy aka deep copy mostly via spread operator, so: (see script.js) -->

1. Why does this comparison return false? Please explain.

```js
var school_a = { name: "UTexas", place: "Austin" };
var school_b = { name: "UTexas", place: "Austin" };

console.log(school_a == school_b); // returns false, why?
```

<!-- the equals signs compare the variable names, not contents. The variables each represent two different objects, so this wouldn't even be loosely true  -->
