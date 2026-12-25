[Back to goals](./00_goals.md)

## JavaScript Algorithms

What are they?

Everything we do with coding involves problem solving. And the way we solve these problems are with algorithms. Sometimes referred to as "algos".

The official definition is:

- "a process or set of rules to be followed in calculations or other problem-solving operations, especially by a computer". - Oxford Dictionary

### Scenario:

Imagine you are given this scenario by your boss:

- They are combining two offices and he is giving you a list of
  employees from both offices. However, some of these
  employees have worked in BOTH offices so some of these
  names are duplicated. He wants ONE list of all employees
  so he can give to the new HR Manager.

**QUESTIONS:**

How would you go about this?

What are some questions you may need to ask?

What are some strategies you may want to attempt?

## JavaScript Decomposition

The best way to solve a problem like this is to `decompose` it - take a problem and break it down to smaller parts.

Think about painting a wall. Do you just wake up and start painting? Probably not. What steps do you take to get the wall painted?

Let's break this down using Decomposition:

1. Decide on a color
   - Research -
     - online,
     - at a paint store,
     - recommendations, etc…
1. Buy supplies
   - Paint brush
   - paint pan,
   - painter's tape
   - paint cleaner
   - drop cloth
   - paint
1. Prep the wall
   - Tape edges
   - cover windows
   - door knobs, hinges, light switches
1. Prepare the paint
   - Shake, stir, pour into pan
1. Paint the wall
   - Edges first?
   - Roller in the middle?
   - Corners first?
1. Examine work
   - Looks good - clean up
   - Else - touch up and second coat - repeat painting the wall
1. Clean up
   - Wall
     - Remove drop cloth
     - Remove tape
   - Paint supplies
     - Clean brushes
     - Clean paint pan
     - Wash out rollers

What are we missing?

How might this translate to coding?

1. Decide on a color - this could be the research on various methods and libraries we might need to build our code. Do we need arrays? Objects? Simple primitives?
1. Buy supplies - variables and data structures we may need
1. Prep the wall - testing
1. Prepare the paint - error handling
1. Paint the wall - write actual functions and algorithms
1. Examine work - user testing, how can we break our code?
1. Clean up - how to make code more efficient? Increase performance?

If we have set up our testing, we can make these changes and know right away if there are issues to be resolved.

## JavaScript Pseudo Code

We can also use pseudo code in addition to decomposition.

This can be written in many ways.

`According to Wikipedia` - **_In computer science, pseudocode is a plain language description of the steps in an algorithm or another system._**

This is "code" written for humans to understand, not computers.

This "code" can be written in many ways.

## JavaScript Pseudo Code Example

Problem:

- How do we print out all numbers between -10 and 10 but only if they are NOT multiples of 3?

What questions do you have?

What might your strategy be?

How would we write some pseudo code to write this algorithm?

Using Decomposition we can break down the problem into smaller tasks.

Decomposition:

1. Need to print out numbers -10 through 10.
   - BUT only if they are NOT multiple of 3's
   - Could use an iterator - for loop or while loop
     - Use this to test if ALL numbers are printed
1. Need to determine if number is a multiple of 3
   - Could use modulus to determine if there is a remainder if number divide by 3
     - If there is a remainder, then not a multiple of 3
       - Print number
     - If there is no remainder, then it IS a multiple of 3
       - DO NOT print number

Let's create an algorithm loop:

- Loop through numbers -10 through 10
  - Test to see if number is multiple of 3
    - Print out if true
    - Skip if false

Now convert the pseudo to real code:

```js
for (let i = -10; i <= 10; i++) {
  if (i % 3 != 0) {
    console.log(i);
  }
}
```

## JavaScript Pseudo Code Example Cont'd

There has been a change. The client wants this to be:

- a reusable algorithm that takes two arguments representing the start and end numbers and a third argument which will be used to test multiples.

For example, they only want those numbers which are NOT multiples of 9 ranging from -10 to 20. AND they want them in one line so is easier to read.

- What questions do you have now?
- What strategies do we need to think through?
- What issues do you see that were not part of the original algorithm?

`PSEUDO CODE:`

- a function - 3 arguments (start, end, dividend)
  - Loop through numbers start through end
    - Test to see if number is multiple of dividend
      - Print out if true
      - Skip if false

What issue do we start to have?

What if the parameters of the function are not even numbers? Maybe we should test for that BEFORE we loop through them:

- a function - 3 arguments (start, end, dividend)
  - `Test to see if start, end, and dividend are numbers`
    - `If false, end function`
  - Loop through numbers start through end
    - Test to see if number is multiple of dividend
      - Print out if true
      - Skip if false

But we are still missing a piece of the requirements:

- MUST be displayed as one line, not on multiple lines.

What are some ideas of solving this issue?

How about an array?

What array methods might we be able to use?

- a function - 3 arguments (start, end, dividend)
  - `Create an array`
  - Test to see if start, end, and dividend are numbers
    - If false, end function
  - Loop through numbers start through end
    - Test to see if number is multiple of dividend
      - `If true, append to array`
      - Skip if false
  - `Display array`
- `Invoke function`

This seems correct, lets give it a shot:

```js
getNumbers = (start, end, dividend) => {
  let numArr = [];
  for (let i = start; i <= end; i++) {
    if (i % dividend != 0) numArr.push(i);
  }
  console.log(numArr);
};

getNumbers(-10, 10, 3);
```

What if we do this:

```js
getNumbers("dog", "cat", 3);
```

Or this:

```js
getNumbers(10, -10, 3);
```

And how is our result being displayed if we DO pass in the correct arguments?

We need to addres these issues:

```js
getNumbers = (start, end, dividend) => {
    if (isNaN(start) || isNaN(end) || isNaN(dividend)) return false;
    if (start > end) return false;
    let numArr = [];
    for (let i = start; i <= end; i++) {
        if (i % dividend != 0) numArr.push(i);
    }
    console.log(numArr.join(","));
};

getNumbers(-10, 10, 3);
getNumbers("dog", "cat", 3);
getNumbers(10, -10, 3);
```

But how does the user know there is an issue?

Do they just guess?

```js
getNumbers = (start, end, dividend) => {
    if (isNaN(start) || isNaN(end) || isNaN(dividend))
        return "Argument(s) not a number";
    if (start > end) return "End number needs to be greater than starting number";
    let numArr = [];
    for (let i = start; i <= end; i++) {
        if (i % dividend != 0) numArr.push(i);
    }
    return numArr.join(",");
};

console.log(getNumbers(-10, 10, 3));
console.log(getNumbers("dog", "cat", 3));
console.log(getNumbers(10, -10, 3));
```

Test this example with a client:

Run your code with the following:
```js
console.log(getNumbers(-10, 20, 9));
```

You should get:
- -10,-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,19,20

<hr><hr><br>
