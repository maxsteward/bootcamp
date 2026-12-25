// Write a conditional to check if 'a' is greater than,less than, or equal to 'b'

// let a = 5;
// let b = 10;


// if( a > b) {
// console.log("a is greater than b")
// } 

// else if ( a < b){
// console.log("a is less than b")
// } 

// else {
// console.log("a is equal to b")
// }


// if a is greater than b, say this in console. 
// If a is less than b, say this in console. 
// If nothing is said in the console, then it will know that 'else' is the only thing left to do.

// <-------------------------------->


// Write a conditional statement to print:
// Excellent if 'grade' is greater than or equal to 90
// Good if 'grade' is between 80 and 89
// Pass if grade is between 70 and 79, and
// Fail if grade is less than 70.

let grade = 85;
// if(grade >= 90) {
// console.log("Excellent")}
// else if (grade >= 80) {
// console.log("Good")}
// else if (grade >= 70) {
// console.log("Pass")}
// else {
// console.log("Fail")}


// ternary operator -- another way to do what we did above
let message = 
grade >= 90 ? `Excellent` : 
grade >= 80 ? `Good` : 
grade >= 70 ? `Pass` : 
`Fail`;
console.log(message)

