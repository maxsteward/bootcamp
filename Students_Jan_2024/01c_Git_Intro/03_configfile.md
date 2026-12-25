[Back to Goals](./00_goals.md)

## AUSTIN COMMUNITY COLLEGE
### Web Software Bootcamp

---

# Git Config File

## What is a Config File

Every system needs configuration files.  These files are needed to specify user preferences.  Windows keeps its thousands of configurations under the Registry that can be edited by users or system admins.  Mac has it's most used Preferences under the Apple menu (try `Command - ,` to open VSCode or Mac Preferences)

### .gitconfig

Git creates and maintains a `.gitconfig` file in the home (`~`) directory. We can run commands to edit the .gitconfig file or we can directly edit it. 

Let's try a few commands first:

### User name

The Git command to specify the user name is:

```bash
git config --global user.name "Your Name"
```

Replace `"Your Name"` with your actual name. This command sets the user name for all repositories on your system that don't have a repository-specific user name set. The `--global` option makes this a global configuration. If you want to set the user name for a specific repository only, navigate to that repository in your terminal/command line and run the command without the `--global` option.

### User email

You need to specify your email address as well. This would be used by other developers who are reading or editing your files on your github repo, to reach out to you just in case.

The Git command to specify the user email is:

```bash
git config --global user.email "your.email@example.com"
```

Replace `"your.email@example.com"` with your actual email. 

### Merging Option

We would learn more about various merging strategies on git, later in this program. However, git is going to automatically come and prompt you at some point about this. It would look like this 

<img src="assets/git_rebase_prompt.png" style="border: 1px solid black;" alt="" width="70%">

You may run the first recommended command to suppress this message:

```bash
git config pull.rebase false
```

Later on, if you wish to use git rebase, you may run `git pull --rebase` as needed.

Note: At this time, don't worry too much about rebase.

## Editing your .gitconfig

You may edit your `.gitconfig` file to set these configuration settings as well. If you have setup your `code` command on your shell, you may run this command to edit the file in VSCode:

```bash
code ~/.gitconfig
```

Then you may edit and save this file as follows:

```bash
[core]
	name = Firstname Lastname
	email = your.email@example.com
	excludesfile = /Users/your_username/.gitignore_global
[alias]
    l = log --graph --pretty=format:'%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%cr) %C(bold blue)<%an>%Creset%n' --abbrev-commit --date=relative --branches

    hist = log --follow -p --

[pull]
 	rebase = false
```

This is a copy of my `.gitconfig`. In addition to name, email, rebase settings, it also has a couple of aliases. I find these aliases quite useful when using git.

---
---