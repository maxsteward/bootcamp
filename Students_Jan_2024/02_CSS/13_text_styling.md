[Back to Goals](./00_goals.md)

# CSS Text and Font Styling

CSS (Cascading Style Sheets) is a fundamental technology for web design, allowing you to control the appearance and behavior of text in various ways. In this lecture, we will explore the various aspects of CSS text and font styling. By the end of this lecture, you'll be able to enhance your web pages by modifying text color, font properties, alignment, decoration, spacing, and shadow.

## Key Aspects of Text Styling

### 1. Color
The `color` property in CSS allows you to set the color of text. You have a wide range of colors at your disposal, enabling you to match your text to your website's overall design.

Example:
```css 
p {
    color: #FF5733; /* Sets text color to a shade of orange */
}
``` 

### 2. Font Properties
CSS provides several properties for font styling:
-   `font-size`: Adjusts the size of the text.
-   `font-family`: Specifies the typeface or font family.
-   `font-weight`: Controls the thickness of the characters.
-   `font-style`: Allows you to set the style, such as italic or oblique.
-   `text-transform`: Alters the capitalization of the text.

Example:
```css
h1 {
    font-size: 24px;
    font-family: 'Arial', sans-serif;
    font-weight: bold;
    font-style: italic;
    text-transform: uppercase;
}
``` 

### 3. Alignment
The `text-align` property is used to horizontally align text within its container. Options include `left`, `right`, `center`, and `justify`.

Example:
```css
div {
    text-align: center; /* Centers the text within the div */
}
``` 

### 4. Decoration
Text decoration can be achieved with the `text-decoration` property. You can underline, strikethrough, or overline text for various visual effects.

Example:
```css
a {
    text-decoration: underline; /* Adds an underline to anchor text */
}
``` 

### 5. Spacing
You can control the spacing of text using properties like:

-   `line-height`: Adjusts the space between lines.
-   `letter-spacing`: Modifies the space between characters.
-   `word-spacing`: Controls the space between words.

Example:
```css
p {
    line-height: 1.5;
    letter-spacing: 2px;
    word-spacing: 5px;
}
``` 

### 6. Shadow

To add depth or emphasis to text, you can use the `text-shadow` property. It applies a shadow effect to the text.

Example:
```css
h2 {
    text-shadow: 2px 2px 4px #333; /* Adds a shadow with offset, blur, and color */
}
``` 

## Learning Resources

To further your understanding of CSS text and font styling, we recommend exploring the following resources:

1.  W3Schools provides an extensive online tutorial on this topic. Please refer to the [CSS Text Tutorial](https://www.w3schools.com/css/css_text.asp).
    
2. Additionally, visit [Font Awesome](https://fontawesome.com/) and create an account. This will be useful for future styling and icon integration in your web projects which we will be using.
    

Feel free to experiment with the code examples provided or simply read through the material and take notes.