[Back to Goals](./00_goals.md)

#  NPM/Node - Homework #1 

In this exercise, you will create a simple Node.js project that utilizes the `cat-me` npm package to display a random cat ASCII art in your terminal.

Look at the documentation before you begin this homework.

[Cat-Me Documentation](https://www.npmjs.com/package/cat-me)


### Instructions:

1.  **Create a New Directory:**
    
    -   Open your terminal and create a new directory for your Node.js project.
       
		```bash
        mkdir cat-me-project
        cd cat-me-project
		  ``` 
        
2.  **Initialize `package.json`:**
    
    -   Run the following command to initialize your project and create a `package.json` file. Accept the default values for simplicity.
        
        ```bash
        npm init -y
        ``` 
        
3.  **Install `cat-me`:**
    
    -   Use npm to install the `cat-me` package.
        ```bash 
        npm install cat-me
        ``` 
        
4.  **Create `index.js`:**
    
    -   Inside your project directory, create an `index.js` file.
	       ```bash 
        touch index.js
        ``` 
        
5.  **Write Code in `index.js`:**
    
    Open `index.js` in a text editor and write the following code to use the `cat-me` package.

    ```javascript
    const catMe = require('cat-me');
    ```
    
    The `require` function is used to import the `cat-me` npm package. It searches for the package in the `node_modules` directory.
	
    The `catMe` variable is assigned the value returned by the `require` function, which is an `object` representing the functionality provided by the `cat-me` package.
	
	```javascript
	const catMe = require('cat-me');
	
	// Display the catMe object
	console.log(catMe);
	``` 

    When you run this code, you'll see the `catMe` object logged to the console. 

    The `catMe` object will contain various properties and methods provided by the `cat-me` package, allowing you to explore its structure and understand the functionalities it exposes. 

    Keep in mind that the specific properties and methods may vary depending on the package.

    While this step it not necessary it is useful in learning to see what the package contains.

    ```javascript 
    console.log(catMe());
    ```

    The `catMe` object now contains the functionality of the `cat-me` package. The `catMe()` function is called to generate and return a random cat ASCII art. This function is part of the `cat-me` package and is now accessible through the `catMe` object.

        
6.  **Run Your Application:**
    
    In your terminal, run the Node.js application using the following command:       
    
    `   node index.js` 
    
    You should see a random cat ASCII art printed in your terminal.
        

### Exercise Summary:

You have successfully created a basic Node.js project that uses the `cat-me` npm package to display a random cat ASCII art. This exercise introduces you to setting up a Node.js project, installing npm packages, and writing simple code to use those packages. 

---
---

