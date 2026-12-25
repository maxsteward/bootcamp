Javascript!!!

Frontend: pop up boxes, form validation, animations, dynamic image galleries, much more

Data vs data (it’s singlular vs plural)

Datatypes (the 7 ‘primitive datatypes): 
- Number: includes integers and decimal numbers
- String: words, sentences, characters
- Boolean: true/false
- Null: intentional absence of any object value
- BigInt: store integer values too big to be represented by a Number
- Symbol: used to add unique property keys to an object
- Undefined: a variable that has been declared but hasn't been assigned a value yet


undefined: It occurs when a variable is declared but not initialized. May be initialized with undefined data type.
vs
null: It is an intentional assignment to indicate the absence of a value. Assignment is an operation by which we are copying a value into a variable.

Ex:
let a = 5;
console.log(typeof a); // Output: "number"

let b = "Hello";
console.log(typeof b); // Output: "string"

let c = true;
console.log(typeof c); // Output: "boolean"

let d = {};
console.log(typeof d); // Output: "object"

let e = [];
console.log(typeof e); // Output: "object"

let f = null;
console.log(typeof f); // Output: "object"

let g;
console.log(typeof g); // Output: "undefined"

let h = function() {};
console.log(typeof h); // Output: "function"

Escape Characters: backslashes
	⁃	\' : Single quote
	⁃	\" : Double quote
	⁃	\\ : Backslash
	⁃	\n : New line
	⁃	\r : Carriage return
	⁃	\t : Tab
	⁃	\b : Backspace
	⁃	\f : Form feed

Concatenation: +
Ex:
console.log("Barbra " + "Streisand"); // Combining two names

friend1 is 20
friend2 is 30
friend3 is 40

console.log(Math.min(2, 4, 1, 7, 5)); // Output: 1
console.log(Math.max(2, 4, 1, 7, 5)); // Output: 7


let friend1 = 80;
let friend2 = 3;
let friend3 = 25;


console.log(`The youngest friend is ${Math.min(friend1, friend2, friend3)}`);
console.log(`The oldest friend is ${Math.max(friend1, friend2, friend3)}`);

or

let youngest = Math.min(friend1, friend2, friend3)
let oldest = Math.max(friend1, friend2, friend3)

console.log(`The youngest friend is ${youngest}`)
console.log(`The oldest friend is ${oldest}`)




Variables:
- var: outdated, don’t use it
- let: keyword used to declare variable
- const: Suitable for unchanging values.


Objects:
- Objects
- Arrays
- Functions
- …More

Template literals: backticks instead of quotes

“ “ define strings, so if you were to use:

“1234” + “2” in javascript, it would print 12342 (because the + symbol is concatenate)

same could be said if only one of the variables was a string (in either order).

When you use the - operator, however, the string is converted back into a number so that numeric subtraction may occur. Ex: 5 - “5” would show us 0. 

Modulus = the remainder number. Ex: 5 + 12 % 7
Don’t confuse % with divide symbol. It does involve dividing, but only as a first step. How many times does 7 go into 12? One time. So it’s 5. If it was 12 % 12 it would be 0. If it was 31 % 5 it would be 1 (because 5 goes into 31 6 times before requiring that 1 remainder).

If you use the || (or operator, two ‘pipes) then only one has to be ‘true’ to be true.
When using the && operator, both have to be ‘true’ to be true.

== is loose equality. Only the values have 

Code wars: commit to git daily




Iternation

while, for, and do...while

---for---
You know the exact number of iterations needed.
You want a clear and concise way to manage the loop's variables.


for (initialization; condition; update) {
    // Code to be executed while the condition is true
}

ex:

for (let i = 0; i < 5; i++) {
    console.log(`Iteration: ${i}`);
}



---while---
You don't know in advance how many times the loop needs to run.
The condition may not be met initially, and you still want to execute the code at least once.

while (condition) { //Condition must eval to true
    // Code to be executed while the condition is true
}

ex:

let count = 0;

while (count < 5) {
    console.log(`Count: ${count}`);
    count++;
}


---do...while---
You want to ensure that the code block runs at least once, regardless of the condition.
You want to validate user input before entering a loop.

do {
    // Code to be executed
} while (condition);

let num = 1;

do {
    console.log(`Number: ${num}`);
    num++;
} while (num <= 5);

Data Types:



Methods: (think of them as pre-packaged functions)
console: for debugging/testing
alert: for pop ups with buttons
prompt: for pop ups with input fields
document.write: for writing on an html page from within JS

Methods and Properties for strings:
Length: tells us how many characters are in a string
toUpperCase(): changes case
toLowerCase(): changes case
charAt(index): returns the character at the specified index. (index starts w/ zero)
example — 
const str = "Hello, World!";
console.log(str.charAt(4)); // Output: "o" the 5th char
see other methods here


Increment & Decrement Operators:
Postfix Increment: (x++)
let x = 5;
let y = x++; // y gets the original value of x (5), and then x is incremented
console.log(y); // Output: 5
console.log(x); // Output: 6
Postfix Decrement (x--)
Prefix Increment (++x)
Prefix Decrement (--x)
Examples here

Logical AND (&&): Returns true if both conditions are true.

(5 > 3) && (10 < 15); // true
(true) && (false); // false

Logical OR (||): Returns true if at least one condition is true.

(5 > 10) || (10 < 15); // true
(false) || (false); // false
(true) || (false); // true

Logical NOT (!): Negates a condition.

!(5 > 10); // true
!(true); // false

Operator Associativity (right to left via the = operator, for example)

Conditionals:

if (condition) {
}

ex:

const age = 21;

if (age >= 18) 
  console.log("You are an adult.");
}


----else----
if (condition) {
  // Code, if the condition is true
} else {
  // Code, if the condition is false
}

ex:

const age = 15;

if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are a minor.");
}


---- Else If (to check multiple conditions) --------
if (condition1) {
	  // Code if condition1 is true
} else if (condition2) {
	  // Code if condition2 is true
} else {
	  // Code if neither condition is true
}

const score = 75;

if (score >= 90) {
  console.log("You got an A.");
} else if (score >= 80) {
  console.log("You got a B.");
} else if (score >= 70) {
  console.log("You got a C.");
} else {
  console.log("You need to improve your score.");
}



var a = 4;
var b = 9;

!(a === “4” || a === b)  
            &&
!(b != 9 && a <= b)

What is the output?


      // false or false
!(a === “4” || a === b)  
// but the ! makes the whole thing true because it means ‘not false’)

&&

    // F    and     T
!(b != 9 && a <= b)
// we get ‘false’ with the F and T but the ! makes it true, so this exercise has an overall output of true because it’s saying “True && True” which equals True)

var a is strictly equal to string “4” or a is strictly equal to b


coercion — results will usually be boolean

example of implicit coercion:

let result = “3” + 2; //result is 32 not 5 because “3” is a string

explicit:
let num = Number(`123`); // num is now the number 123

let num = 1;
let stringNum = “1”’
console.log(num == stringNum);
// output would be ‘true’ because the == operator is ‘loose’ equality (not strict, aka ===)