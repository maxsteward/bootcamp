[Back to goals](./00_goals.md)

# JavaScript - Objects

Objects are data structures that allow you to organize data and functionality into neat little containers, which can be manipulated with a set of methods designed to manipulate with the contained data. It's a way to structure and encapsulate information in a more organized manner.

Both objects and arrays are used to store and organize data, but they serve different purposes:

-   **Arrays**: Arrays are ordered lists of values, accessed by their numeric indices. They are primarily used for storing collections of related data, such as a list of numbers or strings. For example:

```javascript
[1, 2, 3, 4]
['step', 'cardio', true, false]
```

-   **Objects**: Objects are collections of key-value pairs, where the keys are strings (or symbols), and the values can be of any data type, including other objects (called "nested objects"). Object `key:value` pairs are called it's `properties` or `attributes`. They are not stored or accessed in any particular order. The concept of order doesn't apply.  For example:
    
```javascript
{ 
  first: 'Joe',  //  <-- key:value pair
  last: 'Green', //  <-- key:value pair
  age: 10        //  <-- key:value pair
}
```

### Creating Objects - Object Literal Method

There are several ways to create objects in JavaScript. We will explore two of them here, including a. the object literal method and b. the constructor function method. The object literal method is defined by the use of curly braces `{}` and key-value pairs. This is commonly used by developers to create objects, as compared with the constructor function method, which is used by code. We will explore this distinction in more detail below.

```javascript
let gandalf = { 
  name: "Gandalf", 
  age: 2019, 
  isWizard: true, 
  spells: ["Fireball", "Lightning Bolt", "Telekinesis"], 
  greet: function() { 
    console.log(`You shall not pass, for I am ${this.name} the Grey!`); 
  }
}
``` 

### Creating Objects - Constructor Function Method

You can also create objects using constructor functions.  Constructor functions in JavaScript are like blueprints for creating objects. You define a constructor function with a set of properties and methods, and then you can create new instances of objects based on that blueprint using the `new` keyword.

An "instance" is an object containing real data, not just the blueprint of the object.

Let's understand how that works with an example:

```javascript
// constructor
function Wizard(name, age, spells) {
  this.name = name;
  this.age = age;
  this.spells = spells;  // "spells" is both
                         // property and an
                         // argument passed in
  this.isWizard = true;
}

// create a new wizard instance "gandalf"
const gandalf = new Wizard(
  "Gandalf", 
  2019, 
  ["Fireball", "Lightning Bolt", "Telekinesis"]
);

// create a new wizard instance "harryPotter"
const harryPotter = new  Wizard(
  "Harry Potter", 
  18, 
  ["Expelliarmus", "Patronus", "Lumos"]
);

```

In the code above, we've defined a constructor function called `Wizard`. These typically have the first letter capitalized by convention, though it is not functionally required. This constructor function takes three parameters: `name`, `age`, and `spells`. It then uses the `this` keyword to assign these parameters to properties of the newly created wizard object instance. Here "this" refers to the new object instance.

To create a new wizard, we use the `new` keyword followed by the constructor function and provide the necessary arguments. 

The `harryPotter` object represents a new `instance` of a wizard created from the `Wizard` constructor. You can access the properties and methods of this object just like we did with the `gandalf` object earlier.

Constructor functions are useful for creating multiple objects with the same structure and behavior. They serve as a template for creating objects with consistent attributes. For example, you may receive data from a database or API that contains information about multiple wizards. You can then use a constructor function to create a wizard object for each wizard in the data set, using JavaScript code to automate the process.

<hr> 

Why are Objects important: Objects are powerful and essential in JavaScript for several reasons:

1.  **Abstraction**: They allow you to encapsulate and organize data and functionality. Imagine if we didn't have a blueprint. Then every object may be different in some ways and we couldn't write code that knows what to expect when it works with the objects.
   
2.  **Extensibility**: You can dynamically add or remove properties and methods, making them highly adaptable for the job at hand.


## Accessing Object Properties

To access a property of an object, you have two methods available. You can use dot notation or bracket notation, as shown here:

**Dot Notation**: Use dot notation when you know the exact property name at the time of coding.

```javascript
let gandalf = { 
  name: "Gandalf", 
  age: 2019, // Yes, Gandalf is quite old!  
  isWizard: true, // Indicating he's a wizard  
  spells: ["Fireball", "Lightning Bolt", "Telekinesis"], 
  greet: function() { 
    console.log(`You shall not pass, for I am ${this.name} the Grey!`); 
  }
};

// Access 'name' using dot notation
// Output is "Gandalf"
console.log(gandalf.name); 
``` 

**Bracket Notation**: Use bracket notation when the property name is stored in a variable or when it contains special characters or spaces. Bracket notation is more flexible and allows dynamic property access. So this may be used when the property name is not known at the time the code is written. Let's see an example ...

```javascript
// our test object
let gandalf = { 
  name: "Gandalf", 
  age: 2019,  
  isWizard: true,  
  spells: ["Fireball", "Lightning Bolt", "Telekinesis"], 
  greet: function() { 
    console.log(`You shall not pass, for I am ${this.name} the Grey!`); 
  }
};

// Here the key of the key:value pair is 
// stored in a variable propertyName
const propertyName = "age";

// Here we can access the 'age' property 
// using the bracket notation` 
console.log(gandalf[propertyName]); 
``` 

Using bracket notation with variables is particularly useful when you need to access object properties dynamically or when the property names are generated at runtime. That means you don't know what the property name is when you are writing the code, e.g. when the object is not created by you the developer, but it is provided to you from a database or from an API.

## Nested Objects

Objects can be nested inside other objects to create complex data structures. This is useful for representing hierarchical data, as shown here:


```javascript
const fellowship = {
  hobbits: {
    frodo: { age: 51, ringBearer: true },
    sam: { age: 51, ringBearer: false },
  },
  humans: {
    aragorn: { age: 88, king: true },
  },
};

console.log(fellowship.hobbits.sam.age) // 51
console.log(fellowship.humans.aragorn.king) // true

```


## Looping Through an Object: 

We'll explore how to access the properties of an object using a `for...in` loop, enabling you to interact with the data contained within the object.

```javascript 
for (let key in gandalf) {
  if (gandalf.hasOwnProperty(key)) {
    console.log(key, gandalf[key]);
  }
}
``` 

Alternatively, you can use `Object.keys()`, `Object.values()`, or `Object.entries()` to extract the keys, values, or key-value pairs for further processing:

```javascript 
const keys = Object.keys(gandalf);
console.log(keys); // ["name", "age", "isWizard", "spells", "greet"]

const values = Object.values(gandalf);
console.log(values); // ["Gandalf", 2019, true, ["Fireball", "Lightning Bolt", "Telekinesis"], [Function: greet]]

const entries = Object.entries(gandalf);
console.log(entries); // [["name", "Gandalf"], ["age", 2019], ["isWizard", true], ["spells", ["Fireball", "Lightning Bolt", "Telekinesis"]], ["greet", [Function: greet]]]

```

## Functions vs. Methods

In JavaScript, functions and methods are closely related, but they differ in their context:

**Function**: A function is a standalone block of code that can be called independently. It may or may not be associated with an object. For example:

```javascript 
// Define the function
function greet() { 
  console.log("Hello, World!");
}
// Call the function
greet(); 
``` 

**Method**: A method is a function that is a property of an object. It is associated with that object and operates on its data. For example:


```javascript 
const gandalf = {
  name: "Gandalf",
  greet: function() {
    console.log(`You shall not pass, for I am ${this.name} the Grey!`);
  }
};

gandalf.greet(); // Call the method
```

## Built-in Objects

JavaScript has a number of built-in objects within the JavaScript language, that provide functionality beyond the basic language constructs. These objects include the following, however a deeper dive into what they are and how they work would be done [later in our course](../09_Intermediate_JS/07d_built_in_objects_in.md#top).

1. **Global Objects:** These are available in all parts of your code. Some examples are:
   - `Math`: Provides mathematical constants and functions.
   - `Date`: Provides date and time functionality.
   - `JSON`: Provides methods for parsing and stringifying JSON data.

2. **Primitive Wrappers:** These are objects that correspond to primitive data types. They provide methods and properties that allow you to manipulate primitive data. Examples include:
   - `String`: Represents a string and provides methods for manipulating text.
   - `Number`: Represents a numeric value and provides methods for manipulating numbers.

3. **Data Structure Objects:** These are used to store and structure data. Examples include:
   - `Array`: Represents an ordered list of values.
   - `Object`: Represents a collection of properties, each of which can contain any value.
   - `Map` and `Set`: These are newer additions to JavaScript that provide alternative ways to structure data.

4. **Error Objects:** These are thrown when runtime errors occur, and can also be used to create custom error types. Examples include `Error`, `TypeError`, `RangeError`, and `SyntaxError`.

5. **Other Objects:** JavaScript also includes other objects that provide various functionality. Examples include:
   - `Promise`: Represents a value that may not be available yet.
   - `RegExp`: Represents a regular expression for pattern matching within strings.

Each of these objects has its own methods and properties that you can use to manipulate data and interact with the JavaScript environment. It's a good idea to familiarize yourself with these built-in objects, as they can greatly enhance your ability to write effective JavaScript code.

---