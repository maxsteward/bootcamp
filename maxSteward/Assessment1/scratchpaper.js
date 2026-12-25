

// function calc (a) {
//     return function (b) {
//         return function (c) {
//             return a + b * c;
//         };
//     };
// }

// console.log(calc(2)(3)(4));

// ## Question

// Write a function that takes an array of numbers, and returns the sum of all of the positive ones.

// Example [1,-2, 3, 5] => 1 + 3 + 5 = 9

// Example [-1,-2,-5] => 0


// Note: if there is nothing to sum, the sum is default to 0.
// Note: remember to explain your code with comments.



// creating a VERY descriptive function and parameter or 'input' in this case.
function returnPositiveArraySum (anyArrayWeGiveIt) {

    // declaring our somewhat descriptive "clean slate" INITIALIZOR (is that a word?), for the purpose of being able to re-use a value rather than stay stuck at zero.
   let sum = 0;
   let negativeSum = 0;

// creating an array 'search' tool via a loop. If the default index of zero is less than the array's length, it will check to see if the next index is a number greater than 0. If so, we'll update our 'sumOfPos' variable to be the product of "zero plus whatever the number in the current index it's looking at". Also a variable for negative sums to equal zero.

for(let i = 0; i < anyArrayWeGiveIt.length; i++) {

     if (anyArrayWeGiveIt[i] > 0) {

        sum += anyArrayWeGiveIt[i];
    } else {
        (anyArrayWeGiveIt[i] < 0) 
        negativeSum += anyArrayWeGiveIt[i];
    }

}
// after it scans the full array, give us the sum
return sum;
}

const anyArrayWeGiveIt = [8,9,10,11,-11,-10,-9,-8];

console.log(returnPositiveArraySum(anyArrayWeGiveIt));

