[Back to Goals](./00_goals.md)

---

# Dev Environment Setup<a name="environment"></a>

## WSL Setup for Windows 10/11 only

If you have Windows, we'll setup our dev environments on Ubuntu Linux. This would ensure that every student is working on near identical environments. If you have already installed this, skip this step.

The suggested steps are below. Please read all the instructions carefully before starting.

1. Install Windows Linux Subsystem (10 min). With this you have a bite of both Windows and Linux worlds.

   - Open Powershell Terminal (only on Windows 10 / 11) in Administrator mode.
   - Run `wsl --install`, accept any prompts. It may ask you to restart your computer. If so, please do it.
   - It would automatically start Ubuntu command line terminal. If so, please DO NOT hit Enter extra times!!
   - If it doesn't start Ubuntu, please start Ubuntu from the Windows Start Menu on the bottom left.

1. If `wsl --install` didn't work, your Windows may be older version and you may need to install WSL manually, using

   - https://learn.microsoft.com/en-us/windows/wsl/install-manual

1. Once Ubuntu starts, it would ask you for a username. What you type is not "echoed" back to the terminal. It seems it is not writing it, but it actually is taking in your typing. Enter a simple, lower case, easy to remember username and password. Don't make typos. Use one finger typing if needed.

   <img src="./assets/dev1.png" width="100%">

1. Provide username and password and make a note of it. **Do not forget your password**
1. You would get a prompt that looks like ...

   <img src="./assets/dev2.png" width="100%">

1. Remember that your Linux home shows up as
   - `/home/myuser` (or your username)
1. If you would like to access your Windows files, you would have to cd to
   - `cd /mnt/c/Users/myuser`
1. and access those from here, e.g.
   - `cd /mnt/c/Users/myuser/Desktop`

## Create a Bootcamp Folder

After completing your ubuntu setup, create a bootcamp directory with the following command:

1. mkdir bootcamp
   - Creates directory bootcamp
1. cd bootcamp
   - change directory into the bootcamp folder

It will be here in the `bootcamp` folder where you will primarly work for the duration of this bootcamp.

<hr><hr><br>


## Homework 1: Set up Online Accounts

- Github.com : you should have already done this by now.
- LinkedIn : if you don't have a LI account, start one and start building it. See Job Search section below for some tips. We shall discuss this more later in this program.
- Slack.com
  - Setup Slack client on your desktop (both Windows and Linux if you have both)
  - Setup Slack client on your phone
  - Review functionality. You may ask for help from slackbot. Try it with `/help`
  - What channels are there? What are they for?
  - Direct messaging and 1-to-many direct messaging. Try it with one or multiple class mate or instructors.
  - Direct message yourself about any reminders to yourself.
  - Try threaded conversations to avoid clutter. Look for a chat symbol on a message.
  - Have fun with emoji's. Emoji's are preferred as they reduce messages and adequately express the feeling or response.

<br>

## Homework 2: Install brew - Mac OSX Package Manager

1. On OSX, we would need a package manager called `brew`.  Brew allows us to install software very quickly and reliably on the command line.  To install brew please run the following command. If you have any trouble, please contact someone on the instruction team.

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

After running the above command successfully, you should have the latest copy of `brew`. To check if you have it, run

```bash
brew --version
```

<span id="installgit"></span>

## Homework 3: Install Git (Mac Only)

You may first check if you already have git installed, by running the following command:

```bash
git --version
```
If you don't have it, you may install it in one of the following ways:

1. Using Apple XCode Utility Tools: `xcode-select --install`.  This could take some time. It's better to run it when you have high speed internet.

   1. Open Terminal.
   2. Enter the following command: `xcode-select --install`
   3. A software update popup window will appear that asks: "The xcode-select command requires the command line developer tools. Would you like to install the tools now?" Click on `Install` to download and install Xcode Command Line Tools.
   4. The tools will download and install automatically. Once the software is installed, you can verify the installation by checking the version of gcc (GNU Compiler Collection) which is included in the Xcode Command Line Tools: `git --version` and `gcc --version`
   5. Please note that you don't need the full Xcode package to get these tools. The Command Line Tools package is all you need for compiling and running software.

    **NOTE**: DO NOT install the Github Desktop, Atlassian Sourcetree or any other Git client just yet. We only need the <u>command line version</u> for now.

1. Using brew: `brew install git`

## Homework 4: Install Git (On Windows + WSL / Linux / Ubuntu)

1.  **_Git Command Line_**

    **NOTE**: DO NOT install the Github Desktop, Atlassian Sourcetree or any other Git client just yet. We only need the <u>command line version</u> for now.

    Almost ALL the time, WSL Linux comes with git installed. Please check if git comes with your computer using the command in your command prompt:

    `git --version`

    If it is installed, it would provide a version.

    If not installed, the best way to install on Ubuntu Linux is 
    - `sudo apt-get update`
    - `sudo apt-get install git`
 
   Now check if git is installed by checking its version.

## Homework 5: App Installations

Many of the apps used in class are to make your lives easier as developers. Download the following ahead of time as they will save time in class:

1.  **_Chrome browser_** : [Download](https://www.google.com/chrome/)

If you don't have Chrome, please install it from Google Chrome's website. Many of the dev tools we use are built in to Chrome or can be installed as extensions.

You may use other browsers BUT there is no guarantee they will have the tools needed for development.

1.  **_VSCode (editor)_** [Download](https://code.visualstudio.com/Download)

    One of the great benefits of VSC are the extensions we can install to make writing code faster and more efficient.

    You can install any extension you want, but the following are the best to get started:

    1.  **_Bracket Pair Colorizer_** by CoenraadS

        Keep track of your brackets and reduce the amount of time searching for that one bracket you forgot that is breaking your app.

    1.  **_Highlight Bad Chars_** by Kevin Wenger

        When copying and pasting code, sometimes there are 'hidden' characters underneath that can break your code. This extension helps find and remove them.

    1.  **_Gremlins_** by Nicolas Hoizey

        Same as Highlight Bad Chars but there are some types of files HBC does not "see." Gremlins complements HBC and helps reveal some characters that can be harmful because they are invisible or looking like legitimate ones.

    1.  **_HTML Preview_** by Thomas Haakon
        Townsend

            Allows you to preview what your HTML will look like without having to open a browser. It is deprecated whihc means it is not being manintained. Do not let this keep you from insatalling it.

    1.  **_Indent-Rainbow_** by oderwat

        Indenting is very important for humen-legible coding. This extension helps indicate proper indentation.

    1.  **_Five Server_** by yannick

        Allows you to automatically open your file in a broswer and see changes as you make them.

    Make sure to check out the various color themes and icons you can use. Remember, you will be sitting in front of your computer for hours at a time - make it enjoyable!



## Homework 6: Connect your VSCode with the Ubuntu (Win/WSL only)

Due to WSL and Ubuntu install, there are 2 distinct operating systems now available on your computer:

- Windows
- Ubuntu

Even though your Terminal shows you are on bash in Ubuntu, you are really running your VSCode on the Windows side of your computer. This would work during the first few weeks.  However, later, it would become quite slow, due to the large number of files which are being created on the Ubuntu side, but being stored on the Windows side and vice versa.

To make it all work nicely, we recommend that you connect your VSCode to the Ubuntu as a remote connection. This may be confusing, but hold it. We would do it step by step and figure things out.

If you run into issues, please seek help from an instructor/TA.

Step 1: Click on the remote connection feature at the bottom-left corner of your VSCode screen:

<img src="./assets/ssh7.png" width="80%">

Step 2: Then select "Connet to WSL using Distro"

<img src="./assets/ssh8.png" width="80%">

Step 3: Then choose the Linux Distribution you are going to connect with (in this case, you are most probably going to use Ubuntu).

Step 4: Once connected, click on the "Open Folder" button and open the home folder. It should look something like "/home/yourname". 

Step 5: Now click on the "create folder" button on VSCode and create a "bootcamp" folder.  

Step 6: Now click on "File" in the menu, "Open folder" and navigate to and open the `bootcamp` folder.

Done!


## Homework : Customize Your VSCode Terminal (Mac and Win/WSL)

1. **Terminal Setup**: When you open your VSCode Terminal, it may not open in your desired shell environment. For example, after WSL-Ubuntu install it would not open in the `bash` shell. As such, we need to tell it to start Ubuntu Bash (or Mac OSX Zsh, as the case may be). 

   1. Please setup your VSCode by setting the Terminal Default Profile (see pictures below for next instruction).  

   <img src="./assets/dev3.png" width="80%" style="margin: 1vw 5vw;">
   
   1. Choose the desired shell - on Windows set it to bash and on Mac set it to Zsh. 

   <img src="./assets/dev4.png" width="80%" style="margin: 1vw 5vw;">



## Homework 5: Customize Your VSCode Terminal (Mac and Win/WSL)

From the command line, most of the time you would want to open your code files for editing with VSCode. To do that, you may use the following command:

      code filename

However we need to tell VSCode to associate the command `code` with VSCode. To do this, please do the following:

1. On the WSL/Ubuntu command line, please run `Ctrl - Shift - P` and on Mac command line, please run `Cmd - Shift - P`. This opens the command input for VSVode. We would be using this again later. Now type `shell` and when it filters down to a few commands choose the command that sets the path to the VSCode as seen in the picture below

   <img src="./assets/dev5.png" width="80%" style="margin: 1vw 5vw;">

Now test if that worked by running the following command in your terminal `code ~/.bashrc` to see if bashrc file opens in VSCode. Please do not edit it. Close it with the hot keys `Ctrl-w`.



## Homework 6: Customize Your Shell (Mac and Win/WSL)

If you are working on the command line, you should be aware of which folder you are working in. For example, when you clone your git repository later, you MUST NOT place it inside another repository. Also, later when we run our NodeJS commands, we need to know which folder we are working in. To easily find out where we are, we may use the `pwd` command.  Or we may install the following delightful themes:

1. **Oh-My-Zsh** : Mac OSX typically uses z-shell or Zsh. To install the prompt theme, run the command below on your command line. It would install the software. You may choose any of the hundreds of [themes](https://github.com/ohmyzsh/ohmyzsh/wiki/Themes) which are available. To change the theme, you may edit your `~/.zshrc` file and set the OSH_THEME = "agnoster" or any other theme that you like.

   ```bash
   sh -c "$(curl -fsSL https://raw.github.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
   ```

2. **Oh-My-Bash** : If you are using Bash command line environment (shell), you may install it using the following command and edit the ~/.bashrc file to choose the right theme. It would install the software. You may choose any of the hundreds of [themes](https://github.com/ohmybash/oh-my-bash/wiki/Themes) which are available. To change the theme, you may edit your `~/.zshrc` file and set the OSH_THEME = "agnoster" or any other theme that you like.

   ```bash
   bash -c "$(curl -fsSL https://raw.githubusercontent.com/ohmybash/oh-my-bash/master/tools/install.sh)"
   ```

<hr><hr><br>

# Recommended Resources<a name="resources"></a>

## Ubuntu Installation

[Suggested Instructions](https://docs.microsoft.com/en-us/windows/wsl/install-win10)

For installing Ubuntu on Windows 10 systems

## VSCode Extensions

In addtion to those mentioned above, feel free to google extensions that may pertain to a current topic or others that will make your dev career easier.

How to use extensions in VSC:

[Using extensions in Visual Studio Code](https://code.visualstudio.com/docs/introvideos/extend)

Best extensions:

[20 Best VSCode Extensions to Improve Your Productivity](https://x-team.com/blog/best-vscode-extensions/)

[16 Unique VSCode Extensions Every Developer Should Have in 2020](https://blog.bitsrc.io/16-unique-vscode-extensions-every-developer-should-have-in-2020-c4dcdb74506a)

[Top 10 VS Code extensions for 2021](https://blog.logrocket.com/top-10-vs-code-extensions-2021/)

And for the brave, you can create your own extensions:

[Your First Extension](https://code.visualstudio.com/api/get-started/your-first-extension)

<hr><hr>
