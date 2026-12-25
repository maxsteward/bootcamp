// function greetings() {

//     console.log("ello bruv")
//     console.log("where did u get ur pet turtle")
//     console.log("also why is he wearing a sweater, like how is that possible with his anatomy")
// }

// the above will do nothing unless we 'call' it to do this, we use the name of the funtion with the parenthesis:
// greetings()


// If we wanted to greet a specific person, we could pass in an argument within the function's first set of parenthesis (aka its 'parameter' -- a representation of the value)

// ex: 
// function greetings(name) {
    // console.log(`hey ${name}, ho's it going?`);
// }

// ^^^^ note: the only way to get the interpolation to work is to use template literals 
// In other words, the only way to get it to recognize what's in the curly braces is to use backticks instead of quotes.

// call the funtion and pass the argument:
// greetings("patrick, how's it going")


// make a runction that takes an age as an argument and returns a string that says Hey I hear you are <5> years old

// function ageGreeting(age) {

//     return `Hey I hear you are ${age}`;
// }

// const userAge= 10;

// console.log(ageGreeting(userAge));


// // Functions generally have two purposes:
// 
// 
// 1.) To run a set of commands, and show the results by changing what's seen on the screen or console.logging it.

// 2.) To run and RETURN the results. returning immediately sends the program control out of the function, and so it can be done once in a run.
// 
// This is a simplification but it is important to understand what the differences are and why you would use one versus the other.

// make a function that takes in age and name value as args and returns "Hi <name>, I believe you are <age> years old"

// function newGreeting(name, age) {
//     return `hi ${name}, I believe you are ${age} years old.`;
// }

// newGreeting("Patrick", 20)


function ageCheck(name = "Patrick", age = 20) {
    return `${name} is ${age} years old.`
}

console.log(ageCheck("Max", 15))
console.log(ageCheck("Daniel"))
console.log(ageCheck(undefined, 50))