## Shells

[Back to Goals](./00_goals.md)

### What is a shell?

A shell is a program that takes commands from the keyboard and gives them to the operating system to perform. In the old days, it was the only user interface available on a Unix-like system such as Linux. Nowadays, we have graphical user interfaces (GUIs) in addition to command line interfaces (CLIs) such as the shell.

### Why do we need a shell today?

Even though we have GUIs, the shell is still an important tool for developers and system administrators. Here are some reasons why:

- **Automation:** The shell allows you to automate repetitive tasks by writing scripts that can be executed with a single command. This can save you a lot of time and effort.

- **Flexibility:** The shell provides a lot of flexibility and customization options. You can customize your shell environment to suit your needs and preferences, and you can use a wide range of tools and utilities to perform various tasks.

- **Remote access:** The shell allows you to access remote systems and servers over a network, which can be very useful for managing remote systems and performing tasks from a central location.

- **Scripting:** The shell provides a powerful scripting language that can be used to write complex scripts and automate tasks. Shell scripts can be used for a wide range of tasks, from simple file management to complex system administration tasks.

### Common shells

There are many different shells available for Unix-like systems, but some of the most common ones include:

- **Bash:** Bash is the default shell on most Linux distributions and is widely used in the Unix world. It is a powerful and flexible shell that provides a lot of customization options and scripting capabilities.

- **Zsh:** Zsh is a powerful and feature-rich shell that is designed for interactive use. It provides a lot of advanced features, such as tab completion, spelling correction, and globbing. It is the default shell available on Apple OSX Terminal apps.

- **Fish:** Fish is a modern and user-friendly shell that is designed to be easy to use and learn. It provides a lot of helpful features, such as syntax highlighting and auto-suggestions.

- **Ksh:** Ksh is the Korn shell, which is a powerful and flexible shell that is widely used in the Unix world. It provides a lot of advanced features, such as job control and command history.

### Shell Scripts

A shell script is a text file that contains a series of commands. When you run a shell script, the commands in the script are executed one by one. Shell scripts are often used to automate repetitive tasks or to perform complex tasks that require multiple commands.

Shell scripts offer most of the abilities found in higher level languages, e.g. conditionals, loops, variables, functions, etc. 

We would learn more about shell scripts later in the bootcamp.

### Shell Variables

A shell variable is a variable that is defined and used within a shell script. Shell variables are used to store values that can be used later in the script. Shell variables are defined using the `=` operator.

### Shell Script Example

Copy or type the following into a file called `hello.sh`:

```bash
#!/bin/bash  

# This line specifies the interpreter to use (in this case, Bash)
# Yeah, it looks like a comment. It needs to be on 
#    line 1 starting from column 1
# This is called a "shebang" line

# This line prints a message to the console
echo "What is your name?"
# This line reads input from the user and stores it in a variable called "name" 
read name  

# This line prints a message to the console that includes the user's name
echo "Hello, $name! Nice to meet you."  
```

By default, the file doesn't have the permissions to be run on the shell. Check out the permissions on this file by running `ls -al`. You would see something like

```bash
-rw-r--r-- 1 piyush piyush    0 Oct 20 17:56 simple_bash_script.sh
```
What does it mean? The first character is a `-` which means it is a file. The next 9 characters are divided into 3 groups of 3 characters each. The first group of 3 characters is `rw-` which means the owner of the file has read and write permissions. The second group of 3 characters is `r--` which means the group the file belongs to has read permissions. The third group of 3 characters is `r--` which means everyone else has read permissions.

To give it the "execute" permissions, run the following command:

```bash
   chmod +x hello.sh
```

Now you should be able to run this script by typing `./hello.sh` in the terminal.

Try it. You should see something like this:

```bash
What is your name?
Piyush
Hello, Piyush! Nice to meet you.
```

We will revisit this topic later in the bootcamp and learn a few more useful things about shell scripts.