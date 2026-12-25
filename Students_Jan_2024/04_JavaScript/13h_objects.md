[Back to goals](./00_goals.md)

## Objects

#### Exercise 1: Creating an Object

Create an object named `person` with properties `firstName`, `lastName`, and `age`.

```javascript
let person = {
  // Your code here
};
```

#### Exercise 2: Accessing Object Properties

Using the `person` object from Exercise 1, log the person's first name and age to the console.

```javascript
// Your code here
```

#### Exercise 3: Modifying Object Properties

Change the `person`'s age to 25 and add a new property `hobby` to the `person` object.

```javascript
// Your code here
```

#### Exercise 4: Object Methods

Add a method `fullName` to the `person` object that returns the person's full name (first name + last name).

```javascript
// Your code here
```

#### Exercise 5: Using Bracket Notation

Use bracket notation to access the `person`'s last name and log it to the console.

```javascript
// Your code here
```

Remember to replace `// Your code here` with your own code to complete the exercises.

---

#### EXERCISE 6: Library Management

1. Create an object named `book1` with properties: `title`, `author`, `yearPublished`, and `isAvailable` (a boolean).

2. Create an array named `library` and add a few objects into it.

3. Write a function `addBook` that takes an object as a parameter and adds it to the `library` array.

4. Write a function `checkAvailability` that takes a book title as a parameter and returns whether the book is available or not.

5. Write a function `findBooksByAuthor` that takes an author's name as a parameter and returns all books by that author.

Here's the starter code:

```javascript
let book1 = {
  title: "To Kill a Mockingbird",
  author: "Harper Lee",
  yearPublished: 1960,
  isAvailable: true
};

let library = [];

function addBook(bookObj) {
  // Your code here
}

function checkAvailability(title) {
  // Your code here
}

function findBooksByAuthor(author) {
  // Your code here
}
```

Your task is to complete the `addBook`, `checkAvailability`, and `findBooksByAuthor` functions.

---

#### EXERCISE 7:

1. Create an object called `car` with 3 properties: `make`, `model`, `year`. Then, access each property using dot notation and console.log the values.

1. In the `car` object, access the model property using bracket notation and console.log it.

1. Using the same `car` object, delete the year property and return the `car` object.

1. Create an object like the following

```js
const personsCars = {
  name: "Piyush",
  age: 36,
  cars: [
    {name:"Bugatti", models:["Pur", "Centodieci", "Divo"]},
    {name:"Tesla", models:["S", "3", "X", "Y"]},
    {name:"Fiat", models:["500", "Panda"]}
  ]
}
```

Now write a program to display the following output, getting data out of the above object. The car names and models should be displayed in the same order as they appear in the object, and they should be derived from the object provided, such that we may provide this output for any object with the same structure.

```text
Piyush is 36 years old.
Piyush owns Bugatti Pur, Centodieci, Divo.
However, Piyush mostly drives his Tesla S, 3, X, and Y.
```

1. In the above `personsCars` object, add a new car of your choice, and return the `personCars` object.

1. In the above `personsCars` object, add a new property called `pets` and assign it an array of pet names (string values) and then return it.

---
---
