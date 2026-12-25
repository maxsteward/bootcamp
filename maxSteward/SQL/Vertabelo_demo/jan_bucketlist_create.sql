-- Created by Vertabelo (http://vertabelo.com)
-- Last modification date: 2024-06-06 01:34:29.056

-- tables
-- Table: Items
CREATE TABLE Items (
    ITEM_ID serial  NOT NULL,
    USER_ID int  NOT NULL,
    description char(50)  NULL,
    is_complete boolean  NOT NULL DEFAULT FALSE,
    Users_USER_ID int  NOT NULL,
    CONSTRAINT Items_pk PRIMARY KEY (ITEM_ID)
);

-- Table: Users
CREATE TABLE Users (
    USER_ID serial  NOT NULL,
    fname varchar(50)  NOT NULL,
    lname varchar(50)  NULL,
    CONSTRAINT Users_pk PRIMARY KEY (USER_ID)
);

-- foreign keys
-- Reference: Items_Users (table: Items)
ALTER TABLE Items ADD CONSTRAINT Items_Users
    FOREIGN KEY (Users_USER_ID)
    REFERENCES Users (USER_ID)  
    NOT DEFERRABLE 
    INITIALLY IMMEDIATE
;

-- End of file.

