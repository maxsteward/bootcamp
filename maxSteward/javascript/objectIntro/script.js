// let person = {
//   name: "John Doe",
//   age: 25,
//   email: "john@example.com",
// };

// person.age = "35";

// person[email] = 'Bob';

// console.log(person);

// // update an empty object

// let car = {}

// car.color = 'Car Color: Midnight Blue';
// car.engine = 'Engine: v8';

// console.log(car);

// let person2 = {
//   name: "Alice", // string
//   age: 30, // number
//   isEmployed: true, // boolean
//   hobbies: ["reading", "traveling"], // array
//   address: {
//     // nested object
//     street: "123 Main St",
//     city: "Austin",
//     country: "USA",
//   },

//   greet: function () {
//     // function

//     console.log(`Hello, ${person2.name}`);
//   },
// };

// person2.greet(); // Outputs: "Hello, Alice"
// Collapse;

// // let person3 = {
// //     firstName: 'Carl',
// //     age: 15,
// //     isEmployed: false
// // }
// //     console.log (
// //         person3.firstName,
// //         person3.age,
// //         person3.isEmployed
// //     )
// // the above, but destructured:
// let { firstName, age, isEmployed } = person3
// // think of this as saying "let name equal person3.age (same with age and isEmployed"
// // if we were to console log this deconstructed version, all we would do is say:
// console.log('destructured:', firstName, age, isEmployed);

// for (let key in person3) {
//     console.log(`for in loop: ${key}: ${person3}`)
// }

// Write a function that takes the student object as input
// and returns a new object with the student's name
// and their average score.
// Then, call this function and use destructuring to
// extract the name and average score from the returned object.

// Output: Name: Jaspreet, Average Score: 35.5

// let student = {
//   name: "Jaspreet",
//   scores: { english: 48, science: 23, },
// };


// // initialize variables
// let totalScore = 0;
// let numberOfSubjects = 0;

// // for...in loop to iterate any potential new classes like math or history
// for (let doggykey in student.scores) {
//   totalScore += student.scores[doggykey];
//   numberOfSubjects++;
// }

// let averageScore = totalScore / numberOfSubjects;

// console.log("Name: " + student.name + ", Average Score: " + averageScore);



// // <--------------------------Bonus: Iteration Exercise----------------------->

// // 1. Define a person object with properties name, age, and address. The address itself should be an object with properties city and country.
// // 2. Create a function printPersonDetails that takes a person object as an argument.
// // 3. Inside the function, use a for...in loop to print out the name and age of the person.
// // 4. Still inside the function, use destructuring to get the city and country from the address object, and print them out.

// // 1. Define a person object
// let person = {
//     name: "John Doe",
//     age: 30,
//     address: {
//         city: "New York",
//         country: "USA"
//     }
// };

// // 2. Create a function to print person details
// function printPersonDetails(personInfo) 

// {
//     // 3. Use a for...in loop to print the name and age
//     for (let doggykey in person) {
//         if (doggykey === 'name' || doggykey === 'age') {
//             console.log(doggykey + ": " + person[doggykey]);
//         }
//     }
    
//     // 4. Use destructuring for the address and print
//     const {city, country} = person.address;
//     console.log("City: " + city + ", Country: " + country);
// }

// // Call the function with the person object
// printPersonDetails(person);


let person = {};
let property1 = {last: 'Smith'};
let property2 = {age:36};

person[property1] = 'Hall';
person[property2] = 34;

// keys can only be strings or symbols so JS coerces the object into a string "[object Object]

person ["[object Object]"] = 34;
person["[object Object]"] = 'Hall';

//person[property1] => 34