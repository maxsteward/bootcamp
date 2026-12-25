[Back to goals](./00_goals.md)

# Javascript - Homework 3

## For Loops

1. Write a for loop starting from 1 and goes upto 10 and prints (console.logs) these numbers out, each on a new line.

1. Write a for loop starting from 5 and goes upto 10 and prints (console.logs) these numbers out, each all on the same line, e.g. (1, 2, 3, 4, 5)

1. Write a for loop starting from -10 and goes upto 10 and prints (console.logs) these numbers out.

1. Repeat the above task, but now it skips the numbers that are multiples of 3.

1. Write a for loop without an initializer, but using a index variable (i) which is defined outside the for loop. What issues do you see with this approach? What if you had another loop in the same program, using i?

1. Write a for loop that prints out from A ... Z in order, by looking up the ASCII table.  (Hint: use the charAt function to convert from numbers to alphabetical charaters).

1. Write a JavaScript program to construct the following pattern, using a nested for loop.

```
    *  
    * *  
    * * *  
    * * * *  
    * * * * * 
```

## While Loops

1. Write a while loop that prints out from A ... Z in reverse order, without looking up the ASCII table.  (Hint: use the charAt, charCodeAt methods).

1. Write a while loop that prints out "Good afternoon to you ..." every second.  Break the loop when the time hits top of the minute (e.g. 5:54:00 pm, if it was begun at 5:53:23 pm).

1. Write a while loop that prompts the user for a number, and prompts the user if they would like to enter another number Y/N. You should add the number entered to a sum ONLY after checking if the number is valid and not a char. The loop should terminate once the user enters "No" and display the sum of the numbers, should also display the average of the numbers.


## Other Loop Forms 

Note: Please come back to the following exercises after going over JS Objects later in this series. Put it on your todo list.

Please review the other loop forms

### 1. [Array.prototype.forEach](https://www.w3schools.com/jsref/jsref_foreach.asp)

<div style="margin-left: 40px;">

Write a JavaScript function that takes an array of numbers as input and prints each number squared using the `forEach` method.

Here's a skeleton of the function to get you started:

```javascript
function printSquares(numbers) {
    // Your code here
}

printSquares([1, 2, 3, 4, 5]); // Should print 1, 4, 9, 16, 25
```

Fill in the `printSquares` function to complete the exercise. Remember, the `forEach` method calls a provided function once for each element in an array, in order.

</div>

### 2. [for ... in loop](https://www.w3schools.com/js/js_loop_forin.asp)


<div style="margin-left: 40px;">
Please complete the above exercise , using a `for .. in` loop.

</div>

### 3. [for ... of loop](https://www.w3schools.com/js/js_loop_forof.asp)


<div style="margin-left: 40px;">

Write a JavaScript function that takes an array of strings as input and prints each string in uppercase using the `for...of` loop.

Here's a skeleton of the function to get you started:

```javascript
function printUppercase(strings) {
    // Your code here
}

printUppercase(["hello", "world"]); // Should print "HELLO", "WORLD"
```

Fill in the `printUppercase` function to complete the exercise. Remember, the `for...of` loop iterates over the values of an iterable object, such as an array.

</div>

