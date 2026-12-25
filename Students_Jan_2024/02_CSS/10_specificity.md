# CSS Specificity and Inheritance

[Back to Goals](./00_goals.md)

In web development, CSS specificity and inheritance are essential concepts for controlling the styling of HTML elements and understanding how styles are applied.

## CSS Specificity

CSS specificity is a set of rules that determines which CSS styles should be applied to an element when multiple conflicting styles are targeting the same element. It helps the browser understand which styles should take precedence over others. Specificity is calculated based on the combination of selectors used to target an element. Here's how specificity is determined:

1.  **Inline Styles:** Inline styles have the highest specificity. Styles defined directly within the HTML using the `style` attribute will override any other styles applied to the element.
    
2.  **ID Selectors:** ID selectors have a higher specificity than class selectors and element selectors. Each ID selector is represented by a numeric value of "100" in the specificity calculation.
    
3.  **Class Selectors, Attribute Selectors, and Pseudo-Classes:** Class selectors, attribute selectors, and pseudo-classes have the same specificity. Each of these selectors contributes a value of "10" to the specificity calculation.
    
4.  **Element Selectors and Pseudo-Elements:** Element selectors and pseudo-elements have the lowest specificity. Each element selector or pseudo-element contributes a value of "1" to the specificity calculation.
    
When comparing two or more selectors targeting the same element, the selector with the higher specificity will take precedence and apply its styles. If multiple selectors have the same specificity, the last selector in the CSS file will be applied.

### Example:
```html
<div id="myDiv" class="myClass">Hello, World!</div>
``` 
```css
#myDiv { color: blue; } /* ID selector (specificity: 100) */
.myClass { color: red; }/* Class selector (specificity: 10) */
div { color: green; }/* Element selector (specificity: 1) */
``` 

In this example, the text color of the `<div>` element will be blue because the ID selector has the highest specificity.

To increase specificity when needed, you can:
-   Use more specific selectors (e.g., combining ID and class selectors).
-   Use the `!important` declaration, although this is discouraged and a <span style="color: red; font-weight: 900; text-decoration: underline;"> bad practice</span> as it can lead to specificity conflicts and make your styles harder to maintain.

Understanding CSS specificity is important for resolving conflicts and ensuring that styles are applied as intended. By considering the specificity of your selectors, you can better control the appearance of your web page.

To dive deeper into CSS specificity, you can explore the [W3Schools tutorial on Specificity](https://www.w3schools.com/css/css_specificity.asp).

Understanding both CSS specificity and inheritance is fundamental for effective web design and development. They ensure that your styles are organized, predictable, and maintainable.

Here is a fun website that visually shows you specificity  [Specificity Calculator](https://specificity.keegan.st/)