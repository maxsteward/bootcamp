[Back to Goals](./00_goals.md)

# Mongo - Database Creation

Now that you have established a connection with Mongo for VS Code, How can you create your very own database and collection?

1. Open the Mongo extension on the left hand panel in VS Code. The icon will look like a leaf. Highlight the active connection at the top and click the + symbol on the right. 

    <img src="./assets/MongoDB_Icon.gif" alt="mongo view" style="width: 70%;"> 


    This should open a new tab with a template form to create a database and a regular collection.

    <img src="./assets/MongoDB_DB_Create.png" alt="mongo view" style="width: 80%;"> 

1. Replace `NEW_DATABASE_NAME` with your first name, e.g. `piyush`:

1. Replace `NEW_COLLECTION_NAME` with `students`. The collection will hold all documents that you create. 

1. At the top right of the tab, you will see a play button. When you press the play button, MongoDB for VS Code shows the following results in a new JSON tab/pane to confirm the creation of the database and collection.

    <img src="./assets/MongoDB_DB_Created.gif" alt="mongo view" style="width: 80%;"> 

1. Verify the database has been created by right clicking on the active connection and choosing the refresh option. You should now see your database in the list.

    <img src="./assets/MongoDB_DB_Verified.gif" alt="mongo view" style="width: 80%;"> 

---
---