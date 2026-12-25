## Where Do We Put Our CSS Rules?

[Back to Goals](./00_goals.md)

There are three options for organizing your CSS:

1.  Inline CSS
1.  Internal CSS
1.  External CSS (most common)

Inline and internal CSS allow us to include CSS code within our HTML file. External CSS is a standalone file, which is linked to the html file.

Let's learn about these using some examples:

### Exercise 1: CSS External Stylesheet

To create an external CSS stylesheet, follow these steps:

1.  Navigate to your `bootcamp\CSS` folder. If you don't have one, create the CSS folder.
1.  Create a new folder named `exercise1`.
1.  Inside the `exercise1` folder, create an `index.html` file. Add boilerplate html.
1. Create a `styles` folder.  Create a `style.css` file inside the `exercise1\styles` folder. This file will hold your CSS code.
1.  Connect `style.css` to your HTML file using a `<link>` tag. To do so, modify the `<head>` section of your `index.html` file as follows:

Now, add the following code to your `index.html` file:

```html
<html>
    <head>
       <title>My website</title>
       <link rel="stylesheet" href="styles/style.css">
    </head>
    
    <body>
        <h1>Hey guys, how's it going?</h1>
    </body>
</html>
``` 

Now, open your `style.css` file and add the following CSS code:

```CSS
body {
   background: blue;
}
``` 
Using live/five server, verify that your CSS rule is being followed by the browser. What is the background color now? Is the external rule being followed? Check the devtools styles tab.

## Exercise 2: CSS Internal style tag

Continuing from Exercise 1, add a `style` tag in the `head` section of the html.  Add a `background color` rule to it as follows:

```html
<!DOCTYPE html>
<html>
   <head>
       <title>My website</title>
       <link rel="stylesheet" href="styles/style.css">
       <style>
          body {
            background: yellow;
          }
       </style>
   </head>  
   <body>
       <h1>Hey guys, how's it going?</h1>
   </body>
</html>
``` 

Through the live server, check which background color rule is being followed. Check the rendered style for background-color in the devtools styles tab. Of the two background rules, which one is being rendered?

### Exercise 3: CSS Inline Styles

Now, add the following code to your `index.html` file:

```html
<html>
    <head>
       <title>My website</title>
       <link rel="stylesheet" href="styles/style.css">
       <style>
          body {
            background: yellow;
          }
       </style>
    </head>
    
    <body style="background: green;">   <!-- notice this -->
        <h1>Hey guys, how's it going?</h1>
    </body>
</html>
``` 

Using live/five server, verify that your CSS rule is being followed by the browser.

## Cascading Rules

Cascading rules in CSS determine how conflicting styles are resolved when multiple styles are applied to the same element. The three types of styles in CSS are inline, internal, and external styles.

**Inline styles** have the highest specificity and will override any other styles applied to the same element.

**Internal styles** have a higher specificity than external styles but a lower specificity than inline styles. If there are conflicting styles between internal and external styles, the internal styles will take precedence.

**External styles** have the lowest specificity and will be overridden by inline and internal styles.

When multiple styles are applied to the same element, the cascading rules determine which style takes precedence. The rules are as follows:

1. Inline styles have the highest precedence and will override any other styles applied to the same element.
   
2. If there are conflicting styles between internal and external styles, the internal styles will take precedence.
   
3. If there are multiple external stylesheets linked to the same HTML document, the last stylesheet linked will take precedence.
   
4. If there are conflicting styles within the same stylesheet, the style that appears last in the stylesheet will take precedence.

It's important to note that specificity is also a factor in determining which style takes precedence. The more specific a selector is, the higher its precedence. For example, a style applied to an element with an ID selector (`#example`) will have a higher precedence than a style applied to an element with a class selector (`.example`). We will investigate this more in this CSS learning module.

## Overriding Styles

How can you make the external styles have the highest precedence? In your above exercise, try the `!important` rule with the external style.css as follows.  Is the rule being followed now?

```CSS
body {
   background: blue !important;
}
``` 

Note: important tag may be used very sparingly to override the CSS provided, when no other option is available. Don't use it routinely as it would not allow the remaining rules to be rendered.

