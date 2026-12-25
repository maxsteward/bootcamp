// ## Question 

// Create a function which returns answers as shown in the examples below,
// given the sample arrays below as inputs.

// For example,
// ```javascript
// var example1 =  
// [ 1,  true,  -2,  false,
//     "konnichewa",  "welcome",  true,  "hello",
//     true,  0, true,  0,
//     "NAMASTE",  NaN, "", true ,
//     "hi",  true,  546,  true ,
//     false, undefined, true,  'hola']

// var example2 = [true, false, true, false, false]
// ```
// The correct returned answers are:

// Example 1:  17 from 24 elements.

// Example 2:   2 from 5 elements.

// Hint: What do 2 of the 5 elements in Example 2 have in common? What do 17 of the 24 elements in Example 1 have in common? Make the return statment dynamic ( __ from __ elements.) and try using other arrays to test. Don't forget to check for bad values like null/undefined.

// Note: Please explain your code with comments.



// I noticed 17 out of 24 values in example 1 are NOT strings! and 2 out of 5 in example 2 are 'true' boolean values...so here we go:

function whoAreYouTheRiddlerSheeeesh (inputArray) {

    // give us some initialization variables to count string elements, "True" boolean values, as well as total elements
    let stringCount = 0;
    let trueBooleanCount = 0;
    let totalCount = 0;

    // scan the array to count strings, trues, and total
    inputArray.forEach(function(element) {
        // check if string and not a bad value
        if (typeof element === 'string' && element !== null && element != undefined && element !==NaN) {

            // as long as it's not a bad value, count the string!
            stringCount++;
        }

        // for my next trick, check if element is a "true" boolean
        if (typeof element === 'boolean' && element === true) {
            // as long as it's true, count the boolean!
            trueBooleanCount++
        }

        // give us an incremental 'total' regardless of element type
        totalCount++;
    });

    // variable that we'll save our string counter message in
    let stringMsg = stringCount + " out of " + totalCount + " elements were string type";;

    // FANCY IT UP: if the number of strings it counts is not 1, add an S to make it plural
    if (totalCount !== 1) {
        stringMsg += 's';
    }

    // now I'll pretty much just copy and paste the message variable and if statement above and change things to do the same thing for the "true" count and total string count. Gives us a refreshing 'dynamic' return statement.

    let booleanMsg = trueBooleanCount + " out of " + totalCount + " element";
    if (totalCount !== 1) {
        booleanMsg += 's';
    }
    booleanMsg += " in the boolean array were True"

    if (stringCount > 0 && trueBooleanCount > 0) {
        return stringMsg + ', and ' + booleanMsg;

    } else {
        return stringMsg + booleanMsg;
    }
}

demoArray = ["lions", "tigers", "bears", "battlestar galactica", 0, 500, true, true, false, false, NaN, undefined]

// that sucked, now let's finally call it with a value:
console.log(whoAreYouTheRiddlerSheeeesh(demoArray))