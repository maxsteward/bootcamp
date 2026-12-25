[Back to goals](./00_goals.md)

# Inheritance in JavaScript

Inheritance is a key concept in object-oriented programming. It allows you to define a new class based on an existing class. The new class inherits the properties and methods of the existing class. JavaScript is a prototype-based language, which means that objects can inherit properties directly from other objects. JavaScript also has classes, but we will focus on prototypes in this section.

## Prototypal Inheritance

In JavaScript, objects have a special hidden property called `[[Prototype]]` (it's a legacy feature, but it's still widely used). This property is either `null` or references another object. When we read a property from an object, and it's missing, JavaScript automatically takes it from the prototype. This is called "prototypal inheritance".

```javascript
let animal = {
  eats: true
};
let rabbit = {
  jumps: true
};
rabbit.__proto__ = animal;
console.log(rabbit.eats); // true
```

In the example above, `rabbit` has a prototype, `animal`. When we read a property from `rabbit`, and it's missing, JavaScript automatically takes it from `animal`.

## The Prototype Chain

If `animal` has a prototype, `animal`'s prototype may also have a prototype, and so on. This is called the "prototype chain". When we read a property from an object, JavaScript follows the chain and takes the property from the first object in the chain that has it. Let's continue with the previous example:

```javascript
let animal = {
  eats: true
};
let rabbit = {
  jumps: true
};
rabbit.__proto__ = animal;
let longEar = {
  earLength: 10,
  __proto__: rabbit
};
console.log(longEar.jumps); // true (from rabbit)
console.log(longEar.eats); // true (from animal)
```

In the example above, `longEar` has a prototype, `rabbit`, which has a prototype, `animal`. When we read a property from `longEar`, JavaScript follows the chain and takes the property from the first object in the chain that has it. 

## The `prototype` Property

Every function has a special property called `prototype`. When a function is used as a constructor, the `new` operator creates a new object and sets the new object's `[[Prototype]]` to the constructor's `prototype` property. This is how we can create a chain of objects. Let's see an example:

```JavaScript
function Animal(name) {
  this.name = name;
}
Animal.prototype.eats = true; // All animals eat
let rabbit = new Animal("White Rabbit");
console.log(rabbit.eats); // true
```

In the example above, `rabbit` has a prototype, `Animal.prototype`. When we read a property from `rabbit`, and it's missing, JavaScript automatically takes it from `Animal.prototype`.

## Object Creation

We can use the `__proto__` property to set the prototype of an object. This is a legacy feature, and it's better to use `Object.create()` instead. Let's see an example:

```javascript
let animal = {
  eats: true
};
let rabbit = Object.create(animal);
console.log(rabbit.eats); // true
```
In the example above, `Object.create(animal)` creates a new object with `animal` as its prototype. Here the `rabbit` object inherits from `animal`.

## Benefits of Prototypes

Prototypes allow us to create a chain of objects. This is useful when we want to create a lot of objects with the same properties and methods. Instead of creating each object from scratch, we can create a prototype and then create new objects that inherit from the prototype. This way, we can save memory and make our code more efficient.

For example, if we need the following objects which represent a hierarchy, we could use inheritance to create them:

```js
- `animal` (eats)
  - `rabbit` (jumps)
    - `longEar` (earLength)
```

or

```js
- `vehicle` (type)
  - `car` (subtype)
    - `sedan` (sub-subtype)
      - `Toyota` (make)
        - `camry` (model)
```

In the above example, all vehicles have wheels. Hence the `numberOfWheels` property should be created on the `vehicle` object. This way, all vehicles will inherit the `numberOfWheels` property, including `car`, `sedan`, `Toyota`, and `camry`. However a submodel of Camry, say `LE` should only be created on the `camry` object. 

In this example above, a `camry` object may have a different number of wheels - let's say it is a custom car with 3 wheels.  Here we may create a `numberOfWheels` property on the `camry` object that is directly owned by it, rather than inherited from the `vehicle` object. If we queried the numberOfWheels on the `camry` object, it would return 3.

```js
let camry = new Toyota('camry');
console.log(camry.numberOfWheels); // 4
camry.numberOfWheels = 3;
console.log(camry.numberOfWheels); // 3
```

## Object Methods for Prototypes

1. `Object.getPrototypeOf()`: This method returns the prototype of an object. Let's see an example:

```javascript
let animal = {
  eats: true
};
let rabbit = Object.create(animal);
console.log(Object.getPrototypeOf(rabbit)); // returns animal
```

1. `Object.setPrototypeOf()`: This method sets the prototype of an object.

1. `Object.create()`: This method creates a new object with the specified prototype. We have already seen an example of this method.

1. `Object.prototype.isPrototypeOf()`: This method checks if an object is in the prototype chain of another object. Let's see an example:

```javascript
let animal = {
  eats: true
};
let rabbit = Object.create(animal);
console.log(animal.isPrototypeOf(rabbit)); // true
```

1. `Object.prototype.hasOwnProperty()`: This method checks if an object has a property. Let's see an example:

```javascript
let animal = {
  eats: true
};
let rabbit = Object.create(animal);
console.log(rabbit.hasOwnProperty('eats')); // false
console.log(animal.hasOwnProperty('eats')); // true
```

There are other methods on the `Object` prototype that are useful for working with prototypes. You can find more information about them in the [MDN documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object).


## Summary

- In JavaScript, objects have a special hidden property called `[[Prototype]]`.
- When we read a property from an object, and it's missing, JavaScript automatically takes it from the prototype. This is called "prototypal inheritance".
- If an object has a prototype, the prototype may also have a prototype, and so on. This is called the "prototype chain". 
- Every function has a special property called `prototype`. When a function is used as a constructor, the `new` operator creates a new object and sets the new object's `[[Prototype]]` to the constructor's `prototype` property.
- We can use the `__proto__` property to set the prototype of an object. This is a legacy feature, and it's better to use `Object.create()` instead.
- We can use the `prototype` property to set the prototype of an object created by a constructor function.
- We can use the `Object.getPrototypeOf()` method to get the prototype of an object.


---
--- 

