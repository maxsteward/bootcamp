[Back To goals](./00_goals.md)

# MongoDB - Connecting to the Database

In this lesson, we will learn how to connect to a MongoDB database using VSCode. We will use the MongoDB VSCode extension to connect to the database and carry out reading and writing of data.


To connect to the MongoDB database we shall use, let's follow these steps:

1. To install it, go to the Extensions tab in VSCode and search for **MongoDB**. Install the one by MongoDB, the company.

   <img src="./assets/Mongo_Extension.png" alt="mongo extension" style="width: 70%;">

1. Once installed, click on the MongoDB icon on the left side of the VSCode window. This will open the MongoDB view.

   <img src="./assets/MongoDB_View.png" alt="mongo view" style="width: 70%;"> 

1. Click on the **Add Connection** button. This will open a dialog box where you can enter the connection string to your MongoDB database.
   
   <img src="./assets/MongoDB_Add_Connection.png" alt="mongo add connection" style="width: 70%;">

2. If you choose the **Connect with Connection String** option, you will be prompted to enter the connection string. You may use the following connection string (1st option):

```bash
mongodb://<username>:<password>@<host>:27017/?authSource=admin
```

This is the MongoDB database installed by your instructor for classroom use only. You can use it to practice your MongoDB skills.

3. For your capstone projects, please create MongoDB.com account and create a MongoDB Atlas database instance. It is a free starter option that allows you to store 500MB of data for free. That would be plenty for developmental use.  You can get this connection string from your MongoDB.com account.

4. A preferred way to connect to the database is to use the **Advanced Connection Settings - Open Form** option. This will open the MongoDB connection form where you can enter the connection details as follows:

   <img src="./assets/MongoDB_Advanced_Connection.png" alt="mongo advanced connection" style="width: 80%;">

5. After entering the connection details, click on the **Authentication** tab and enter the username, password and the admin database for your connection. Then click on the **Save & Connect** button.

   <img src="./assets/MongoDB_Advanced_Connection_Auth.png" alt="mongo advanced connection" style="width: 80%;">

6. To recap, the connection details are as follows:

   - **Connection Name**: Give your connection a name.
   - **Host**: Enter the connection string to your MongoDB database host server.  If using the Bootcamp server, use `mongo.accsoftwarebootcamp.com:27017`. The port number is 27017, which is the default port for MongoDB.
   - **Username**: Enter the username for your connection, which your instructor will provide.
   - **Password**: Enter the password for your connection, which your instructor will provide.
   - **Authentication Database**: Enter the database for your connection, which is `admin` for the Bootcamp server.

7. After you are successfully connected, you will see the database and its collections in the MongoDB view. You can then read and write data to the database.

   <img src="./assets/MongoDB_Connected_View.png" alt="mongo connected" style="width: 70%;">

8. If you are using another Mongo Client, you may use the connection string provided above or enter the connection details as follows:

   ```bash
   Host: <host>
   Port: 27017
   Username: <username>
   Password: <password>
   Authentication Database: admin
   ```

9. If you have any issues connecting to the database, please reach out to your instructor for assistance.

10. If you would like to enter your Mongo commands on the command line, you may use the following command to connect to the database:

   ```bash
   mongosh "mongodb://<host>:27017" -u <username> -p "<password>" --authenticationDatabase admin
   ```
11. Alternatively, you may run the Mongo shell `mongosh` within VSCode as follows:

   <img src="./assets/MongoDB_VSCode_mongosh.gif" alt="mongo connected" style="width: 100%;">


---
---