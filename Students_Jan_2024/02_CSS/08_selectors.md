# CSS Selectors

[Back to Goals](./00_goals.md)

CSS Selectors allow us to precision target HTML elements. Whether you're styling a personal blog or a complex web application, a solid understanding of CSS selectors is essential for achieving your desired design.

## The Universal Selector - The Star Selector

Let's begin with the universal selector, often referred to as the "star selector." This selector targets every element on a page, allowing you to apply styles globally.  For example,

```css
* {
   margin: 0;
   padding: 0;
}
``` 

Here, we reset the default margin and padding values, which are typically provided by web browsers. Visit devtools and check out where each property is coming from. Some of the properties come from the browser (a.k.a. the user agent).

By using the star selector, you can reset these default values to zero, ensuring a consistent starting point for your styling.

These margin and padding resets are sometimes applied to the body and inherited from there as well. In some cases you may apply these resets to individual element types, if needed.

## Descendant Selectors

Descendant selectors are a common and powerful way to select elements nested within other elements. They allow you to apply styles to elements within a specific context without affecting other elements on the page.

For instance, consider the following example:

```css
li a {
   color: green;
}
``` 

This code selects all anchor (`<a>`) tags inside list item (`<li>`) tags. It's important to understand that descendant selectors help you write specific and targeted CSS rules. The developer gets to choose which elements should be affected without affecting all elements of a certain type on the page. This enhances code readability and maintainability. 

Caution: Avoid overly complex selectors for clarity.

To illustrate, consider the following HTML and CSS:

**HTML:**
```html 
<li>
  <a>What color am I?</a>
</li>

<li>What color am I?</li>

<li>
  <a>What color am I?</a>
</li>

<a>What color am I?</a>
``` 

**CSS:**
```css
li a {
   color: green;
}
``` 

When applied, this CSS rule will turn all anchor tags inside list items green without affecting other anchor tags on the page, as shown here:

<img src="./assets/css_selectors_descendant1.png" alt="" width="40%" style="border: 1px solid black;">

Other type of combinator 

## Direct descendant Selector

The select the immediate children, but not the grandchildren and more, you may use the direct descendant selector as follows:

**HTML:**
```html 
<div>
  <p>What color am I? I'm a child.</p>
</div>

<p>What color am I? I'm not a descendant</p>

<div>
   <div>
      <p>What color am I? I am a grandchild</p>
   </div>
</div>
``` 

**CSS:**

```css
div > p {
   color: green;
}
``` 

Add these to your dev environment and test how to they render in a browser. Remove the `>` and see if the behavior changes.

## Sibling Selector

Sibling selectors only select elements that are at the save hierarchy in the browser.

There are two types of sibling selectors:

1. Adjacent Sibling
2. General Sibling

An example of adjacent sibling selectors is:

```css
div + p {
   color: blue;
}

```

Here the `<p>` element has to be next to a `<div` element to get selected.

An example of general sibling selectors is:

```css
div ~ p {
   color: blue;
}

```

Here the `<p>` element has to be at the same level as a `<div` element to get selected.

## Attribute Selectors

Attribute selectors allow you to target elements based on their attributes. Here are a couple of examples:
```css
a[href="http://www.facebook.com"] {
   color: orange;
}

input[type="text"] {
   color: blue;
}
``` 

In the first example, any anchor tags with links to "[http://www.facebook.com](http://www.facebook.com/)" will have text that would be styled with an orange color. In the second example, all input boxes with the attribute `type="text"` will have text that appears in blue color.

You can see this in action in your HTML:

**HTML:**
```html
<a href="http://www.facebook.com">Facebook</a>
<br />
<input type="text">What is your name?</input>
``` 

And in your CSS:

```css

a[href="http://www.facebook.com"] {
   color: orange;
}

input[type="text"] {
   color: blue;
}
``` 

Attribute selectors are a flexible way to style elements based on specific attributes they possess.

## :nth-of-type() Selector

The `:nth-of-type()` selector enables you to select elements that are the nth element of their parent. Here's an example:

```css
p:nth-of-type(3) {
   background: red;
}
``` 

In this code, the third `<p>` tag will have a red background. When applied to the following HTML:
```html
<p>I am 1</p>
<p>I am 2</p>
<p>I am 3</p>
<p>I am 4</p>
<p>I am 5</p>
<p>I am 6</p>
```

This CSS rule gives the third paragraph a red background.

Web browsers typically provide default margins and paddings for various elements. When you reset them using the star selector, you ensure a consistent starting point for your styling.

You can also use the `:nth-of-type(3n)` notation to select every third paragraph and apply additional styles:

```css
p:nth-of-type(3n) {
   font-weight: bold;
   font-size: 36px;
}
```

Now, every third paragraph is bold and larger.

## :nth-child() Selector

The `:nth-child()` selector operates in a similar fashion to `:nth-of-type()`, with a slight difference. It targets the nth child of its parent element. Consider this example:

Add this line of code **above** your `<p>` tags:


```html
<div>I am a div!!!!</div>
```

Now, observe what happens. Comment out your `:nth-of-type()` CSS and add this code:

```css
p:nth-child(3) {
   background: red;
}

p:nth-child(3n) {
   font-weight: bold;
   font-size: 36px;
}
```

What's going on? Add the following between the 2nd and 3rd `<p>` tags:

`<li>List item!!!</li>` 

What do you notice? Now, uncomment the `:nth-of-type()` CSS and comment out the `:nth-child()` code. What do you notice?

The key difference is that `:nth-child()` selects elements based on their position among siblings, whereas `:nth-of-type()` selects elements based on their type among siblings. Web browsers typically provide default margins and paddings for various elements. When you reset them using the star selector, you ensure a consistent starting point for your styling.

## Exploring nth-of-type()

You can further experiment with the `:nth-of-type()` selector. Try changing the number inside the `:nth-of-type()` and using keywords like `odd` or `even`. What happens?

You can also explore other ways to specify which elements should be selected.

**Note:** The following slide uses `:nth-child()`, but it works the same way for `:nth-of-type()`

<img  src="./assets/cssIntro/css11.png"  width="70%"  style="border: 1px solid black">

## Additional Resources

For reference, you can consult the CSS Selector Reference at [W3Schools](https://www.w3schools.com/cssref/css_selectors.asp).
Great to refer back to as a cheat sheet when needed. 

<img  src="./assets/cssIntro/css17.png"  width="70%"  style="border: 1px solid black">
