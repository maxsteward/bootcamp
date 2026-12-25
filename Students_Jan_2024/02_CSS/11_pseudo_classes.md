# CSS - Pseudo-Classes

[Back to Goals](./00_goals.md)

## Objective

So now we're going to be covering more advanced CSS concepts.

Beyond just colors and borders, you can actually build quite complex websites using CSS, and this includes animations.

In fact, CSS is so powerful, that you could (in theory) build animated films with it.

Check out this link for a Star Wars X-wing built with CSS:
- https://codepen.io/juliangarnier/pen/hzDAF

Let's check out one more website:
- http://www.species-in-pieces.com/

That was pretty cool to see, right? 

However, there are more practical uses for animations as a web developer.

Animations can help a user better understand what is going on and how to use the product more effectively (This is especially true for HTML forms).
- https://medium.com/bridge-collection/improve-the-payment-experience-with-animations-3d1b0a9b810e

## Pseudo-class Syntax

So this is where pseudo-classes come in. A pseudo-class is a keyword added to a selector that specifies a special state of the selected element.

This is the syntax:
```css
selector:pseudo-class {
   property:value;
}
```

## Pseudo-classes Exercise

Let's go ahead and try some examples.

Inside of you `HTML` folder, create a new folder called `pseudo-classes`.

Inside, create an `index.html` file and `styles.css` file in there.

Put in the boilerplate HTML code in the HTML file, and link the CSS file.

Next, add an `<h1>` element and a `<button>` element.

## Hover

The `:hover` selector is used to select elements when you mouse over them.

Try this example:

```css
h1:hover {
    background-color: purple;
}

button:hover {
    color: red;
}
```

## Focus

The :focus selector is used when the user selects input fields.

Add a input field in your HTML and try this example:

```css
input:focus {
    padding-bottom: 100px;
}

input:focus {
    background-color: red;
}
```
## Active

The `:active` selector is similar to `:focus`. The difference is that `:focus` persists when clicked, but `:active` does not.

```css
button:active {
    background-color: burlywood;
    font-size: 40px;
}

h1:active {
    font-size: 100px;
}
```

## Pseudo Exercise

As an exercise create a clickable button using some of the Psudeo-classes you have just learned. 

Experiment and create a couple more when finished.

**`Hint:`** Use a combination of the classes you just learned above!