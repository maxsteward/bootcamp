# CSS Box Model

[Back to Goals](./00_goals.md)

The CSS box model is a fundamental concept in web development that governs how HTML elements are structured and sized. In essence, all HTML elements are boxes, and the box model describes the components that make up each box.

...but what does that mean?

## Understanding the CSS Box Model

The CSS Box Model is a foundational concept that governs how these boxes are structured and sized. 

Each HTML element is essentially a box, and this model helps us understand its key components:

-   **Content**: This is the actual content within the element. It could be text, links, images, or any other type of content you add.
    
-   **Padding**: The padding is the space between the content and the border of the box. It's like an inner cushioning that provides space inside the box.
    
-   **Border**: The border surrounds the padding and content. It's used to visually separate the content from the margin. It's the outermost visible boundary of the box.
    
-   **Margin**: The margin is the space outside the border. It separates the element from other elements on the page, creating space around it.


## **Total Width and Height Calculation**: 

When you set the width and height properties of an element, you are defining the dimensions of the content area. The total width and height of the element, including padding, border, and margin, are calculated by adding these components together.

Total Width = Width + Padding (left + right) + Border (left + right) + Margin (left + right)

Total Height = Height + Padding (top + bottom) + Border (top + bottom) + Margin (top + bottom)

Understanding this calculation is essential when you want to precisely control the space an element occupies on a webpage. It also helps you manage the spacing and layout of elements relative to each other.

# Exploring the Box Model

<img src="./assets/cssIntro/css8.png" width="80%" style="border: 1px solid black">

HTML file:

```html
<p>Hey guys, how's it going?</p>
<p>Hey guys, how's it going?</p>
```
CSS file:

```css
p {
   background: blue;
   padding: 10px;
}
```

Add a margin. Do you notice a difference?

CSS file:

```css
p {
   background: blue;
   padding: 10px;
   margin: 20px;  /* <-- Add */ 
}
```

## CSS Borders

The CSS border properties allow you to specify the style, width, and color of an element's border.

<img src="./assets/cssIntro/css9.png" width="70%" style="border: 1px solid black">

The CSS border properties allow you to specify the style, width, and color of an element's border. These properties are

- none
- dotted
- dashed
- solid
- double
- groove
- ridge
- inset
- outset

<img src="./assets/cssIntro/css10.png" width="70%" style="border: 1px solid black">

## Border Box

`border-box` is a value for the CSS `box-sizing` property. It changes the way the width and height of an element are calculated, by including the padding and border within the element's total width and height.

By default, the `box-sizing` property is set to `content-box`, which means that the width and height of an element are calculated based on the content area only, excluding the padding and border. This can sometimes lead to unexpected layout issues, especially when you're trying to create elements with fixed dimensions.

When you set the `box-sizing` property to `border-box`, the width and height of an element are calculated based on the content area, padding, and border combined. This means that the total width and height of the element will be fixed, regardless of the amount of padding or border you add.

Here's an example to illustrate the difference between `content-box` and `border-box`:

```css
/* Using content-box (default) */
.box {
  width: 200px;
  height: 100px;
  padding: 20px;
  border: 5px solid black;
}

/* Using border-box */
.box {
  box-sizing: border-box;
  width: 200px;
  height: 100px;
  padding: 20px;
  border: 5px solid black;
}
```

In the first example, the total width and height of the element will be 250px by 150px, because the padding and border are added to the content area. In the second example, the total width and height of the element will be fixed at 200px by 100px, because the padding and border are included within the element's dimensions.

Using `border-box` can make it easier to create elements with fixed dimensions, and can help avoid layout issues caused by padding and border. However, it's important to note that `border-box` can affect the way other layout properties, such as `margin` and `position`, are calculated.