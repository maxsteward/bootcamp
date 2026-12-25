[Back to Goals](./00_goals.md)

## Deployment

### Introduction

In this section, we will deploy our API to a cloud service provider. For our later user, we will use AWS Serverless Services.  However, you may use any cloud service provider you like. Heroku is a popular cloud service and I encourage you to try it, though it has a small associated cost as of this time (see below).

Later we will also use a connected MongoDB and a PostgreSQL database, but initially you may store the data in an in-memory array within your Node.js app. That is a perfectly acceptable solution for a small project, for learning and for practice.

We shall also deploy our API to AWS Serverless in class. Hence if you would like to try deployment at home, you may use Heroku. This page will describe how to deploy to Heroku.

Gottcha: if you wish to save $$, please deploy to AWS Serverless service. You would only spend a few pennies a month. However do use Heroku for a month, so you get the experience of deploying to Heroku.

### 12.11.2 Prerequisites

- [ ] You have a Heroku account
- [ ] You have a GitHub account
- [ ] You have a GitHub repository for your project including the API.

### What is Heroku?

From Heroku's website: "Heroku is a cloud platform that lets companies build, deliver, monitor and scale apps."

Think of Heroku as a service that provides you with computers on the internet that can be accessed from anywhere.  It used to be free. Now it is not. A low cost account gives apps that you may run on their servers.  

### How does Heroku work?

Heroku is a Platform as a Service (PaaS).  It is a cloud service provider.  It provides a platform for you to run your apps.

Heroku runs your app in lightweight, isolated Linux containers called "dynos." The platform offers different dyno types to help you get the best results for your type of app.

### How much does Heroku cost?

The price per dyno per month listed for each dyno type is the maximum you're charged if you run the dyno 24 hours a day, 7 days a week since your last billing cycle. Eco dynos are not prorated and are a flat-rate price for up to 1,000 hours of usage across apps.

<img src="./assets/heroku-dynos-eco.PNG" width="50%">

If you'd like a higher level of service, including free SSL certificate that would help you run your service with "https", and get a service that never sleeps, you may sign up for a "standard dyno" for $7 per month as of this time.

<img src="./assets/heroku-dynos-standard.PNG" width="50%">

### Deployment Steps

To deploy your API to Heroku, you will need to do the following:

1. Find and download the Heroku Command Line Interface (Heroku CLI).  The heroku cli program allows you to create and manage Heroku apps from the command line.  You may download it from [here](https://devcenter.heroku.com/articles/heroku-cli#download-and-install).  You may also install it using a package manager.  

     1. Mac:  `brew tap heroku/brew && brew install heroku` 
     1. Windows: Download the installer from [Heroku CLI Installer](https://devcenter.heroku.com/articles/heroku-cli#install-the-heroku-cli).
     1. Linux: `sudo snap install --classic heroku`
     1. NPM (easiest): `npm install heroku -g`

1. cd into your `"server"` folder, where the package.json file is located.
1. Run: `heroku login` and login to your Heroku account.
1. Run: `git init` to start a new local git repo for deployment purposes. You may do this after making a copy of the server folder outside of your project git repo, because you may not wish to create a git submodule.
1. Run: `heroku create yourappname` to create a new app on Heroku.  This will create a new app on Heroku and add a new remote to your git repo.  You may verify this by running `git remote -v` and you should see 2 remotes for heroku.
1. Run: `git push heroku master` to deploy your code to Heroku.  This will push your code to Heroku and deploy it. The feedback you receive on your CLI Terminal would confirm if your deployment worked. Or you may verify this by going to your Heroku dashboard, [https://dashboard.heroku.com/apps](https://dashboard.heroku.com/apps) and clicking on your app.  You should see a message that says "Your app was successfully deployed."  You may also verify this by running `heroku open` and it should open your app in the browser.
1. The feedback, or the dashboard should also give you the URL which you may use as your API base url.
1. You may also verify this by running `heroku logs --tail` and you should see the logs for your app.  If you see an error, you may need to debug it.  You may also run `heroku logs --tail --app yourappname` to see the logs for a specific app.
1. If you are using .env variables, you need to set those up as well, as follows:
   1. Visit your app on dashboard.heroku.com
   2. click on your appname
   3. click on "Settings"
   4. click on "Reveal Config Vars"
   5. copy your env settings from .env file over to the config vars key value pairs; then add them.
   6. Run: heroku restart
   7. Now you may test your api by visiting the url provided to you during deployment.
   8. Here's an image of the config vars:

<img src="./assets/heroku-config-vars.PNG" width="100%" style="border: 1px solid black;">


### Summary

In this section, we deployed our API to a cloud service provider. We used Heroku, but you can use any cloud service provider you like. Later we will use a database with our Heroku app.

### Resources

- [Heroku Pricing](https://www.heroku.com/pricing)
- [Heroku Dashboard](https://dashboard.heroku.com/apps)

---
---