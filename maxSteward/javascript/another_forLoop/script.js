//
// Write a for loop wrapped in a function that starts at 1 and ends at 20.
// If the current number is divisible by 3, print "Fizz". If the current number is divisible by 5, print
// "Buzz". If the current number is divisible by both 3 and 5, print "FizzBuzz".
// Otherwise, print the number.
// If you finish early, try to use the ternary operator to make your code more concise.

function forLoop() {
  for (let i = 1; i < 20; i++) {}
}

// alt: const forLoop = () => {}

if (i % 3 === 0) {
  // if i divided by 3 has no remainder, print 'fizz'
  console.log(`Fizz`);
} else if (i % 5 === 0) {
  console.log(`Buzz`);
}
