# jQuery - Selectors

[Back to Goals](./00_goals.md)

jQuery uses the same concept  of selectors that CSS does. Any selectors you can use with CSS, you can also use with jQuery.

You know you are using jQuery when you see the dollar sign: `$` in the code.

jQuery is actually written in JavaScript. Check out the uncompressed jQuery code here if interested:
- https://code.jquery.com/jquery-3.7.1.js

## Selectors

We use our selectors added to the `$` to access elements in the DOM, and to change them in some way.  For example,

```js
//Select all image tags
$("img");

//Select all elements with class of dog
$(".dog");

//Selects the element with id of menu
$("#menu");

//Selects all the a tags inside of list item
$("li a");
```

## Vanilla Selectors vs jQuery Selectors

Look at the differences here and see how much shorter the code is when using jQuery:

**Vanilla JavaScript:**

```js
let myHeader = document.getElementById("header");
let myHeader = document.getElementsByTagName("h1")[0];
let myHeader = document.querySelector("h1");
```

**jQuery:**

```js
let myHeader = $("#header");
let myHeader = $("h1").eq(0);
let myHeader = $("h1");
```

## Selector Exercise

Let's try a few selectors out.

1. Create a new folder called `'jQuerySelectors'`
1. Next add an HTML & JavaScript file along with your HTML boilerplate.
1. Add the jQuery CDN.
1. Add an `h1` with the text `"I am a big header"`

Let's alter the text of the `h1` and make `'header'` into `'first header'`

The changes to our HTML can be made in the `script.js` like so:
```js
$("h1").text("I am the first big Header")
```

Add the following to your HTML. What do you notice?

```html
<h1>I am the 2nd header</h1>
<h1>I am the 3rd header</h1>
```

How do we select ONLY the last `<h1>` tag and change the content to `"I am the last header."`

There are couple of ways to accomplish this: 

```javascript
$("h1").eq(2).text("I am the last header");
```

Or:

```javascript
$("h1").last().text("I am the last header");
```

What is happening here? 

Console log your `h1` and see what happens?

## Setters vs Getters

So far, we have been setting values. But we can also `'get'` values.

What do you expect to happen here?

```js
let result = $("h1").eq(1).text();
console.log(result); // what do you expect to see in the console?
```

If you expected the the contents of the 2nd `h1` to be displayed the in the console, then you are correct!

## Setters vs Getters Exercise

Try this out on your own now.

Add code to your script.js that uses `setTimeout()` to change the content of the second `<h1>` to the following after 3 seconds: `"I am a dog!"`

`NOTE:` Please try the exercise out before looking at the solution.


**Solution:**

```js
let changeFunc = () => $("h1").eq(1).text("I am a dog!");
setTimeout(changeFunc, 3000)
```

What happened? If you did not see the text change, try refreshing the page.

## jQuery Selector Reference

Reference:   
- http://api.jquery.com/category/selectors/

When you get a chance, take a few minutes to review the selectors list. 

Find out what options are available.  

Most of your front end tasks can be simplified to a single selector - action combo.


---
---