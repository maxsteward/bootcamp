## HTML Tables - Exercise

[Back to Goals](./00_goals.md)

Now that you have an idea of what a table is, let's try it for ourselves.

1. Using your Terminal and commands, inside your `'HTML'` folder create a sub folder called `'tables_and_forms'`

2. Now inside of '`tables_and_forms`' create a new '`index.html`'

Let's start off by creating our table tags:

    ```html
    <table></table>
    ```

Now let's add our table row tags:

    ```html
    <table>
    <tr></tr>
    </table>
    ```

And now we add some table data tags:

    ```html
    <table>
    <tr>
        <td></td>
        <td></td>
    </tr>
    </table>
    ```

Finally, let's add some data and see how it looks in the browser"

`Hint:` Remember open the file using Five Server

    ```html
    <table>
    <tr>
        <td>Chicken Noodle Soup</td>
        <td>Broccoli Cheddar Soup</td>
    </tr>
    </table>
    ```

In order to make our table more visible, we can add a border. The number 1 refers to the number of pixels.

border is a CSS property, specifically here we are using inline-styling.

For now do not worry about CSS, focus just on the table. We will learn more about CSS in the near future.

    ```html
    <table border="1">
    <tr>
        <td>Chicken Noodle Soup</td>
        <td>Broccoli Cheddar Soup</td>
    </tr>
    </table>
    ```

Let's add another table row of table data:

    ```html
    <table border="1">
    <tr>
        <td>Chicken Noodle Soup</td>
        <td>Broccoli Cheddar Soup</td>
    </tr>
    <tr>
        <td>Creamy Tomato Soup</td>
        <td>French Onion Soup</td>
    </tr>
    </table>
    ```

We can also create table headers with the `<th>` tag:

    ```html
    <table border="1">
    <tr>
        <th>Tuesday's Soups</th>
        <th>Wednesda's Soups</th>
    </tr>
    <tr>
        <td>Chicken Noodle Soup</td>
        <td>Broccoli Cheddar Soup</td>
    </tr>
    <tr>
        <td>Creamy Tomato Soup</td>
        <td>French Onion Soup</td>
    </tr>
    </table>
    ```