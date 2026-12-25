[Back to Goals](./00_goals.md)

## Node - Installation and Setup

To install Node.js on your computer, you would find a number of methods of installing each with its own pros and cons. We shall look at a couple of them here.

## Node Version Manager (NVM) - Recommended

NVM allows you to install and manage multiple versions of Node.js on your system. Why are multiple versions of Node.js useful? Because different applications may require different versions of Node.js.

NVM allows you to easily switch between different installed Node.js versions and manage your Node.js installations. 

Follow these steps to set up Node.js using NVM:

### Mac OSX - Zsh Environments
### &
### Windows - WSL - Ubuntu Environments

To install Node.js on both Mac and WSL Ubuntu, we can use the Node Version Manager (NVM). Here are the steps:

1. Open your WSL Ubuntu or Mac or VS Code terminal.

2. Install NVM by downloading the install script from their GitHub page. You can use `curl` or `wget`. Both of these programs come installed on your operating system (Ubuntu) and allow you to make requests to internet resources, Here's how you can do it with curl:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.38.0/install.sh | bash
```

Replace `v0.38.0` with the latest version number from the [NVM GitHub repository](https://github.com/nvm-sh/nvm).

3. Close your terminal and open a new one. This step is important because it allows you to use the `nvm` command in your terminal. It sets up the environment variables for NVM.

4. Verify that NVM is installed with the following command:

```bash
nvm --version
```

5. On Mac's you may need to add the following line to your `~/.zshrc` file manually to make NVM work. And then Ctrl-D out of the terminal and open a new one to make the `.zshrc` file execute and take effect.
If don't have a `.zshrc` file, you can create one by running the following command:

```bash
# Create the file
touch ~/.zshrc
# Make the file executable
chmod +x ~/.zshrc
```

**Note:** If you are using a different shell, you may need to add this line to a different file. 

```bash
export NVM_DIR="$HOME/.nvm"
# This loads nvm
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
# This loads nvm bash_completion
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
```


You can find out which file to use by running the following command:

```bash
echo $SHELL
```
If you need help, please reach out to your instructor.


1. Now you can install Node.js. To install the latest LTS version, use the following command:

```bash
nvm install --lts
```
Here `--lts` stands for Long Term Support. This command installs the latest stable version of Node.js.


7. Verify that Node.js is installed correctly:

```bash
node -v
npm -v
```

These commands should print the versions of Node.js and npm respectively.

Later if you would like to install a different version of Node.js, you can use the following command:

```bash
nvm install 14.17.0
```

After installing a different version, you can switch between different versions of Node.js using the following command:

```bash
nvm use 14.17.0
```

There are a lot of other commands available with NVM. You can read more about them in the [NVM GitHub repository]()
or by running the following command in your terminal:

```bash
nvm help
```

### Other ways to install Node.js - Mac OSX

#### Homebrew

Homebrew is a package manager for Mac. It allows you to install and manage software packages on your Mac. You can install Node.js using Homebrew with the following command:

```bash
brew install node
```

If you don't have Homebrew installed, you can install it using the following command:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Note: if any of the above commands do not work as expected, please web search for the latest instructions on how to install Homebrew or other tools.

#### Node.js Installer

You can also install Node.js using the official Node.js installer. You can download the installer from the [Node.js website](https://nodejs.org/en/download/).

### Other ways to install Node.js - Windows

#### Windows Installer

You can download the Windows installer from the [Node.js website](https://nodejs.org/en/download/).

#### Chocolatey

Chocolatey is a package manager for Windows. You can install Node.js using Chocolatey with the following command:

```bash
choco install nodejs
```
To install chocolatey, you can follow the instructions on the [Chocolatey website](https://chocolatey.org/install).

### Other ways to install Node.js - Linux or WSL Ubuntu

#### NodeSource

NodeSource provides binary distributions of Node.js for Linux distributions. You can install Node.js using NodeSource with the following commands:

```bash
curl -fsSL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs
```

You can read more about installing Node.js on Linux on

NodeSource Website: https://nodesource.com/
NodeSource GitHub: https://github.com/nodesource/distributions
NodeSource Blog: https://nodesource.com/blog

The NodeSource GitHub page provides detailed instructions on how to install their Node.js distributions on various Linux systems. The blog contains articles about Node.js, including tips, tutorials, and news about Node.js and the Node.js community.

### Which method should you use?

We recommend using NVM to install Node.js. It allows you to easily switch between different versions of Node.js and manage your Node.js installations. It is also super easy to remove Node.js and npm installed using NVM, as well as the installed versions and their associated global packages. You may do this by removing the `~/.nvm` directory.

## Accessing the Node.js Console

Now that we've installed Node.js, let's dive into the practical aspect of accessing the Node.js console. The Node.js console allows developers to interact with JavaScript in a command-line environment, providing a space for experimentation, debugging, and quick code evaluation.

#### Accessing the Console:

To access the Node.js console, type the following command in your terminal and press Enter:
     
`node` 
    
For Example: 

<img src="./assets/node01.gif" width="100%" style="border: 1px solid black;" />


#### **Experimentation:**

Once in the Node.js console, you can experiment with JavaScript code. Use the console for quick code evaluation and testing snippets of JavaScript code before incorporating them into your applications.

For example: 

<img src="./assets/node02.gif" width="100%" style="border: 1px solid black;" />
	    

#### Exiting the Node.js Console:

To exit the Node.js console and return to your terminal, you can use the following command:

- On Windows, press `Ctrl` + `c` twice.
- On Unix-based systems (Linux or macOS), press `Ctrl` + `d`.

This command signals the termination of the Node.js REPL, bringing you back to the regular command-line interface. (A REPL is a programming environment that allows you to enter individual lines of code and receive the results immediately.  It stands for Read, Evaluate, Print, Loop).


### Running JavaScript Files in Node.js

You can also run a JavaScript file directly in the Node.js console.

```bash
node filename.js
```

This executes the JavaScript code in the specified file, providing a convenient way to test larger scripts.

For example:

<img src="./assets/node03.gif" width="100%" style="border: 1px solid black;" />


## Happy Coding!!
---
---