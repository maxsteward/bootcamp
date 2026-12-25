[Back to goals](./00_goals.md)

## Objects - ES6 Features

**ES6 Features:** Learn about new ways to work with objects introduced in ES6, like the spread operator, the `Object.assign()` method and classes.

### 1. Spread Operator

The spread operator (`...`) in JavaScript is used to spread or unpack elements of iterable objects (like arrays or strings) into individual elements, or to create shallow copies of objects. In very simple language, it allows us to access the contents of arrays and objects easily.

Also, the spread operator creates a new copy of the array or object it is used on. This means that if we modify the new array or object, the original array or object will not be modified.

Here are some examples of how the spread operator can be used:

**In Arrays:**

```js
let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5]; // arr2 is now [1, 2, 3, 4, 5]
```

**In Function Calls:**

```js
function sumFn() {              // function that takes any # of arguments
  let sum = 0;
  for (let num of arguments) {  // arguments is an array-like object that 
                                // contains all arguments passed to the function
    sum += num;                 // add num to sum
  }
  return sum;                   // return sum
}

let numbers = [1, 2, 3];
let sum = sumFn(...numbers)); // Outputs: 6

let numbers = [1, 2, 3, 4, 5, 6];
let sum = sumFn(...numbers)); // Outputs: 21
```

**In Object Literals:**

```javascript
let objOriginal = { a: 1, b: 2 };
let objNew      = { ...obj1, c: 3 }; // objNew is now { a: 1, b: 2, c: 3 }
```

In the context of objects, the spread operator provides a quick way to create a shallow copy of an existing object, or to combine multiple objects into one. Note that if multiple objects have properties with the same name, the last property spread will overwrite the previous ones.

```js
let originalObj = {
  name: 'John',
  age: 30,
  address: {
    city: 'New York',
    country: 'USA'
  }
};

let copiedObj = { ...originalObj };

console.log(copiedObj); // Outputs: { name: 'John', age: 30, address: { city: 'New York', country: 'USA' } }

// Let's modify the copied object
copiedObj.name = 'Jane';
copiedObj.address.city = 'San Francisco';

console.log(originalObj); // Outputs: { name: 'John', age: 30, address: { city: 'San Francisco', country: 'USA' } }
console.log(copiedObj); // Outputs: { name: 'Jane', age: 30, address: { city: 'San Francisco', country: 'USA' } }
```

Now let's understand the above code. We have an object `originalObj` with three properties: `name`, `age`, and `address`. The `address` property is an object itself. When we make a shallow copy, the `copiedObj` object will have the same properties as `originalObj`, but the `address` property will be a reference to the same object as `originalObj`. This means that if we modify the `address` property of `copiedObj`, the `address` property of `originalObj` will also be modified. This is because the spread operator only creates a shallow copy of the object, not a deep copy.

### 2. Object.assign()

Note 1: Learning about Object.assign is optional. You can skip the rest of this section if you are short on time.

This is a method in JavaScript Objects (so all objects have this method available to them), that is used to copy the values of all enumerable own properties from one or more source objects to a target object. It returns the target object. We will unpack all this in a moment.

Here's the syntax:

```js
Object.assign(target, ...sources)
```

- `target`: The target object to which we want to copy properties.
- `...sources`: The source object(s) from which we want to copy properties. The spread operator is used to unpack the source contents.

Here's an example:

```javascript
let target = { a: 1, b: 2 };
let source = { b: 3, c: 4 };

Object.assign(target, source);

console.log(target); // Outputs: { a: 1, b: 3, c: 4 }
```

In this example, the `source` object is copied to the `target` object. The property `b` in the `target` object is overwritten by the property `b` from the `source` object, and the property `c` from the `source` object is added to the `target` object (look at the output carefully).

Note 1: `Object.assign()` performs a shallow copy, not a deep copy. This means that if the source object has a property that is an object, the target object will receive a reference to the same object, not a new object with the same properties.

Note 2: This is a brief introduction to Object methods. For a more in-depth look, check out the [MDN Objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object) article.


### 3. Classes

Note 1: Learning about Classes is optional. You can skip the rest of this section if you are short on time.

Note 2: This is a very brief introduction to classes. For a more in-depth look, check out the [MDN Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes) article.

Classes are a template for creating objects. They encapsulate data with code to work on that data. Classes in JS are built on prototypes but also have some syntax and semantics that are not shared with ES5 class-like semantics.

##### Class Declarations

```js
class Rectangle {
  constructor(height, width) {
    this.height = height;
    this.width = width;
  }
}
```

##### Class Expressions

A class expression is another way to define a class in JavaScript. Class expressions can be named or unnamed. The name given to a named class expression is local to the class's body.

Here's an example of an unnamed class expression:

```javascript
let Rectangle = class {
  constructor(height, width) {
    this.height = height;
    this.width = width;
  }
};

let rect = new Rectangle(5, 10);
console.log(rect.height); // Outputs: 5
```

And here's an example of a named class expression:

```javascript
let Rectangle = class Rectangle2 {
  constructor(height, width) {
    this.height = height;
    this.width = width;
  }
  displayName() {
    return Rectangle2.name;
  }
};

let rect = new Rectangle(5, 10);
console.log(rect.displayName()); // Outputs: "Rectangle2"
```

In the named class expression example, `Rectangle2` is only in scope within the `Rectangle` class's body. This can be useful for recursion or event handlers. Outside the class body, it is not defined; only `Rectangle` is defined.

#### Notes

1. **Constructor functions:** Classes have a special function called the constructor function that gets called when a new object is created. So using the `constructor` function, we may customize the initialization of new objects.

1. **Instance and Static methods:** Classes allow defining instance and static methods. Instance methods are methods that are called on an instance of a class, while static methods are called on the class itself.


#### So why create Classes in Javascript?

JavaScript classes, introduced in ECMAScript 2015, are primarily syntactical sugar over JavaScript's existing prototype-based inheritance. The class syntax does not introduce a new object-oriented inheritance model to JavaScript. (We shall learn more about the Prototype based inheritance model later).

Here are some reasons why you might want to create classes in JavaScript:

1. **Encapsulation:** You can bundle data and the methods that operate on them together in a single place. This reduces complexity and increases reusability of the class.

1. **Abstraction:** You can hide the internal implementation details of a class from the outside world. This simplifies the code for the outside world, as it only needs to know how to interact with the class, not how the class works internally. This also reduces the impact of change, as the internal implementation can be changed without affecting the outside world.

4. **Inheritance:** You can create new classes that inherit properties and methods from existing classes. This is also known as subclassing or extending. We may extend a class with little or no modification to the implementation of the original class.

7. **Extensibility:** Classes can be extended to create new classes with little or no modification, known as inheritance.

---