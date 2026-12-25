<a name="top"></a>

## AUSTIN COMMUNITY COLLEGE
### Web Software Bootcamp

[Back to Goals](./00_goals.md)

<hr>

# Git Intro<a name="git"></a>

## What is Git?

Git is a `version control` system. But what does that mean?

It is software that allows you to keep track of changes made to a project/code over time.

Git works by recording the changes you make to a project, storing those changes, then allowing you to reference them as needed.

- When programmers create applications, they typically have multiple versions. For example, they might have a version 1.0, version 2.0, etc. as they continue to add features and improvements.

- Git allows developers to make snapshots of their code. And easily switch to any of the previous versions saved. They can then easily navigate throughout the entire history of their code from start to finish, like a time machine.

## Let's Talk about Git

Why is creating snapshots in Git, a good thing?

If you were working a massive project and you made a critical mistake, you could use Git to easily revert back to the previous working version.

All programmers need to use Git. You cannot be successful without it.

## Why Version Control is Awesome!

- Let's say you're making good progress in your video game and all of a sudden you didn't see that flaming arrow coming at you and your character is seriously injured or even worse, dies.

   <img src="./assets/git1.png" width="70%" style="border: 1px solid white">

- Git allows you to go back to any point in "the game" that was previously saved and start again from there and do things differently. So it's important to save as you go.

   <img src="./assets/git2.png" width="70%" style="border: 1px solid white">

This also solves the issue of working with multiple developers on a project.

In the old days, if you wanted to share your code, you'd have to stick it on a USB drive and give it to the other person on your team.

But with Git (and Github), two developers may independently work on two different versions starting from the same stable version. Then at a later date, git allows them to merge their work.

## Working with Git

- When you add Git to a project folder, it becomes a `"repository"`.
- Typically, you want to have one repository per project.
- Repositories are also known as `"repos"`.

## Installing Git

First let's check if you already have git installed on your computer, which is very likely.

Try

```bash
git --version
```

If the above command doesn't throw an error, but gives an answer, then you have it. You may skip this Installing Git section.

If it is not installed, please go back to the <a href="./../01a_Start/03_dev_environment_setup.md#installgit">Dev Environment Setup</a> instructions in `01a_Start` folder and install.


## What is .git?

A copy of changes to your files is stored in the `.git` directory on your machine. This is the physical manifestation of your repo. History of changes in your repository and all future changes are saved to this `.git` directory.

You may view the contents, but changing them manually is not recommended. Please allow the git program to make all changes within this `.git` directory.

The directory that contains the `.git` directory, and all subdirectories within this containing directory are called your git repository.

You may have unlimited number of such git repositories on your computer. These are often created by cloning a git repository from github.com.

The presence of a `.git` directory indicates that, that folder is part of a git repository. All files, sub-directories and their files within this directory are part of the git repository. All of these are managed by the git repository. What does that mean? Find out in the next section.

## What is a .git Directory

Look at the files within the `Students_Sep_2020` repository on my computer:

<img src="./assets/git3.png" width="70%" style="border: 1px solid white">

The presence of the `.git` directory tells me that this directory is a git managed directory.

**However, what does it mean to say "git managed"?**

Let's look at the directory structure within this `Students_Sep_2020` repository
All these sub-directories and their contents are managed by the same git repository (in this case `Students_Sep_2020`).

<img src="./assets/git4.png" width="40%" style="border: 1px solid white">

That means, git is aware of all existing files, any new files, and any changes from the previous versions of the files. Git is recording a history of changes to the directories, files and their text content.

## What is submodule?

Creating a new git repository, or cloning an existing one anywhere `within` this git managed directory tree will create what's called a submodule.

If this is done, the outer git repository would stop managing the contents of the inner repository, the submodule.

To keep things simple, at this early stage of our learning about git, let's <span style="color: red;">remember to NOT do that</span>.

## What is Github.com?

Github is like Dropbox+Facebook for programmers. It's a website (better to call it a webservice) for you to store and share your code.

Many hiring companies are more interested in your github profile than even your resume.

<img src="./assets/git5.png" width="50%" style="border: 1px solid white">

## Storing Files - Local vs. Remote

Checkout the image below.

Here we see the difference in storing files **Locally** vs **Remotely**:

<img src="./assets/git6.png" width="50%" style="border: 1px solid white">

## Git Basics Commands

So now that we know what Git and GitHub is, how do they interact with each other?

Git Commands:

- git status
- git add
- git clone
- git commit
- git pull
- git push
- git log

These are some basic commands in Git. Let's talk about what each of these do.

Read up on the following commands as we will setup GitHub repositories in the class lecture soon. 

## Git Clone

`$ git clone`

- Bring our repository from GitHub to our local machine
- Can also be thought of as downloading, but it's not the same.

## Git Status

`$ git status`

- Displays the status of all of your files, pertaining to git.
- Shows you what changes have been made to your project.
- Which files are being `tracked` or `untracked`.
- Run the command `git status` -- what do you see?

Let's add a file, and run `git status` again.

<img src="./assets/git7.png" width="80%" style="border: 1px solid white">

What do you see now? What does it mean?


## Git Add

We need to tell Git which files we want to `track`. We can do this by adding the files.

<img src="./assets/git8.png" width="80%" style="border: 1px solid white">


## Git Commit

`$ git commit -m "what you are tracking"`

- Save the changes within the file or files, to the repo.
- Send it with a message that describes what we are sending

We're now ready to save (aka "commit") our changes.

<img src="./assets/git9.png" width="80%" style="border: 1px solid white">

Our file is now committed and no longer shows up as an untracked file.


## Git Push

`$ git push`

Send our code and changes to Github

<img src="./assets/git10.png" width="50%" style="border: 1px solid white">

In order to achieve this outcome we use the `git push` command, see below:

<img src="./assets/git11.png" width="50%" style="border: 1px solid white">

We can go to Github and see our newly pushed files there!

## Git Pull

`$ git pull`

Git pull is used to grab and download new content from Github and updates our local repo so that they now match.

Make sure you're in the correct directory before you pull.

<img src="./assets/git12.png" width="70%" style="border: 1px solid white">

## Git History

Let's look at a history of our commits

<img src="./assets/git13.png" width="70%" style="border: 1px solid white">

You may try these commands within your repository.

This provides a reverse chronological output of the history of your
commits.

## Git Log

It shows us the date, time, committed message, author, their email and the commit ID#.

<img src="./assets/git14.png" width="70%" style="border: 1px solid white">

## Git Ignore Files

The ignore files specify which files, folders or patterns to ignore when adding, committing, logging or diffing using the git command.

You should ignore files that are needed by your running app, but are not needed to recreate a run environment, e.g. `node_modules` and those pesky `.DS_Store` files on Mac.

**People you are sharing your project with, `do not need` these local files.**

### Special consideration for Mac's

On Apple Mac's to be able to successfully ignore the `.DS_Store` files, it is useful to add a line `.DS_Store` to your `.gitignore` file on your repository on github.com before cloning it to your computer.

### Global .gitignore file

You may also add a global `.gitignore` file as follows from a git repo on your computer which already has a `.gitignore` file:

   ```bash
   touch ~/.gitignore_global
   cat ./.gitignore >> ~/.gitignore_global
   git config --global core.excludesfile ~/.gitignore_global
   ```

Here line 1 and 2 create and then copy your repo's gitignore rules to a file called `.gitignore_global` within your home directory. Then line 3 sets a rule into your `.gitconfig` settings file that tells it to look at a global gitignore file.

The usefulness of the global file is that it will ignore the rules in it, even if a particular repo on your computer does not have its own ignore file.

### How does .gitignore consider multiple ignore files?

When you run `git add` to stage files for commit, Git checks for `.gitignore` files in several locations, in the following order:

1. The `.gitignore` file in the same directory as the file being added.
2. The `.gitignore` file in the parent directory of the file being added.
3. The `.gitignore` file in the root directory of the repository.
4. The global ignore file, if any.

If Git finds a `.gitignore` file in any of these locations, it will use the rules specified in that file to determine which files to ignore.

### Files .gitignore ignores (i.e. it doesn't work as expected)

It's worth noting that if a file is already tracked by git, adding it to a `.gitignore` file will not remove it from the repository. To remove a file from the repository, you need to use the `git rm` command.

<hr><hr><br>