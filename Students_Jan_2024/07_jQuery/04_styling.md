[Back to Goals](00_goals.md)

# jQuery - Styling

What if you wanted to style your html through jQuery? How could this be accomplished?

This is how we can manipulate styles with jQuery:

```js
$(selector).css(property, value)
```

Here are some examples. Try them with the HTML file you created. 

```js
$("h1").css("text-transform", "capitalize");
$("h1").eq(0).css("background-color", "blue");
$("h1").eq(2).css("border", "red 3px dotted");
```

## jQuery Styling Exercise

Suppose we wanted to change multiple properties and content only of our `second` header:

1. Background color needs to be orange.
1. Font size should be 48px.
1. Border should be solid green at 4px.
1. Content should now read "I have changed."

How would you do this?

We could define an object with these properties and pass that object as an argument into the jQuery CSS function. 

We can do the same with our content:
```js
let theStyles = {                          //using camelCase
  backgroundColor: "orange",
  fontSize: "48px",
  border: "4px solid green"
};

let content = "I have changed."

$("h1").eq(1).css(theStyles).text(content); //method chaining 
```

## jQuery Styling Holiday Exercise

Create a new parent folder & HTML file called `index.html`. 

Add the jQuery CDN.

Link your `script.js` file to this HTML. Add the following to your HTML:

```html
<div class="fun">Halloween</div>
<div id="food">Thanksgiving</div>
<div class="fun">Christmas</div>
<div>New Year's day</div>
```

In your `script.js` file: 

1. Select all divs and give them a blue background.
1. Select the div with id of "food" and give it a green border, solid 8px.
1. Select only the first div and give it a font color of yellow.
1. Select all divs with class "fun" and give them letter spacing of 25px and font size 30px.

`NOTE:` Please attempt the exercise before looking at the solution. 

`POSSIBLE SOLUTION:` 

```js
$("div").css("background", "blue");
$("#food").css("border", "8px solid green");
$("div:first-of-type").css("color", "yellow");

let theStyles = {
  letterSpacing: "25px",
  fontSize: "30px"
}

$("div.fun").css(theStyles);
```
---
---