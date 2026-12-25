[Back to goals](./00_goals.md)

## JavaScript Destructuring

What if we wanted to reference `fname`, `name`, `age`, `isMarried`, `numOfChildren` in the object defined below?

```js
var person = {
  fname: "Piyush",
  lname: "Mehta",
  age: 42,
  isMarried: true,
  numOfChildren: 2,
};
```

We would have to refer to each property using the dot notation, and do something like this:

```js
console.log(
  person.fname,
  person.lname,
  person.age,
  person.isMarried,
  person.numOfChildren
);
```

And imagine if there was even more data with the person object!

We can use destructuring to simplify:

```js
var { fname, lname, age, isMarried, numOfChildren } = person;

console.log(fname, lname, age, isMarried, numOfChildren);
```

- In the first line of code we are pulling out the name of the keys from the person object.
- Then, in the console log, we just use those names and log will show the values of each of those keys
- Try it out and see for yourself. Going forward it is important to understand this concept well as you will see it over and over again throught the bootcamp.

## JavaScript Iterating Through an Object

What if you need to iterate through an object? We know how to do that with an array, but we have to use something different for javascript objects.

We need to use a `for..in loop`.

## JavaScript For In Iteration

Imagine if you are given an object and you do NOT know what the keys are?

Pretend you cannot see these keys and values. How can you log the keys and values without explicitly referencing the keys?

```js
var dog = {
  name: "Krypto",
  breed: "Labrador Retriever",
  gender: "male",
  age: 10,
  villain: false,
  owner: "Connor Kent",
};
```

You could easily reference values (and keys) by doing something like this. Please try it:

```js
for (var key in dog) {
  console.log(`${key} : ${dog[key]}`);
}
```

Professionally we would use a variable that indicates what it represents which is a "key":

<hr><hr><br>