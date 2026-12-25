// problem 1
// Your goal is to create a function that removes the first and last characters of a string. You're given one parameter, the original string. If the string has less than two characters, display the message: "There are not enough characters for testing"
// Example:
// "Testing" should return "estin"

function removeFirstAndLast(str) {
  if(str.length < 2) {
    return "string too short!!";
  }
  return str.slice(1, -1);
};

console.log(removeFirstAndLast("testing"));
