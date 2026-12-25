# Positioning - Abolute vs. Relative

[Back to Goals](./00_goals.md)

Relative and Absolute positioning can be tricky, but learning how to use them properly will allow you to position elements on top of one another.

Let's take a look at a demo to demonstrate how it works.

## Relative Positioning Exercise

In your HTML file, add this code. We'll make two divs.

```html
<!DOCTYPE html>
<html lang="en">
<head>
   <title>Positioning</title>
   <link rel="stylesheet" href="styles.css">
</head>
<body>
   <div class="div1"></div>
   <div class="div2"></div>
</body>
</html>
```
In your CSS file, add this code. Notice that we will comment out two lines for now.

```css
.div1 {
   height: 200px;
   width: 200px;
   background: green;
   /* position: relative;
   top: 60px;  */
}

.div2 {
   height: 200px;
   width: 200px;
   background: red;
}
```

You should now a green and red box on the screen like so:

<img src="./assets/cssPseudo/pseu1.png" width="40%" style="border 1px solid black">

Now uncomment the commented code in the CSS. What happens?

<img src="./assets/cssPseudo/pseu2.png" width="80%" style="border 1px solid black">

The green div is positioned 60px lower, and covering up part of the red div.

<img src="./assets/cssPseudo/pseu3.png" width="40%" style="border 1px solid black">

We are adding 60px to the top of the green div, which is going to push it down.

<img src="./assets/cssPseudo/pseu4.png" width="60%" style="border 1px solid black">

When you apply position: relative on an element, it now has access to four properties: `top`, `bottom`, `right`, and `left`.

For example, this code will move the green div to the right because you are adding to 100px the left side:

```css
position: relative;
left: 100px;
```

## Absolute Positioning Exercise

Now let's look at absolute positioning. Absolute positioning allows us to move an element inside of a parent element.

Add this code to your HTML file. We'll make a div inside of a div.

```html
   <div class="container">
      <div class="innerdiv"></div>
   </div>
```

In your CSS file, add this code. Notice that we will comment out two lines for now.

```css
   .container {
      height: 300px;
      width: 300px;
      background: grey;
      position: relative;
   }

   .innerdiv {
      height: 100px;
      width: 100px;
      background: red;
      /* position: absolute; */
      /* top: 30px; */
   }
```
- **Note:** The parent element needs to have `position: relative` in order for us to be able to move the inner div.

This is what we should see. The child element starts off at the top left corner.

<img src="./assets/cssPseudo/pseu5.png" width="40%" style="border 1px solid black">

---

Now un-comment your CSS code. We add 30px to the top, so now the red div moves down. No surprises. 

<img src="./assets/cssPseudo/pseu6.png" width="40%" style="border 1px solid black">

But what happens when we change the code on the inner div to be `bottom: 0`? Why does this happen? The inner red div is positioned at the bottom of the container div, since we gave it a bottom rule with a value of 0. Note that when you provide a value 0, you do not have to provide units. You do not specify `bottom: 0px;`

<img src="./assets/cssPseudo/pseu7.png" width="60%" style="border 1px solid black">

---

And what happens when we change the code on the inner div to be `right: 0`? Is this what you expected?

<img src="./assets/cssPseudo/pseu8.png" width="60%" style="border 1px solid black">

## Conclusion: 

In CSS, absolute and relative positioning are two different ways to position elements on a web page.

**Relative positioning** is used to position an element relative to its normal position in the document flow. When you apply relative positioning to an element, you can use the `top`, `bottom`, `left`, and `right` properties to move the element up, down, left, or right from its normal position. The element still takes up space in the document flow, and other elements are positioned as if it were still in its normal position.

**Absolute positioning**, on the other hand, is used to position an element relative to its nearest positioned ancestor. What does it mean to say "positioned ancestor"?  It means the containing element to the subject element has a position rule applied to it. 

When you apply absolute positioning to an element, you can use the `top`, `bottom`, `left`, and `right` properties to position the element relative to its nearest positioned ancestor. If there is no positioned ancestor, the element is positioned relative to the initial containing block (usually the body element). The element is removed from the document flow, and other elements are positioned as if it were not there.

In summary, the main differences between absolute and relative positioning are:

- Relative positioning moves an element relative to its normal position in the document flow, while absolute positioning moves an element relative to its nearest positioned ancestor.
- Relative positioning does not remove the element from the document flow, while absolute positioning does.
- Other elements are positioned as if the element were still in its normal position with relative positioning, while other elements are positioned as if the element were not there with absolute positioning.

It's important to use these positioning methods appropriately, depending on the layout and design of your web page.

Now that you have learned about Relative vs. Absolute positioning, we shall see if we can replicate this again but experiment and use some pseudo-classes in the mix in one of our homework exercises.

<hr><br>