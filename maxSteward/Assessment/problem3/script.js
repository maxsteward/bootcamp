// create a function that takes in a string, the output of the function should repeat each character once

// take in a string

let input = "blah";
let output = "test";


function repeat () {

  // repeat each character once
for (let i = 0; i < input.length; i++) {
output = (input[i] + input[i]);

}

};
console.log(output);