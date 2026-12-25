# jQuery Effects

[Back to Goals](00_goals.md)

Now that we've seen some attributes, let's move on and see some jQuery effects. 

Like before add the following starter code:

1. Let's create a new folder called `'effects'`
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
## jQuery fadeOut(), fadeIn() & fadeToggle()

The `fadeOut()` method can make an element disappear, try this out on the `<img>` tag.

```js
$("img").fadeOut();
```

How do we get our image showing again? We use `fadeIn()`:

```js
$("img").fadeIn();
```

Just like `toggleClass()` was a combination method, so too is the `fadeToggle()` method: 


```js
$("img").fadeToggle();
```

<hr>