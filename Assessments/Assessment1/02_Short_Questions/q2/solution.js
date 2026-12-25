// ## Question


// Write a function where when you are given a number it needs to return its negative or positive value based on the examples shown below. You would have to figure out the rules based on the pattern of the sample tests provided below.

// Example

// ```javascript
// returnInteger(0);     // return 0
// returnInteger(-1);    // return -1
// returnInteger(1);     // return -1
// returnInteger(-2);    // return 2
// returnInteger(2);     // return 2
// returnInteger(-10);   // return 10
// returnInteger(10);    // return 10
// returnInteger(11);    // return -11
// returnInteger(-11);   // return -11
// ```

// Note : If the value is zero just return 0.
// Note : Please explain your code with comments.



// first, I noticed that for every even number in the parenthesis the output was a positive number. Opposite for the rest. 

function gimmeVal (val) {
    // if integer is even, in other words could be divided by two with no remainder, gimme its positive value...which if I recall college algebra (hate this moment), we would have to refer to its position on the number line, also known as its 'absolute' number
    if (val % 2 === 0) {
return Math.abs(val);

    } else {
        // if val is odd, return the same function's output, but make it negative! Muhahahah
        return -Math.abs(val);

    }
}
// pass a value! Check dat console! Go buck wild!
console.log(gimmeVal(-10))