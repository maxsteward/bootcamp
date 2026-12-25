[Back to goals](./00_goals.md)

#  JavaScript - Homework 2

Please make sure you are keeping a folder structure as you progress through these readings and examples.

For this you may create a folder called `homework2` under the `javascript` parent folder. You may create one project setup `index.html`, `style.css`, `script.js`. Make sure each exercise is clearly defined via comments. 

Once you are done with an exercise make sure you comment it out so it does not interfere with other exercises.

## Exercise 1: String Length

**Problem:** Write a program that takes a user's input and checks if the input string has a length greater than 5 characters.

 - Prompt method
 - Store the user input from the prompt
 -  Check to see if the response from the user is less than 6 characters 
 -  Else check to see if the response is between 6 - 12 characters
 - Should display based the appropriate response based on length: "Oops try again to short!", "Perfect, you may proceed", "Too long! Try again."

## Exercise 2: Number Checker

**Problem:** Ask the user to enter a number and determine if it's even or odd.

-   Use the `prompt` method to get user input.
-   Store the user's number.
-   Check if the number is even or odd.
-   Display "Even" or "Odd" based on the number's parity.

## Exercise 3: Simple Calculator

**Problem:** Prompt the user to enter two numbers and perform a basic arithmetic operation (addition, subtraction, multiplication, or division).

-   Use the `prompt` method to get the user's input.
-   Store the two numbers and the desired operation.
-   Perform the selected arithmetic operation.
-   Display the result.

## Exercise 4: Vowel Checker

**Problem:** Prompt the user to enter a single character. Check if the character is a vowel (a, e, i, o, u) and log whether it's a vowel or not.

-   Use the `prompt` method to get user input.
-   Store the user's character.
-   Check if the character is a vowel by comparing it to a predefined list of vowels (a, e, i, o, u).
-   If the character is a vowel, display the character followed by " is a vowel."
-   If the character is not a vowel, display the character followed by " is not a vowel."

## Exercise 5: Temperature Converter

**Problem:** Ask the user to input a temperature in Celsius. Convert it to Fahrenheit using the formula `F = (C * 9/5) + 32`. Log the converted temperature in Fahrenheit.

-   Use the `prompt` method to get the user's input for the temperature in Celsius.
-   Store the temperature in Celsius.
-   Convert the temperature to Fahrenheit using the formula `F = (C * 9/5) + 32`.
-   Display the converted temperature in both Celsius and Fahrenheit with appropriate labels.
- Then display if the following based on the temperature
	-  "SUPER HOT"  temp >= 90
	-  "Hot"  temp < 90 && temp >= 80
	-  "Perfect" temp < 80 && temp >= 65
	-  "Chilly" temp < 65 && temp >= 45
	-  "ITS COLD!"  temp < 45

