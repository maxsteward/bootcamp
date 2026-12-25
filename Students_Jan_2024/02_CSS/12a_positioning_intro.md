# Positioning

[Back to Goals](./00_goals.md)

The position property specifies the type of positioning method used for an element.

There are five different position values:

1. static
1. relative
1. fixed
1. absolute
1. sticky

---

Let's discuss these position types in detail below. We shall work on exercises which further strengthen our understanding of positioning of elements on a web page.

1. **static**: 

    This is the default position property. That is, if you don't specify any position rule, it would be "static" by default.

    An element with `position: static;` is not positioned in any special way; it is always positioned according to the normal flow of the page. That implies, it gets positioned in the order in which it is written in the HTML. Block level elements start at the beginning of the next new line. Check out the description of inline vs. block elements later in this lesson.

    For example, if we have the following code
    
    **html:**
    
    ```html
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <link rel="stylesheet" href="style.css">
        <title>Document</title>
    </head>
    <body>
        <div class="one">Div 1</div>
        <p class="two">Paragraph 1</p>
        <section class="three">Section 1</section>
    </body>
    </html>
    ```

**css:**

```css
    div.one {
        background-color: lightblue;
        width: 50px;
        height: 50px;
    }

    p.two {
        background-color: lightgreen;
        width: 80px;
        height: 80px;
    }

    .three {
        background-color: yellow;
        width: 120px;
        height: 120px;
    }
```

We would render the following page:

<img src="./assets/positioning_static.png" style="border: 1px solid black;" width="60%;">

As you can see the positioning is kinda boring and expected. It just shows up at the start of the line in the order it has been created in the html.

---

2. **relative**:

Relative positioning is used to alter the position of an element away from where it would normally be positioned based on the order in which it is specified in the HTML.

Setting the `top`, `right`, `bottom`, and `left` properties of a relatively-positioned element will cause it to be moved from its normal position. 
    
Note: Other elements will not be adjusted to fit into any gap left by the element.

Example:

Let's look at an example, derived from the html used in the static example code above. We would only change the CSS as follows:

**css:**

```css
    div.one {
        background-color: lightblue;
        width: 50px;
        height: 50px;
    }

    p.two {
        background-color: lightgreen;
        width: 80px;
        height: 80px;
        position: relative;
        left: 50px;
    }

    .three {
        background-color: yellow;
        width: 120px;
        height: 120px;
        position: relative;
        left: 130px;
    }
```

Now having moved the 2nd and 3rd elements above, we have moved them from their normal position. We may use all of the top, bottom, left and right rules, as needed.

<img src="./assets/positioning_relative.png" style="border: 1px solid black;" width="80%;">

---

3. **fixed:**

An element with `position: fixed;` is **positioned relative to the viewport**, which means it always stays in the same place even if the page is scrolled. The viewport is the portion of the page that is visible to the user. The top, right, bottom, and left properties are used to position the element.

Note: A fixed element does not leave a gap in the page where it would normally have been located.


Example:

Let's look at an example, derived from the html used in the static example code above. We would only change the CSS as follows:

**css:**

```css
* {
    margin: 0;
    padding: 0;
}

div.one {
    background-color: lightblue;
    width: 50px;
    height: 50px;
}

p.two {
    background-color: lightgreen;
    width: 80px;
    height: 80px;
    position: fixed;
    top: 0;
    right: 0;
}

.three {
    background-color: yellow;
    width: 120px;
    height: 120px;
    position: relative;
    left: 130px;
}
```

In this example, we have moved the 2nd element out of the flow. We put it fixed relative to the viewport on the top right of the viewport. You may notice that the 3rd element has moved up to take up the space vacated by the 2nd element. 

<img src="./assets/positioning_fixed.png" style="border: 1px solid black;" width="80%;">

Even if we scrolled down, it would remain fixed to the top right of the viewport. To see this behavior we need to add more elements to the page, so we may scroll down, as shown below:

**html:**
```html
<body>
    <div class="one">Div 1</div>
    <p class="two">Paragraph 1</p>
    <section class="three">Section 1</section>
    <div class="four">Filler Div</div>
    <div class="four">Filler Div</div>
    <div class="four">Filler Div</div>
    <div class="four">Filler Div</div>
    <div class="four">Filler Div</div>
    <div class="four">Filler Div</div>
    <div class="four">Filler Div</div>
</body>
```

**css:**

```css
* {
    margin: 0;
    padding: 0;
}

div.one {
    background-color: lightblue;
    width: 50px;
    height: 50px;
}

p.two {
    background-color: lightgreen;
    width: 80px;
    height: 80px;
    position: fixed;
    top: 0;
    right: 0;
}

.three {
    background-color: yellow;
    width: 120px;
    height: 120px;
    position: relative;
    left: 130px;
}

div.four {
    background-color: lightpink;
    width: 160px;
    height: 160px;
}
```

<img src="assets/positioning_fixed.gif" width="50%" style="border: 1px solid black;">

---

4. **absolute:**

An element with `position: absolute;` is **positioned relative to the nearest positioned ancestor** (instead of positioned relative to the viewport, like fixed).

However; if an absolute positioned element has no positioned ancestors, it uses the document body, and moves along with page scrolling.

Note: Absolute positioned elements are removed from the normal flow, and can overlap elements.

Example:

Please study the provided code. You may try it in your dev environment for experimentation:

**html**:

We are adding an inner `div` (child) to the `section` element:

```html
<body>
    <div class="one">Div 1</div>
    <p class="two">Paragraph 1</p>
    <section class="three">
        <div class="inner">
            Inner div
        </div>
    </section>
</body>
```

**css**:
```css
* {
    margin: 0;
    padding: 0;
}

div.one {
    background-color: lightblue;
    width: 50px;
    height: 50px;
}

p.two {
    background-color: lightgreen;
    width: 80px;
    height: 80px;
    position: fixed;
    top: 0;
    right: 0;
}

section.three {
    background-color: yellow;
    width: 120px;
    height: 120px;
    position: relative;
    left: 130px;
}

div.inner {
    background-color: lightpink;
    width: 40px;
    height: 40px;
    position: absolute;
    top: 150px;
}
```

Please note that the immediate ancestor of the `div.inner` is `section.three` and it is "positioned". Now by varying the positioning properties of the `div.inner` we are able to move it inside the `section.three` irrespective of what occurs outside of the section. We can even position it outside of the `section.three`

<img src="assets/positioning_absolute.gif" width="60%" style="border: 1px solid black;">

5. **sticky**:

    Sticky positioning is a special kind of positioning. An element with `position: sticky;` is positioned based on the user's scroll position.

    A sticky element toggles between relative and fixed, depending on the scroll position. It is relative until a given offset position is met in the viewport - then it "sticks" in place (like `position:fixed`).

    Let's look at an example, derived from the html used in the static example code above. Please study the code below:

    html:
    ```html
    <body>
        <div class="filler">Filler Div</div>
        <p class="two">Paragraph 1</p>
        <div class="filler">Filler Div</div>
        <div class="filler">Filler Div</div>
        <div class="filler">Filler Div</div>
        <div class="filler">Filler Div</div>
        <div class="filler">Filler Div</div>
        <div class="filler">Filler Div</div>
    </body>
    ```

    css:
    ```css
   p.two {
        background-color: lightgreen;
        width: 80vw;
        height: 80px;
        margin: auto;
        position: sticky;
        top: 0;
        text-align: center;
    }

    div.filler {
        background-color: lightpink;
        width: 120px;
        height: 120px;
        top: 120px;
        left: 50px;
        margin: 5px auto;
        text-align: center;
    }
    ```

    Take a look at the CSS for the paragraph element. We have set the `position` to `sticky` and the `top` property to `0`. This means that the paragraph element will stick to the top of the viewport, when we start scrolling down. The margin: auto; property centers the block element on the page. The text-align: center; property centers the text inside the block element. These have been used only to decorate the page.

    When we render this page we get the following render:

    <img src="assets/positioning_sticky.gif" width="60%" style="border: 1px solid black;">

    Note: Internet Explorer, Edge 15 and earlier versions do not support sticky positioning. Safari requires a -webkit- prefix. You must also specify at least one of top, right, bottom or left for sticky positioning to work.

As you can see, CSS positioning provides us with ample choices on how to position elements on the page. A thorough understanding is necessary to make you a CSS ninja.