# jQuery Attributes

[Back to Goals](00_goals.md)


So far, all the jQuery we have been using has been hard-coded into our javascript file.

How can we add interactivity to our html?

We can use jQuery `Attributes`, `Effects`, and `Events`.

Let's first start with Attributes.

1. Let's create a new folder called `'attributes'`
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

## jQuery attr()

The `attr()` method "Gets" or "Sets" the value of an attribute for an element. 
- reference: https://api.jquery.com/attr/

Test this out, by first adding the following `<img>` to your HTML.

```html
<img src="https://simply-delicious-food.com/wp-content/uploads/2019/06/chicken-fried-steak-2.jpg">
```

Inside of your `script.js` target the `<img>` tag and "Set" a new image for it. 

```js
$("img").attr("src", "https://farm8.staticflickr.com/7123/6873548082_be5bfe9f67_z.jpg");
```

Think about all the possibilities of how useful this could be. 

## jQuery val()

The val() method "Gets" or "Sets" the value of an element.
- https://api.jquery.com/val/

Add another input box, type password, with an id of "passWord"

Type something into the input box (do not hit return), and then run this in the console:

```js
$("#passWord").val()
```

What happened?

We can also update the text that appears in the input box. 
What is going on here?

```js 
$("#password").attr("type", "text").val("I love lasagna!");
```
Think about why might this command be useful when building a website?

## jQuery addClass()

The method `addClass()` does exactly what it might sound like it does. It will add a class to your element. 

Create a `styles.css` file and link it to your HTML.

Add the following style to the `CSS` file:

```css
.indicator{
    border: 8px solid green;
}
```
Now using jQuery, add the following class to the `<img>` tag:

```js
$("img").addClass("indicator");
```

## jQuery removeClass()

Just like the the previous method `'added'` a class, the method `removeClass()` can remove a class from an element.

Add the following to your CSS:

```css
.sandwich {
 	background-color: cyan;
}
```

Now remove the class using jQuery:
```js
$("li").removeClass("sandwich");
```

Use the devTools to see the changes. 

## jQuery toggleClass()

The `toggleClass()` method is a combination of `addClass()` and `removeClass()`. If the class does not exist then `toggleClass()` will add it. Otherwise, it will remove it. 

Use the `<img>` tag from before. It already has the `'indicator'` class on it.

Add this following to you JavaScript file:

```js
$("img").toggleClass("indicator");
```

<hr>