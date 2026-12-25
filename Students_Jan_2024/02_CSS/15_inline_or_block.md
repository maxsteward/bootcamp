# CSS - Inline vs Block Elements

[Back to Goals](./00_goals.md)

In CSS, HTML elements are categorized into two primary display types: `inline` and `block`.

These display types determine how elements behave in terms of CSS styling and layout. Understanding the differences between inline and block elements is fundamental for effective web design. Let's explore these differences in greater detail:

## Default Width and Height
Inline Elements

-   **Default Width and Height:** Inline elements have a default width and height that are determined by their content. You cannot explicitly set their width and height with CSS properties.

Block Elements

-   **Default Width and Height:** In contrast, block elements have no specified default width. They expand horizontally to fill the available width of their parent container unless otherwise specified using CSS properties.

## Display Property

Inline Elements

-   **Display Property:** Inline elements have a default display property of 'inline'. This means they are treated as part of the text flow and can appear alongside other inline elements.

Block Elements

-   **Display Property:** Block elements default to 'display: block', causing them to start on a new line and take up the full width available within their parent container.

## Margin and Padding

Inline Elements

-   **Margin and Padding:** Margin and padding settings for inline elements apply only to the left and right sides. Top and bottom margins and padding have no effect on the layout of inline elements.

Block Elements

-   **Margin and Padding:** Block elements respond to all margin and padding values, allowing precise control over spacing in all directions.

## Nesting Behavior

Inline Elements

-   **Nesting Behavior:** Inline elements can be nested within other inline elements without disrupting the layout flow. They can flow seamlessly alongside each other.

Block Elements

-   **Nesting Behavior:** Block elements cannot be directly nested within inline elements. When you attempt to do so, they will typically cause the inline elements to wrap around them or be pushed down to the next line.

---

## Examples

Inline Elements

-   **Example Inline Elements:** Some common inline elements include `<span>`, `<a>`, `<em>`, `<strong>`, and `<img>`.

Block Elements

-   **Example Block Elements:** Block elements encompass a broader range of elements, such as `<div>`, `<p>`, `<h1>` through `<h6>`, `<ul>`, and `<li>`.

## CSS Modification

It's essential to recognize that the display behavior of elements can be modified using CSS.

For example, you can change an element from inline to block or vice versa using the display property. This flexibility empowers you to customize the layout and behavior of elements to meet your specific design requirements.

To modify a img with a class of `myClass` to block, I can use

```css
div.myClass {
    display: block;
}
```

To modify elements to inline, I may use
```css
/* Convert all <a> elements to block */
a {
  display: block;
}

/* Convert a specific <span> element to block */
span.my-class {
  display: block;
}
```

Note that changing an element's display property can affect its layout and behavior, so you may need to adjust other CSS properties to achieve the desired result. For example, block elements take up the full width of their container by default, while inline elements only take up the space they need. If you convert a block element to inline, you may need to adjust its width and height to prevent it from taking up too much space. Similarly, if you convert an inline element to block, you may need to adjust its margins and padding to achieve the desired spacing.

## Summary 

### Inline Elements

-   Default Width and Height: Inline elements have a default width and height determined by their content, and you can't explicitly set these dimensions with CSS properties.
    
-   Display Property: They have a default display property of 'inline,' allowing them to be part of the text flow and appear alongside other inline elements.
    
-   Margin and Padding: Margin and padding settings apply only to the left and right sides, with no impact on the top and bottom.
    
-   Nesting Behavior: Inline elements can be nested within other inline elements without disrupting the layout flow, allowing them to flow seamlessly.
    

### Block Elements

-   Default Width and Height: Block elements have no specified default width and expand horizontally to fill the available width of their parent container, unless otherwise specified with CSS.
    
-   Display Property: They default to 'display: block,' starting on a new line and taking up the full width within their parent container.
    
-   Margin and Padding: Block elements respond to all margin and padding values, allowing for precise control over spacing in all directions.
    
-   Nesting Behavior: Block elements cannot be directly nested within inline elements and often cause inline elements to wrap around them or be pushed down to the next line.
    

## Conclusion

Understanding the distinctions between inline and block elements is pivotal in mastering CSS styling and layout design. These fundamental display types provide you with the foundation to create a wide variety of web page structures. By honing these concepts, you can design web pages that are both visually appealing and functionally effective.