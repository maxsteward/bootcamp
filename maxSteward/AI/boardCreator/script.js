/*
TEAM 2:

Create a function safeQueens. 
It takes the array given by team one (argument is array, you may start with a sample hand coded 2D array) and
find how large it is.  

Assume it is a square array.
determine if the queens are safe from each other.
return true or false based on their group safety.
*/

// Sample 2D array representing the chessboard:

const boardCreator = require("./scratch");
const arrOfArrays = boardCreator(8, 2);
console.log(arrOfArrays);

// const arrOfArrays = [
//   [{ name: "queen1" }, {}, { name: "queen2" }], // Row 1 with two queens
//   [{}, {}, {}], // Row 2 with no queens
//   [{}, {}, {}], // Row 3 with no queens
// ];

// Function to check if queens are safe:

function safeQueens(arr) {
  const length = arr.length; // Determine the size of the square array
  let queensArr = []; // Array to store positions of queens

  // Find the positions of the queens
  // Loop over the rows
  for (let i = 0; i < length; i++) {
    // Loop over the columns
    for (let j = 0; j < length; j++) {
      if (arr[i][j]) {
        // Check if there's a queen at the current position

        queensArr.push([i, j]); // Store the position of the queen
      }
    }
  }

  let xPos = 0; // Index for row position in queensArr
  let yPos = 1; // Index for column position in queensArr

  // Check each pair of queens to see if they can attack each other
  for (let i = 0; i < queensArr.length; i++) {
    // Compare the current queen with all other queens
    for (let j = i + 1; j < queensArr.length; j++) {
      // Check for same row or same column attack
      if (
        queensArr[i][xPos] === queensArr[j][xPos] || // Same row
        queensArr[i][yPos] === queensArr[j][yPos] // Same column
      ) {
        return false; // Queens can attack each other, return false
      }

      // Check for diagonal attack
      if (
        Math.abs(queensArr[i][xPos] - queensArr[j][xPos]) === // Row difference
        Math.abs(queensArr[i][yPos] - queensArr[j][yPos]) // Column difference
      ) {
        return false; // Queens can attack each other diagonally, return false
      }
    }
  }

  return true; // If no queens can attack each other, return true
}

// Example usage:
console.log(safeQueens(arrOfArrays)); // Check the safety of the queens on the board
