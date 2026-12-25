# jQuery Events

[Back to Goals](00_goals.md)

Lastly, let us discuss events.

The following methods are used to register behaviors to take effect when the user interacts with the browser, and to further manipulate those registered behaviors.

Like before add the following starter code:

1. Let's create a new folder called `'events'`
1. Add your HTML and JavaScript files.
1. Make sure you have also added the jQuery CDN and tested that it is working.

Add the following HTML snippet to your HTML file:

```html
<h1>My Header</h1>
<ul>
   <li id="burger">Frito Pie burger</li>
   <li class="sandwich">Chicken fried steak sandwich</li>
   <li class="sandwich">Fried chicken sandwich</li>
</ul>
```

## jQuery click()

The `click()` method is how we can add a click listener to an element.

```js
$("img").click(function(){
 	alert("You clicked the image");
});
```
This makes all the `li's` disappear.

```js
$("li").click(function(){
 	$("li").fadeOut();
});
```

However, what if we don't want all of the `li's` to disappear? 

We can use the `"this"` keyword to make it clear that we only want to fade the `li's` that we click on:

```js
$("li").click(function(){
 	$(this).fadeOut();
});
```

## jQuery keypress()

`keypress()` is how we can add a keypress listener to an element:

```js
$("input").keypress(function(){
 alert("You are typing");
});
```

But we do not want it to run every time we hit a key?

Everything the user does in the browser has an `event` attached to it. Clicking, hovering, scrolling, etc…

We can work with the `event object` by passing it in as an argument. This object will contain all of the information about the `keypress event`.

```js
$("input").keypress(function(event){
 	console.log(event);
});
```

How can you get the value of what is entered with keypress?

`event` is an object that has a property of `which`.

`which` indicates the character code of the key that was pressed.

## jQuery event.which exercise

Write a jQuery command that creates an alert box that says `"You hit the enter button"` when the user hits the enter button when typing in the input box:

<img src="./assets/jQuery1.png" width="80%">


`NOTE:` Please attempt the exercise without looking at the solution.

`POSSIBLE SOLUTION:` 

```js
$("input").keypress((event) => {
if (event.which === 13)
   alert("You hit the enter key.");
});
```

<hr>