[Back to Goals](./00_goals.md)

#  NodeJS - NPM (Node Package Manager)

##  Introduction

NPM (Node Package Manager) is the default package manager for Node.js, playing a central role in managing dependencies and facilitating the development and distribution of Node.js packages.

NPM is a powerful tool that simplifies the process of incorporating external libraries, frameworks, and tools into your Node.js projects. When you install Node.js, **`npm`** automatically comes with it.

### But what does all this mean? 

##### Building with JavaScript and Dependencies:

Imagine you're building something cool with JavaScript, like a website or an app. Often, you need extra bits of code made by others to help your project work smoothly. These are called dependencies, and they could be libraries, tools, or modules.

Now, instead of manually hunting down and adding these bits to your project, npm lets you do it with a simple command. It's like having a personal assistant that fetches and manages all the extra code you need.

This helps developers concentrate on building their projects without the hassle of handling lots of external code.

---

**Default Package Manager for Node.js:**

Node.js, a JavaScript runtime for server-side programming, includes **`npm`** by default. When you install Node, **`npm`** is automatically included, making it the go-to choice for managing packages in Node.js projects.

---

**Distribution of Packages:**

**`npm`** acts as a platform for developers to share their code with others. Developers can publish their creations as npm packages, on the npmjs.com website. This fosters collaboration, encourages code reuse, and builds a sense of community among developers.


##  Getting Started with NPM

###  Installing NPM
1.  **Verify NPM Installation:** Ensure that NPM is installed by running the following command in your terminal:
`npm -v`

1.  **NPM Installation with Node.js:** NPM is typically installed alongside Node.js. If you've followed the previous section on setting up Node.js, NPM should already be available.

###  Basic NPM Commands

To setup up a project to use NPM you **MUST** create a parent folder. Inside the parent folder you must create an **index.js**

<img src="./assets/npm1.png" width="60%" style="margin-left: 10%;">

This folder structure should be followed anytime you are setting up a npm project. Project1 and Project2 have a sibling relationship


###  1. Initialize a Project:

To initialize a new Node.js project and generate a `package.json` file, run: `npm init`

<img src="./assets/npm2.gif" width="90%">

###  2. Install a Package:

Use the `npm install` command to install a package and add it to your `package.json` dependencies. 

For example: `npm install package-name`

<img src="./assets/npm3.gif" width="90%" >

Note: you may abbreviate the command as follows: `npm i package-name`

### 3. Install a Development Dependency:

If a package is needed only during development, you can use the `--save-dev` flag to add it to the `devDependencies` section of your `package.json`. These would be skipped during the deployment phase of the project. Dev dependancies are used for testing, debugging and making a better developer experience, however they are not needed in production.

For example: `npm install --save-dev package-name`

Note: sometimes you may see a package installed with the `--save` flag. This is an older version of the `--save-dev` flag.  There may be a `-D` flag used as well. This is also an older version of the `--save-dev` flag.

<img src="./assets/npm4.gif" width="90%">

### 4. Run NPM Scripts:

Execute scripts defined in your `package.json` using the `npm run` command. 

For example: `npm start`. This command will automatically run the start script defined in the `package.json` file. Other scripts can be run in the same way, but by using the syntax `npm run script-name`.

<img src="./assets/npm5.gif" width="80%" style="margin-left: 10%;">

---

## NPM - Understanding the `package.json` file

Now, let's delve deeper into the `package.json` file. 

Think of it as a blueprint for your Node.js project, outlining crucial information about your project and its dependencies. Here's a breakdown of key sections within the `package.json` file:

##### 1.  `name` and `version`:

  -   `name`: Specifies the name of your project.
  -   `version`: Indicates the version of the project and follows semantic versioning (e.g., `1.0.0`).
    
  ```javascript
  "name": "your-project-name",
  "version": "1.0.0",
  ``` 
    
##### 2.  `main`:  

This section points to the main entry point of your application. By default, it's usually set to `"index.js"`, but it may be another file depending on your project. 
    
```javascript 
"main": "index.js",
``` 
    
##### 3.  `dependencies` and `devDependencies`:
  
  -   `dependencies`: packages required for your application to run.
  -   `devDependencies`: packages necessary for development only.

```javascript
"dependencies": {
  "package-name": "^1.0.0"
},
"devDependencies": {
  "dev-package-name": "^1.0.0"
},
```

##### 4.  `scripts`:

This section guides the execution of various scripts in your project, e.g. scripts to run the application, run tests, optimize the project, etc.
    
 -   Defines custom scripts you can run using `npm run script-name`. Common scripts include `"start"`, `"test"`, etc.
    
```javascript
"scripts": {
  "start": "node index.js",
  "test": "mocha"
},
``` 

These scripts can be executed using `npm run start` or `npm run test`.
    
##### 5.  `license`:

This section specifies the license under which your project is distributed (e.g., `"MIT"`).
    
##### 6.  `author`, `description`, etc:

This section contains additional information about your project, such as

```javascript
"author": "Your Name",
"description": "A brief description of your project",
``` 
    
By running `npm init`, you interactively set these configurations or you may manually edit the `package.json` file. 

When you install a package using `npm install`, it's automatically added to the appropriate section (`dependencies` or `devDependencies`) in `package.json`. 

---

# Steps/Best Practices - Node Projects

Let's review the steps to create a Node.js project from scratch and practice:

##### 1. Parent Directory:

  - Create a new directory to contain your Node.js project. Navigate to this directory in your terminal.

##### 2. index.js

- Create an `index.js` file in your project directory. This file will serve as the entry point for your Node.js application. You may use the File Explorer or run `touch index.js` in your terminal.

##### 3. npm init

- Use the npm init command to initialize your project and create a package.json file. Follow the prompts to provide information about your project, or use the -y flag to accept default values.

##### 4. Install Dependencies:

- If your application requires external dependencies, use npm install followed by the package names to install them.

##### 5. Code:

 - Open the index.js file in a text editor and start writing your Node.js code.

##### 6. Execute:

 - Use the node command followed by the name of your entry point file (index.js in this case) to run your Node.js application. `node <nameOfFile>`
 
 -  If you have specified a start script you may you `npm run <yourScriptName>`

### Hot Reloading of your App:

-  Install the `nodemon` package globally using `npm install -g nodemon`. This will allow you to run your app using `nodemon <nameOfFile>` and it will automatically restart your app when you make changes to your code. It helps by saving you the time of having to stop and restart your app every time you make a change.

---
---
