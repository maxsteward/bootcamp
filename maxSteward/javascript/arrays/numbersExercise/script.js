// 1.) You have an array of numbers.
// 2.) Create a new array where each number is multiplied by 2.
// 3.) Sort the new array in ascending order
// 4.) Filter out numbers greater than 10
// 5.) Reverse the array

// expected output: [10, 8, 4, 2]

let numbersArray = [5, 2, 9, 1, 7, 41];

let doubledArray = numbersArray.map((num) => num * 2);

let sortedArray = doubledArray.sort((a, b) => a - b);

console.log(sortedArray);

// filter out nums greater than 10

let filteredArray = sortedArray.filter((num) => num <= 10);

// reverse the array

filteredArray.reverse();