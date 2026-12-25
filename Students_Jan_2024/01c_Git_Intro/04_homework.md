## Homework

[Back to Goals](./00_goals.md)

## Homework 1 - Clone the Class Repo

To test that your key works, please try and clone (copy) the Students_* repository that is given to you by the Bootcamp. 

1. Go to https://github.com/ACCSoftwareBootcamp
1. If required, please login to github.com
1. Find the class materials repository.
1. Click on the bright green colored "Code" button, click it.
1. Change to the `ssh` tab, if needed.
1. Copy the link to the repo.

<img src="./assets/ssh9.gif" width="70%" border="1px solid" />

7. On your computer terminal, change directory into the `bootcamp` folder under `Desktop`. It may have been created earlier.
1. Now run `git clone repo_link_copied_above`

If that clones the repo then your keys work, and this exercise is concluded.

<hr>

## Homework 2 - Create and Clone Your Repo

Now let us create a personal repo, where you may submit your work during the bootcamp. Open github.com and follow along the following steps:

1. Go to https://github.com/ACCSoftwareBootcamp
1. If required, please login to github.com
1. Click on the "New Repository" button to create a new repo.
1. Do not choose a Template
1. Under owner "ACCSoftwareBootcamp" add a Repository name. You may name it anything, but PLEASE have it start with your first name in lower case. That would help us find your repo easily. This is a must.
1. No need for a Description.
1. Keep the repo Private for now. Later we can convert to Public and fork it.
1. Add a Readme.md file.
1. Add a .gitignore file. From the drop-down find and choose the one for `node`.
1. Leave the license as "None".
1. Create the repository.

Demo:

<img src="./assets/ssh10.gif" width="70%" border="1px solid" />

Now we shall provide access to the repo as follows:

1. Click on "Settings"
2. Click on "Collaborators and Teams"
3. Click on "Add teams"
4. In the input box, type "instruc" and then choose "ACCSoftwareBootcamp\Instructors".
5. Set the access level to "Admin"
6. Save.

<img src="./assets/ssh11.gif" width="70%" border="1px solid" />

## Homework 3 - Clone your own repo

1. Clone your own repo, you just created to your `bootcamp` folder, following the steps of Homework 1 above.
1. Move (cut and paste) all the folders and files you have created so far, into your repo.
2. From the CLI, run 
   1. `git add .` 
   2. `git commit -m "initial commit"`
   3. `git push origin main`

This concludes our git homework. We would complete this in class as well. So in case anything didn't work, please ask in class.