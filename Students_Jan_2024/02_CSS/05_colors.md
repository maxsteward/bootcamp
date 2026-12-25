# CSS Colors

[Back to Goals](./00_goals.md)

When working with CSS, you have a plethora of options for defining colors in your web design. CSS provides a range of choices to make your web pages visually appealing. Let's dive into some of the most common methods of specifying colors in CSS.

## Named Colors

CSS offers a convenient set of predefined color names that you can use directly in your stylesheets. These named colors make your code more readable and are a quick way to access commonly used colors. Here's a [list of 147 named colors](http://www.colors.commutercreative.com/grid/) you can reference. For example, you can use:

```css
p {
   color: red;
}
``` 

This sets the text color of your `p` elements to red. Named colors are an excellent choice for simple and frequently used colors.

### RGB Colors

RGB stands for "Red, Green, Blue," and it's another popular way to specify colors in CSS. Unlike named colors and hex values, RGB colors give you precise control over the intensity of red, green, and blue pigments. The values for each color channel can range from 0 to 255. For example:

```css
h1 {
   color: rgb(255, 0, 0);
}
``` 

This sets the text color of your `h1` element to pure red. You can experiment with different RGB values to create custom colors using online tools or color pickers.

#### Alpha Specification in Color

You may specify the opacity of a color by using something like this

```css
h1 {
   color: rgba(255, 0, 0, 0.5);
}
``` 
Here the alpha is 0.5 so it is 50% opaque (or 50% transparent)

## Hexadecimal Colors

Hexadecimal colors, often referred to as hex colors, are a versatile way to specify colors in CSS. They consist of a # symbol followed by six characters that represent a color in a hexadecimal notation. The characters can range from 0 to F, where 0 represents the number 0 which has the lowest intensity, and F represents the number 15 and has the highest intensity. You can explore a wide spectrum of colors using hex values.

For example:

```css
body {
   background: #214a8c;
}
``` 

This code sets the background color of the `body` element to a shade of blue. Hex colors allow you to fine-tune your color choices and are widely used in web design.

But what do those numbers mean? 

They are 6 character long. The first 2 signify how much <span style="color: red">red</span> color is present. The 3rd-4th number signify how much <span style="color: green;">green</span> color is present.  The last 2 signify how much <span style="color: blue;">blue</span> is present. 

The values range from 0-255, where 0 is none and 255 is the maximum. However these are represented in the hexadecimal numbering system. In hex, 00 is represented by 00 and 255 is represented by `ff`.

For example,

`#FFFFFF` or `#FFF`: pure white
`#000000` or `#000`: pure black

`#FF0000` or `#F00`: pure red
`#00FF00` or `#0F0`: pure green
`#0000FF` or `#00F`: pure blue

`#EEEEEE` : very light gray
`#999999` : darker gray (you may use any other number)
`#111111` : almost black gray

## Color Picker Tools

To make your life easier when working with colors in CSS, you can use online color picker tools. These tools allow you to visually select and experiment with various colors. Simply search "color picker" in your favorite search engine to find an array of options.

Color picker is also built into browser dev tools, as well as VSCode. It is contextual.  That means it shows when you are specifying color in html or css files.

### How many shades are possible?

Total Color Options available to us are: 16.7 million colors (256 red shades x 256 green shades x 256 blue shades).


## Summary

In CSS, you have multiple options for specifying colors:

-   **Named Colors:** Convenient predefined color names.
-   **RGB Colors:** Precise control over red, green, and blue color intensities.
-   **Hexadecimal Colors:** A versatile range of colors using a hexadecimal notation.

1.  Named Color:
    -   Example: `red`
    -   Total Options: 146 named colors as of today
2.  RGB (Red, Green, Blue):
    -   Example: `rgb(255, 0, 0)`
3.  Hexadecimal Color:
    -   Example: `#FF0000`

These methods offer flexibility in designing your web pages and ensure your site is visually appealing with the perfect color palette.

