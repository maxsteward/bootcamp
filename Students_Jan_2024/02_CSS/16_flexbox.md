# CSS Flexbox

[Back to Goals](./00_goals.md)

Flexbox is an extension of CSS that gives us better control over the layout of elements with a box analogy. Though things can be done without Flexbox, it is worth using.

Overlapping Flexbox functionality are Bootstrap, CSS Grid system and many frameworks and libraries.

https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox

## Objectives

- What is Flexbox?
- How to use Flexbox?
- Homework

## What is Flexbox?

Flexbox is a layout module in CSS that provides a more efficient way to lay out, align, and distribute space among items in a container, even when their size is unknown. It is a responsive layout system that can accommodate all kinds of display devices and screen sizes. Flexbox is built into CSS and is not an external library.

With Flexbox, you can divide space within a container on a web page using the box analogy. You can scale, align vertically and horizontally, and order elements. Flexbox can be used in combination with CSS Grids, which is another way to do layouts.

### When to use it?

- When you wish to divide space within a container on a web page, using the box analogy.
- What can we do with it? Scaling, aligning vertically and horizontally, and ordering elements.
- May use in combination with CSS Grids (another way to do layouts).
- For use in older browsers, see caniuse.com

### When not to use it?

Flexbox is a powerful tool for creating complex layouts, but it's important to note that it's not always the best solution for every layout problem. Sometimes simple CSS, float, or tables may be better tools to solve a layout problem.

### Three Flexbox Concepts

In the Flexbox model, there three core concepts:

- `flex container`, which contains flex children (aka items)
- `flex items`, the elements that need to be laid out
- `flow direction`, which determines the layout direction of flex items

### Exercise

Try it out, create a `index.html` and a `style.css` file:

HTML:

```html
<!-- Flex Container -->
<div class="container">
  <!-- Flex Items -->
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

CSS:

```css
/* 
It is not the CSS class "container" that makes it a Flex container but the following rule that makes an element a container 
*/

.container {
  display: flex;
}
```

Now add the following CSS code below:

```css
body {
  /* add a reset */
  margin: 0;
  padding: 0;
}

.container {
  display: flex;
  background-color: darkblue;
  flex-direction: row;
}

.container > div {
  color: #222;
  background-color: skyblue;
  margin: 20px 10px;
  padding: 10px;
  text-align: center;
}
```

You should see a page that looks like the image below:

<img src="./assets/flexbox1.png" width="80%" style="border: 1px solid black;">

---

## Flex Container

Flex container can be applied some flex properties (you may apply other CSS properties as well, if required):

- **flex-direction** : It specifies whether the flex items should be laid out horizontally or vertically, and the direction in which the main axis of the flex container runs.
- **flex-wrap** :  It specifies whether the flex container should wrap its contents onto multiple lines if there is not enough space in the container.
- **justify-content** : It controls the alignment of flex items along the main axis of the flex container. It specifies how the extra space in the flex container should be distributed among the flex items.
- **align-items** : It controls the alignment of flex items along the cross axis of the flex container. It specifies how the flex items should be aligned vertically within the flex container.
- **align-content** : It controls the alignment of flex lines within the flex container when there is extra space in the cross axis. It specifies how the extra space should be distributed between the flex lines.

Let's examine these properties in more detail with examples below:

## Flex Direction

Possible `flex-direction` values:

- `row` (it's the default value)
- `row-reverse`
- `column`
- `column-reverse`

CSS:

```css
.container {
  display: flex;
  flex-direction: column;
}
```

EXAMPLES:

`Row:` https://codepen.io/pmehtaaustin/pen/GwKqBW

<img src="./assets/flex1.png" width="30%">


`Column:` https://codepen.io/pmehtaaustin/pen/eQOzPX

<img src="./assets/flex2.png" width="30%">



## Flex Wrap

Flex-wrap specifies whether items have to stay on a single line, or if they can be wrapped into more than one line.

Possible flex-wrap values:

- `nowrap` (default)
- `wrap`
- `wrap-reverse`

CSS:

```css
.container {
  display: flex;
  flex-wrap: nowrap;
  /* flex-wrap: wrap;         */
  /* flex-wrap: wrap-reverse; */
}

/* Note: make the width of your items 200px. 
Notice that with nowrap, the items are kept 
on a single row and don't expand past the container */
```

## Justify-Content

Justify-Content (align items along the main axis). The possible values are:

- `flex-start` (default)
- `flex-end`
- `center`
- `space-around`
- `space-between`
- `space-evenly`

Experiment and try these out!

```css
.container {
   display: flex;
   background-color: darkblue;
   height: 20em;
   flex-direction: row;
   justify-content: center;  /* <------- */
   align-items: center;
   align-content: flex-start;
}
/* Note: reduce width of your items to 50px and remove margin on items. */
```

## Align-Items

Align-Items (defines space distribution of items on cross axis). Possible values are:

- `stretch`: (default) Stretch from top to bottom, filling the container.
- `flex-start`: flushed top
- `flex-end`: flushed bottom
- `base-line:` Lines up the base of the text within the items.

Experiment and try these out!

```css
.container {
   display: flex;
   background-color: darkblue;
   height: 20em;
   flex-direction: row;
   justify-content: center;
   align-items: center;  /* <------- */
   align-content: flex-start;
}
/* Note: For baseline, change the heights on items. See next slide */

```

## Align-Content

Align-content (align content within flex lines- no effect on single-line container). It's possible values are:

- `stretch` (default)
- `space-around`
- `space-between`
- `center`
- `flex-start`
- `flex-end`

Experiment and try these out!

```css
.container {
   display: flex;
   background-color: darkblue;
   height: 20em;
   flex-direction: row;
   justify-content: center;
   align-items: center;
   align-content: flex-start;  <-------
}
/* Note: Remove margin on items to make rows more visible */
```

## Scaling

- `flex-grow`: allows taking up unused space in the container.
- `flex-shrink`: shrinking the amount of space taken.
- `flex-basis`: define the default size of the item.

## Resources

Please go thru Flexbox tutorial in one or multiple of the following resources:

- https://flexboxfroggy.com/ : this is a fun little tutorial that gives you good amount of practice with flexbox within an hour or so.

- https://yoksel.github.io/flex-cheatsheet/

- https://medium.freecodecamp.org/flexbox-in-10-minutes-7295497804ed

Please checkout the following resources:


<hr><hr><br>
