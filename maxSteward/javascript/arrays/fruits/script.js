// You have an array of fruits. 
// 1.) Add a new fruit to the end of the array
// 2.) Remove the first fruit
// 3.) Print the index of "Cherry"
// 4.) Print the array as a string


let fruits = ["Apple", "Banana", "hummus", "Cherry",];

// Add new fruit to end of array via the push method
fruits.push("Tomato");

// Remove first fruit (apple) via the shift method. We don't have to pass anything into the parenthesis because Shift will just remove the first one by design -- that's just how shift works.
fruits.shift();

// declare a 'let' variable for the cherry's index to avoid hardcoding, and use 'indexOf method to 
let index = fruits.indexOf("Cherry");

// log index of "Cherry" via console
console.log(`Cherry is at index: ${index}`);

// declare a variable that joins all array elements into a string (using the join method)
let fruitsString = fruits.join(", ");


// log array as string via console
console.log(fruitsString);


