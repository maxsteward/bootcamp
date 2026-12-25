# Homework

## Homework #1 - Greetings

Create an `index.html` and a `script.js` file. When the `index.html` page is opened, the user should be prompted with three pop boxes that ask the following questions:

* Please enter your name.
* What is your favorite snack?
* What is your favorite drink?

After the user inputs the data, a message should display as an alert "Hi there _______, it seems that you enjoy eating _______ and drinking ________!"

The blanks should be filled with text that the user wrote.

<hr><hr><br>

<h2 align="center"><a name="hw2"></a>Homework #2 - The Function</h2>

Create an index.html and a script.js file. When the index.html page is opened, the user should be prompted with three pop boxes that ask the following questions:

* Tell me your name.
* Give me a number.
* Give me another number.

You will then need to create <u>TWO</u> functions in your script.js file. 

The first function takes the name and returns a sentence that says "You are going to have a wonderful day, _____."

The second function should return another sentence that says "By the way, the sum of your numbers is _____." The blank should be the sum total of the two numbers that were entered by the user.

You should be familiar with the differences between strings and integers, and how to convert them from one to the other.

Also, you need to handle any errors that may arise. An error should be logged to the console, using `console.error`

<hr><hr><br>

<h2 align="center"><a name="hw3"></a>Homework #3 - The Array</h2>


This homwork will not be a "real" website per se, but rather is meant to give you practice on how to think logically using JavaScript.

Create a `index.html` and `script.js` file. When the index.html page is opened, the user should be prompted with three pop boxes that ask the following questions:

* Give a number.
* Give a another number.
* Give a number again.

Then create a for loop that adds all the numbers together, and creates an alert that states "The sum of all of your numbers is
_____."

Also, you need to handle any errors that may arise.

<hr><hr><br>

<h2 align="center"><a name="hw4"></a>Homework #4 - Rotating Background</h2>



For this homework we are going to build a single page website that has a rotating background image with some text splashed across it..

* The background image should rotate every 3 seconds. 
* The text should be 54px.
* The text should have a width of 900px.

In order to make the images rotate, you'll need to be familiar with JavaScript and how to:
* Work with functions
* Work with arrays, as well iterating through them
* work with JavaScript DOM elements
* Use conditional statements

* SCREENSHOT: (your code will rotate through these images in order)

<img src='./assets/rotatingBackground/img/screen1.png' width="60%" >
<img src='./assets/rotatingBackground/img/screen2.png' width="60%">
<img src='./assets/rotatingBackground/img/screen3.png' width="60%">

#### ASSETS NEEDED
- [Image 1](./assets/rotatingBackground/img/background1.jpg)
- [Image 2](./assets/rotatingBackground/img/background2.jpg)
- [Image 3](./assets/rotatingBackground/img/background3.jpg)

<hr><hr><br>

<h2 align="center"><a name="hw5"></a>Homework #5 - Image Gallery</h2>



In this homework, you will build a simple image gallery. When we press on the buttons, they will rotates through a set number of images that will coninually rotate forward or backward depending on which button is clicked - `next` or `previous`. 

This is often called a carousel.

The body of the page should:
- Use the same layout from CSS Homework 4 (maybe in previous week), minus the previous image of the clifftop house.
- Use the `onClick` attribute in HTML
- Images should ONLY change when buttons are clicked
- There are two buttons - `PREV` and `NEXT`
	- When the user clicks prev, they are taken back to the previous image
	- when the user clicks next, they are taken forward to the next image
	- You are creating an 'endless' loop of images no matter which button the user clicks


With Javascript, you should:
- Use functions and know how to pass arguments into them
- Work with JavaScript DOM elements
- Use conditional statements
- Use an array to hold your images
- SCREENSHOT (one page)

  <img src='./assets/imageGallery/img/screen1.png' width="90%">
  <img src='./assets/imageGallery/img/screen2.png' width="90%">

#### ASSETS NEEDED
- [Image 1](./assets/imageGallery/img/1.jpg)
- [Image 2](./assets/imageGallery/img/2.jpg)
- [Image 3](./assets/imageGallery/img/3.jpg)
- [Image 4](./assets/imageGallery/img/4.jpg)
- [Image 5](./assets/imageGallery/img/5.jpg)
- [Image 6](./assets/imageGallery/img/6.jpg)

<hr><hr><br>

<h2 align="center"><a name="hw6"></a>Homework #6 - The Clock</h2>



In this project, we'll build a beautiful clock that displays the time and changes background color every second.

The body of the page should:
- Rotate through the following colors: 
  - '#4FC3F7', '#29B6F6', '#03A9F4', '#039BE5', '#0288D1', '#0277BD', '#01579B',
  - '#9575CD', '#7E57C2', '#673AB7', '#5E35B1', '#512DA8', '#4527A0', '#311B92',
  - '#7986CB', '#5C6BC0', '#3F51B5', '#3949AB', '#303F9F', '#283593', '#1A237E',
  - '#64B5F6', '#42A5F5', '#2196F3', '#1E88E5', '#1976D2', '#1565C0', '#0D47A1'

With JavaScript, you will:
-  need to use functions (and perhaps even have a function within a function)
-  need to use a new Date object to get the time
-  need to know how to get the seconds, minutes, and hour
-  need to know how to correct format the time
-  need to use conditional statements
-  need to know how to set interval to get the time every second
-  SCREENSHOT (colors will change every second)

    <img src='./assets/theClock/img/clockImage.png' width="60%">

<hr><hr><br>

<h2 align="center"><a name="hw7"></a>Homework #7 - Bonus</h2>



If you have completed all the above projects and want more practice, please reach out to an instructor and we can link you to more projects as well as various exercises for more practice.

<hr><hr><br>

# Recommended Resources<a name="resources1"></a>

## JavaScript Tutorial Alternatives<a name="resource2"></a>



At this time in the Bootcamp, it is strongly recommended to follow along with the readings and CoderVox.

However, some people have found the follwoing two alternatives very helpful.

The Bootcamp will be based on CoderVox but please feel free to use the follwoing and related materials in place of CoderVox:

[New Ninja - YouTube](https://www.youtube.com/playlist?list=PL4cUxeGkcC9i9Ae2D9Ee1RvylH38dKuET)

OR

[You Don't Know JS](https://github.com/getify/You-Dont-Know-JS/tree/2nd-ed/get-started)

You will NOT have time for all three during the Bootcamp so please pick one: CoderVox, YouTube, or 'book' for now and go back and look at the others for reference as needed

## Code Wars<a name="resource3"></a>

Code Wars is a great way to practice your JavaScript (or any language) in a fun, level-building way.

It will be extremely beneficial to take some time and try out the following algorithms on Code Wars.

Highly recommended to do these following coding challenges and then sign up on Code Wars and do more coding challenges every day (at least once a week).

Not only is it fun, but you learn how to write code in many different ways.

The intent is not for you to necessarily do all these before the homeworks, BUT it is a way to get practice on the fundamentals.
Maybe do these in between each of the homeworks.

Also, the format is very similar to how some companies will send you interview whiteboarding. Good to see this now rather than later.

## LINK to sign up-> https://www.codewars.com

### Challenges:

Click on Challenges to be taken to Code Wars.

## 1. [Even or Odd Challenge](https://www.codewars.com/kata/53da3dbb4a5168369a0000fe/train/javascript)

    Create a function that takes an integer as an argument and returns
    "Even" for even numbers or "Odd" for odd numbers.

## 2. [Square Sum Challenge](https://www.codewars.com/kata/515e271a311df0350d00000f/train/javascript)

    Complete the square sum function so that it squares
    each number passed into it and then sums the results together.

    For example, for [1, 2, 2] it should return 9 because 1^2 + 2^2 + 2^2 = 9.

## 3. [Convert a Number into a Reversed Array](https://www.codewars.com/kata/5583090cbe83f4fd8c000051/train/javascript)

    Convert a number to a reversed array of digits.
    Given a random non-negative number, you have to return the digits of this number within an array in reverse order.

    Example: 348597 => [7,9,5,8,4,3]

## 4. [Smallest Integer](https://www.codewars.com/kata/55a2d7ebe362935a210000b2/train/javascript)

    Given an array of integers your solution should find the smallest integer.

    For example:

    Given [34, 15, 88, 2] your solution will return 2

    Given[34, -345, -1, 100] your solution will return -345

    You can assume, for the purpose of this kata, that the supplied array will not be empty.

## 5. [Abbreviate Two Word Name](https://www.codewars.com/kata/57eadb7ecd143f4c9c0000a3/train/javascript)

    Write a function to convert a name into initials. This kata strictly takes two words with one space in between them. The output should be two capital letters with a dot separating them.

    It should look like this:

    Sam Harris => S.H

    Patrick Feeney => P.F

<hr><hr>