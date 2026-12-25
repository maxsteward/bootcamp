[Back to Goals](./00_goals.md)

# Connecting to Postgres

While learning about SQL, we will be using an open source database called Postgres. Postgres is a powerful, open source object-relational database system that uses and extends the SQL language. It is a great database for learning SQL and is widely used in the industry. It is also standard compliant and fairly similar to other SQL databases such as MySQL and Oracle.

In this section, we will learn how to connect to a Postgres database using VSCode and Command line. 

## Connecting to Postgres using VSCode

To connect to a Postgres database using VSCode, we will use an extension called `PostgreSQL` by Chris Kolkman. This extension allows you to connect to a Postgres database, run queries, and view the results. Here are the steps:

#### 1. Installing the PostgreSQL extension

To install the PostgreSQL extension, open VSCode and click on the Extensions icon on the Activity Bar on the side of the window. Then, search for `PostgreSQL` and click on the `Install` button as shown below:

<img src="assets/install_postgres_extension.gif" alt="install postgres vscode extension">

Note: VSCode may not show the Postgres (elephant) icon in the left sidebar. If you don't see it, you can right click on the sidebar and select Postgres Icon to show it.

#### 2. Connecting to a Postgres database

Once the extension is installed, you can click on the Postgres icon in the left sidebar and then click on the `+` icon to add a new connection. You will need to provide the following information:

- Host: **`pgdb.accsoftwarebootcamp.com`** - The IP address or domain name of the server where the Postgres database is running.
- Port: **`5432`** - the default port is 5432.
- User: **`acc`**
- Password: **`<password>`** (provided by your instructor)
- Database: **`acc`**

Here is a gif showing how to connect to a Postgres database using the PostgreSQL extension:

<img src="assets/connect_to_postgres.gif" alt="connect to postgres vscode extension">

#### 3. Connecting to a Postgres database using the command line

To connect to a Postgres database using the command line, you can use the `psql` command. Here are the steps:

##### Installing psql on Windows + WSL + Ubuntu:

If you want to install the PostgreSQL client (psql) on Ubuntu without installing the entire PostgreSQL server, you can do so by installing the `postgresql-client` package. Here are the steps:

1. Open a terminal.

2. Update your local package index:

```bash
sudo apt update
```

3. Install the PostgreSQL client:

```bash
sudo apt install postgresql-client
```

This will install the PostgreSQL client (psql) without the server. You may need to restart your terminal so the path settings take effect. 

You can now use psql to connect to a PostgreSQL server by running 

``` bash
psql -h hostname -U username -d database
```

replacing `hostname`, `username`, and `database` with your PostgreSQL server's hostname, your username, and the database you want to connect to, respectively. You will be prompted for your password.

Here is an example showing how to connect to the class Postgres database using the command line:

```bash
PGPASSWORD=<password> psql -h <host> -U <username> -d <database>
```

There is a a lot to learn about using the command line to interact with Postgres. We will cover more about this in the future. For now, we will focus on using VSCode to interact with Postgres.


---
---




