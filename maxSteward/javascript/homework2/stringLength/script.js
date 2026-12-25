
// <------Exercise 1: String Length------->

// // write a program that takes a user's input and checks if the input string has a length greater than 5 characters

// Prompt method
// Store the user input from the prompt
// Check to see if the response from the user is less than 6 characters
// Else check to see if the response is between 6 - 12 characters
// Should display based the appropriate response based on length: "Oops try again to short!", "Perfect, you may proceed", "Too long! Try again."



let userInput = prompt("Please enter a string:");
if (userInput.length < 6) {
    console.log("Oops, try again. It's too short!");

    // otherwise, if input is greater than or equal to 6, but less than or equal to 12...
} else if (userInput.length >= 6 && userInput.length <= 12) {

    // ...then log a message of success
    console.log("Perfect, you may proceed.");

    // for any other input, it would be too long, so log a message stating this
} else {
    console.log("Too long! Try again.");
}



