# HTML Tables

[Back to Goals](./00_goals.md)

HTML tables are a fundamental part of web development used for organizing and displaying data in a structured format. They consist of rows and columns, with various HTML tags used to create and format them.
<br>

Here's an example of what a table looks like:

<img src="./assets/html/html7.png" width="80%" style="border: 1px solid white">

As you can see, we can display data in rows and columns.

<br>

Here's an example of a modern website that uses tables.

- Source: https://www.bloomberg.com/markets/stocks

<img src="./assets/html/html8.png" width="80%" style="border: 1px solid black">

<hr>


## Basic Structure

The basic structure of an HTML table consists of three main tags:

```html
<table>
    <tr>
        <td>Cell 1</td>
        <td>Cell 2</td>
    </tr>
</table>`
```

-   `<table>`: This tag defines the start of the table.
-   `<tr>`: Stands for "table row" and is used to define a row within the table.
-   `<td>`: Stands for "table data" and is used to define a cell within a row.

## Table Headings

To specify table headings, you can use the `<th>` tag within the `<tr>` element. Table headings are typically bold and centered.


```<table>
    <tr>
        <th>Header 1</th>
        <th>Header 2</th>
    </tr>
    <tr>
        <td>Data 1</td>
        <td>Data 2</td>
    </tr>
</table>
```

## Table Borders

Tables can be styled with border attributes. The `border` attribute specifies the width of the table's border, while the `cellspacing` and `cellpadding` attributes control the space between cells and the space within each cell, respectively.

```
<table border="1" cellspacing="5" cellpadding="10">
    <tr>
        <th>Header 1</th>
        <th>Header 2</th>
    </tr>
    <tr>
        <td>Data 1</td>
        <td>Data 2</td>
    </tr>
</table>
``` 

## Table Captions

You can add a caption to your table using the `<caption>` tag, which appears above the table.

```<table border="1">
    <caption>Sample Table</caption>
    <tr>
        <th>Header 1</th>
        <th>Header 2</th>
    </tr>
    <tr>
        <td>Data 1</td>
        <td>Data 2</td>
    </tr>
</table>
```

## Combining Cells

You can merge cells both horizontally and vertically using the `colspan` and `rowspan` attributes.


```<table border="1">
    <tr>
        <th>Header 1</th>
        <th>Header 2</th>
    </tr>
    <tr>
        <td>Data 1</td>
        <td>Data 2</td>
    </tr>
    <tr>
        <td colspan="2">Merged Cell</td>
    </tr>
</table>
```
## Nesting Tables

Tables can be nested within one another to create more complex layouts.

```<table border="1">
    <tr>
        <td>
            <table border="1">
                <tr>
                    <td>Nested Table 1</td>
                </tr>
            </table>
        </td>
        <td>
            <table border="1">
                <tr>
                    <td>Nested Table 2</td>
                </tr>
            </table>
        </td>
    </tr>
</table>
```


These are the essential HTML tags and attributes used to create and format tables on a web page. Tables are versatile and can be used to display various types of data in a structured and organized manner.

Use these sites for reference if needed:

- https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table

  

- https://www.w3schools.com/html/html_tables.asp
