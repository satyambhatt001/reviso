# MySQL

<!-- Imported from my DSA folder: mySqLinterviewQs/Qs.cpp -->

## Introduction to MySQL and how its data is structured
@tags: mysql
@frequency: low

Introduction to MySQL  
MySQL is an open-source relational database management system (RDBMS). It runs on the web
as well as on the server. MySQL is fast, reliable, and easy to use. It is open-source
software. MySQL uses standard SQL and compiles on a number of platforms.  
It is a multithreaded, multi-user SQL database management system.

Database Structure  
The data in a MySQL database is stored in the form of tables.  
A table is a collection of related data, and it consists of rows & columns.

## What are the String Data types in MySQL?
@tags: mysql
@frequency: low

CHAR → Fixed-length nonbinary (character) string  
VARCHAR → Variable-length nonbinary string  
BINARY → Fixed-length binary string  
VARBINARY → Variable-length binary string  
TINYBLOB → Very small BLOB (Binary Large Object)  
BLOB → Small BLOB  
MEDIUMBLOB → Medium-sized BLOB  
LONGBLOB → Large BLOB  
TINYTEXT → A very small nonbinary string  
TEXT → Small nonbinary string  
MEDIUMTEXT → Medium-sized nonbinary string  
LONGTEXT → Large nonbinary string  
ENUM → An enumeration; each column value is assigned one enumeration member
SET → A set; each column value is assigned zero or more set members  
Note: NULL in SQL is the term used to represent a missing value. A NULL value in a table
is a value in a field that appears to be blank. A field with a NULL value is a field with no value.  
It is very different from a zero value or a field that contains spaces.

## How to add a user in MySQL?
@tags: mysql
@frequency: low

CREATE Command:
```sql
CREATE USER 'username' IDENTIFIED BY 'password';
```
-- Example: CREATE USER 'satyam' IDENTIFIED BY 'Pass123';

## What is BLOB in MySQL?
@tags: mysql
@frequency: low

BLOB is an acronym that stands for a Binary Large Object. It is used to hold a variable amount
of data. for eg- complex files such as images, video, and audio.  
Four types of BLOB:  
TINYBLOB  
BLOB  
MEDIUMBLOB  
LONGBLOB  
A BLOB can hold a very large amount of data, for example: documents, images, and even videos.  
You could store complete movies in the database if needed.

## What are Temporal data types in MySQL?
@tags: mysql
@frequency: low

In MySQL, temporal data types are used to store date and time information.

DATE: A date value in CCYY-MM-DD format.  
TIME: A time value in hh:mm:ss format.  
DATETIME: Date and time value in CCYY-MM-DD hh:mm:ss format.  
TIMESTAMP: A timestamp value in CCYY-MM-DD hh:mm:ss format.  
YEAR: A year value in CCYY or YY format.  
Example Query:
```sql
SELECT * FROM Orders WHERE OrderDate = '2018-11-11';
```

## What is MySQL?
@tags: mysql
@frequency: medium

MySQL is a database management system for web servers.  
It can grow with the website as it is highly scalable.  
Most of the websites today are powered by MySQL.

## What are Numeric Data types in MySQL?
@tags: mysql
@frequency: low

TINYINT → Very small integer (example: age, status like 0/1)  
SMALLINT → Small integer (example: marks, year like 2024)  
MEDIUMINT → Medium-sized integer (example: views count, small city population)  
INT → Standard integer (example: employee_id, product_id)  
BIGINT → Large integer (example: phone number, Aadhaar-like long IDs, big transactions id)  
DECIMAL → Fixed-point number (example: salary, price, money values like 9999.50)  
FLOAT → Single-precision floating-point number (example: temperature, height in cm/meters)  
DOUBLE → Double-precision floating-point number (example: scientific values, GPS coordinates)  
BIT → Bit-field (example: is_active (0/1), permission flags like 1010)

## How do you view a database in MySQL?
@tags: mysql
@frequency: low

mysql > SHOW DATABASES;

## How to delete data from a MySQL table?
@tags: mysql
@frequency: medium

In MySQL, the DELETE statement is used to delete records from a table.  
Command:
```sql
DELETE FROM table_name WHERE column_name = value_name;
```

## How to create an index in MySQL?
@tags: mysql
@frequency: low

In MySQL, there are different index types, such as a primary key, or a regular index. You can achieve fast
searches with the help of an index. Without an index, MySQL must scan the whole table to find the relevant rows.  
The larger the table, the slower it searches. Indexes speed up performance by ordering data on disk so its quicker
to find your result, or telling the SQL engine where to go to find your data.  
Ex: Adding indexes to the history table:
```sql
ALTER TABLE history ADD INDEX (index (category_id));
```

## How do you remove a column from a database?
@tags: mysql
@frequency: medium

DROP:
```sql
ALTER TABLE table_name DROP column_name;
```

## How do you insert data into MySQL?
@tags: mysql
@frequency: medium

The INSERT INTO statement is used to add new records to a MySQL table.

## How do you create a table using MySQL?
@tags: mysql
@frequency: medium

```sql
CREATE TABLE history (
    author VARCHAR(128),
    title VARCHAR(128),
    ...
);
```

## How do you create a database in MySQL?
@tags: mysql
@frequency: low

```sql
CREATE DATABASE books;
```

## Common MySQL Commands
@tags: mysql
@frequency: medium

ALTER, BACKUP\c → Cancel input  
CREATE  
DELETE  
DESCRIBE → Describe table columns  
DROP → To delete a database or a table  
EXIT (alt \q) → To exit  
HELP (\h) → Display help  
INSERT → Insert data  
LOCK → Lock table  
QUIT (\q) → Quit  
RENAME → Rename a table  
SHOW → List details about an object  
SOURCE → Execute a file  
STATUS → Display the current status  
TRUNCATE → Empty a table  
UNLOCK → Unlock table(s)  
UPDATE → Update an existing record

## What are MySQL database queries?
@tags: mysql
@frequency: medium

A query is a specific request or a question. One can query a database for specific information
and have a record returned.

## How can you interact with MySQL?
@tags: mysql
@frequency: low

Using Command Line.  
Via a Web Interface.  
Through a Programming Language.

## What does a MySQL database contain?
@tags: mysql
@frequency: low

A MySQL database contains one or more tables, each of which contains records or rows.  
Within these rows are various columns or fields that contain the data itself.

## What do you mean by database?
@tags: mysql
@frequency: medium

A database is a structured collection of data stored in a computer system and organized in a way
that information can be rapidly searched and retrieved.

## Advantages of using MySQL?
@tags: mysql
@frequency: medium

Flexibility: It runs on all operating systems.  
Power: Focuses on performance.  
Enterprise-level SQL features: MySQL has for some time been lacking in advanced features such as subqueries, views, and stored procedures.  
Full-Text Indexing and Searching: Query caching helps enhance the speed of MySQL greatly.  
Replication: One MySQL server can be duplicated on another, providing numerous advantages
including configuration of security.

## What are types of relationships in MySQL?
@tags: mysql, intermediate
@frequency: medium

One-to-One: Usually when two items have a one-to-one relationship, you just include them as columns in the same table.  
One-to-Many: Occurs when one row in one table is linked to many rows in another table.  
Many-to-Many: Many rows in one table are linked to many rows in another table.  
To create this relationship, add a third table containing the same key columns from each of the other tables.

## What are few MySQL clients and utilities?
@tags: mysql, intermediate
@frequency: low

Several MySQL programs are available to help you communicate with the server. Some of the most important ones are listed here:  
mysql: An interactive program that enables you to send SQL statements to the server and to view the results. You can also use mysql to execute batch scripts.  
mysqladmin: An administrative program that helps you to perform administrative operations such as creating or dropping databases, reloading the grant tables, flushing tables to disk, and viewing server status and configuration variables. It checks if the server appears not to be functioning properly.  
mysqldump: A tool for backing up your databases to another server.  
mysqlcheck or myisamchk: Programs that help you perform table checking, analysis, and optimization, as well as repairs if tables become damaged. mysqlcheck works with MyISAM tables for some storage engines.

## What is MySQL Server?
@tags: mysql, intermediate
@frequency: low

The server mysqld is the hub of a MySQL installation. It performs all manipulation of databases and tables.

## What are MySQL Triggers?
@tags: mysql, intermediate
@frequency: high
@important: true

A trigger is a task that executes in response to some predefined event. For example,
a trigger can be invoked before or after a row is inserted, updated, or deleted from a
particular table. Specially, triggers help maintain the integrity of the data; and the
task can occur either prior to or immediately following any such event.  
Triggers have many purposes:  
Audit trails  
Validation  
Referential integrity enforcement

## What is Join? Tell different joins in MySQL.
@tags: mysql, intermediate
@frequency: high
@important: true

Joins in MySQL are used to combine rows from two or more tables based on a related column.  
Inner Join: Returns records that have matching values in both tables.  
Left Join (OR Left Outer Join): Return all records from the left table and matched records from
the right table. (If there is no match, it will give NULL).
```sql
SELECT * FROM table1 LEFT JOIN table2 ON table1.id = table2.id;
```

Right Join (OR Right Outer Join): Return all records from the right table and matched records
from the left table. (If there is no match, NULL values are returned from the left table).
```sql
SELECT * FROM table1 RIGHT JOIN table2 ON table1.id = table2.id;
```

Full Join: (MySQL does not support FULL JOIN natively): Return all records when there is a match in either left (table1) or right (table2).
```sql
SELECT * FROM table1 LEFT JOIN table2 ON table1.id = table2.id
UNION
SELECT * FROM table1 RIGHT JOIN table2 ON table1.id = table2.id;
```

## What are the different characteristics of MySQL MyISAM Static and MyISAM Dynamic?
@tags: mysql, intermediate
@frequency: low

Width of all fields is fixed in MyISAM Static table whereas width of all fields is not fixed in MyISAM Dynamic. In MyISAM Dynamic table, width will be like TEXT, BLOB, etc.  
In case of corruption, MyISAM static table is easy to restore.

## What are Access Control Lists?
@tags: mysql, intermediate
@frequency: low

A list of permissions known as an Access Control List is connected to an object.  
In MySQL server security model helps in troubleshooting issues like users being unable to connect.  
MySQL holds the ACLs (Access Control Lists) cached in memory. ACLs are also called grant tables.  
MySQL verifies the authentication data and permissions against the ACLs.  
Predetermined order whenever a user tries to log in or execute a command.

## What is a Primary Key? How to drop the Primary Key in MySQL?
@tags: mysql, intermediate
@frequency: high
@important: true

A Primary Key in MySQL is a single field or a group of fields that are used to uniquely identify each record in a table.  
A primary key cannot be NULL or empty. ALTER TABLE statement is used to delete a primary key from the table.

## Heap table is usually used for...?
@tags: mysql, intermediate
@frequency: low

Temporary and fast temporary storage.

## Diff b/w Primary Key & Candidate Key?
@tags: mysql, intermediate
@frequency: high
@important: true

The primary key uniquely identifies each row of a table. Only one primary key is available for a table.  
A primary key is also a candidate key.  
Candidate keys are those that can be used for foreign key references.

## DELETE vs. TRUNCATE command?
@tags: mysql, intermediate
@frequency: high
@important: true

DELETE: DELETE is used to delete rows from a table depending on given condition.  
DELETE command is a Data Manipulation Language (DML) command.  
TRUNCATE: TRUNCATE command is used to delete all rows from the table.  
TRUNCATE command is a Data Definition Language (DDL) command.

## ACID in MySQL
@tags: mysql, intermediate
@frequency: high
@important: true

Atomicity: A transaction is all or nothing. Operations either all succeed or none do.  
e.g. BEGIN, COMMIT, ROLLBACK.  
Consistency: A transaction brings the database from one valid state to another.  
It preserves rules like constraints, foreign keys, etc.  
e.g. A transfer violates a constant (eg, negative balance) the database rolls back to preserve consistency.  
Isolation: Concurrent transactions should not interfere with each other.  
The final result should be the same as if they ran serially.  
e.g. READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE.  
Durability: Once a transaction is committed, changes are permanent, even if there is a crash.  
Ensured through redo logs, binary logs and storage mechanisms in InnoDB.

## What is the difference between UNION and UNION ALL in MySQL?
@tags: mysql, intermediate
@frequency: high
@important: true

During combining the results of more than one SELECT statement, the UNION operator deletes duplicate rows between the various SELECT statements.  
The UNION ALL also combines the result set of more than one SELECT statement, but it does not delete duplicate rows.

## What is Enum?
@tags: mysql, intermediate
@frequency: low

Enum is a string object that can be used when creating tables to specify a set of predefined values.  
Example:
```sql
CREATE table size (name ENUM('small', 'medium', 'large'));
```

## What is a View? How to create a View?
@tags: mysql, intermediate
@frequency: high
@important: true

A database object that has no values is called a View. Rows and columns exist in a View.  
A View is a virtual table. It is created by combining one or more tables.  
The difference of a View and a table is that Views are definitions that build on other tables.  
If the underlying table changes, View will also reflect the same changes.

## What are triggers and how many triggers are available in MySQL?
@tags: mysql, intermediate
@frequency: medium

A trigger is a procedural code in a database. Triggers are automatically triggered when
specific events occur on a particular table.  
SIX triggers are available in MySQL database:  
BEFORE INSERT: Trigger runs before a new row is inserted into a table.  
AFTER INSERT: Trigger runs after a new row is inserted into a table.  
BEFORE UPDATE: Trigger runs before an existing row is updated.  
AFTER UPDATE: Trigger runs after an existing row is updated.  
BEFORE DELETE: Trigger runs before a row is deleted from a table.  
AFTER DELETE: Trigger runs after a row is deleted from a table.

## What is Normalization and list the different types of normalization?
@tags: mysql, intermediate
@frequency: high
@important: true

Normalization is used to avoid duplication and redundancy.  
It is a process of organizing data. There are many normal forms of normalization
(which are also called 3 sensitive levels).  
The first three regular forms are sufficient.  
First Normal Form (1NF): Where there are no repeating groups within rows.  
(Eg: Student(RollNo, Phone1, Phone2) ❌ → StudentPhone(RollNo, Phone) ✅)  
Second Normal Form (2NF): Value of every non-key column depends on the whole primary key.  
(Eg: Marks(Sid, Subid, Sname) ❌ → Student(Sid, Sname) ✅ + Marks(Sid, Subid) ✅)  
Third Normal Form (3NF): It depends only on the primary key and no other value of non-key column.  
(Eg: Emp(Eid, Did, Dname) ❌ → Emp(Eid, Did) ✅ + Dept(Did, Dname) ✅)

## Cluster Index
@tags: mysql, intermediate
@frequency: high
@important: true

Cluster Index: An Index type used to arrange data in a table is called a clustered index.  
The table's data are stored in a specific order based on the clustered index.  
Non-cluster Index: A non-clustered index is also a type of Index used to organize data in a table.  
The table's data are not stored in a specific order based on the non-clustered index.

// new Qs

## What is a Key in DBMS/MySQL?
@tags: mysql, intermediate
@frequency: medium

A key is an attribute (column) or a combination of attributes used to identify rows uniquely
and/or create relationships between tables.

Example: student_id uniquely identifies a student record.

## What is a Super Key?
@tags: mysql, intermediate
@frequency: medium

A super key is any column (or set of columns) that can uniquely identify a row in a table.

Example:  
Table: students(student_id, email, name)

Possible super keys:

{student_id}

{email}

{student_id, email}

{student_id, name} (if still unique)

A super key can contain extra columns, even if not needed.

## What is a Candidate Key?
@tags: mysql, intermediate
@frequency: medium

A candidate key is a minimal super key (no extra columns), and it can uniquely identify each row.

Example:  
Table: students(student_id, email, name)

Candidate keys:

student_id

email

Not a candidate key:

(student_id, email) because it is not minimal (extra column exists)

## What is a Primary Key?
@tags: mysql, intermediate
@frequency: high
@important: true

A primary key is the candidate key chosen to uniquely identify each row in the table.

Rules:

Must be unique

Cannot be NULL

Only one primary key per table

Example:

```sql
CREATE TABLE students (
  student_id INT PRIMARY KEY,
  name VARCHAR(50),
  email VARCHAR(100)
);
```

## What is an Alternate Key?
@tags: mysql, intermediate
@frequency: medium

An alternate key is a candidate key that is not selected as the primary key.

Example:  
If student_id is primary key, then email becomes alternate key.

```sql
CREATE TABLE students (
  student_id INT PRIMARY KEY,
  email VARCHAR(100) UNIQUE,
  name VARCHAR(50)
);
```

Here:

Primary key: student_id

Alternate key: email

## What is a Unique Key (UNIQUE Constraint)?
@tags: mysql, intermediate
@frequency: medium

A unique key ensures that all values in a column (or group of columns) are unique.

Important:

A table can have multiple UNIQUE keys

MySQL allows NULL in UNIQUE (but duplicates not allowed)

Example:

```sql
CREATE TABLE users (
  id INT PRIMARY KEY,
  username VARCHAR(50) UNIQUE,
  email VARCHAR(100) UNIQUE
);
```

## Primary Key vs Unique Key (Interview Difference)
@tags: mysql, intermediate
@frequency: high
@important: true

Primary Key:

Only one allowed in a table

Cannot be NULL

Main identifier

Unique Key:

Multiple allowed

Can allow NULL (MySQL allows it)

Used to prevent duplicates

Example:

```sql
CREATE TABLE employee (
  emp_id INT PRIMARY KEY,
  phone VARCHAR(15) UNIQUE
);
```

## What is a Composite Key?
@tags: mysql, intermediate
@frequency: medium

A composite key is a key made using two or more columns together to uniquely identify a row.

Example:  
Table: student_courses(student_id, course_id)

A student can take many courses, and a course can have many students.  
So we combine both columns.

```sql
CREATE TABLE student_courses (
  student_id INT,
  course_id INT,
  PRIMARY KEY(student_id, course_id)
);
```

## What is a Foreign Key?
@tags: mysql, intermediate
@frequency: high
@important: true

A foreign key is a column that references the primary key of another table,
used to maintain relationships and data integrity.

Example:

```sql
CREATE TABLE departments (
  dept_id INT PRIMARY KEY,
  dept_name VARCHAR(50)
);
```

```sql
CREATE TABLE employees (
  emp_id INT PRIMARY KEY,
  name VARCHAR(50),
  dept_id INT,
  FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);
```

Here employees.dept_id is a foreign key referencing departments.dept_id.

## What is a Natural Key?
@tags: mysql, intermediate
@frequency: medium

A natural key is a key made from real-world data that naturally exists and is unique.

Example:

Aadhaar number

Email

Mobile number

```sql
CREATE TABLE users (
  email VARCHAR(100) PRIMARY KEY,
  name VARCHAR(50)
);
```

## What is a Surrogate Key?
@tags: mysql, intermediate
@frequency: medium

A surrogate key is an artificially generated key, usually an auto-increment ID.

Example:

```sql
CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100) UNIQUE,
  name VARCHAR(50)
);
```

DBMS (Database Management System)

A software used to store, manage, and retrieve data.

Example: File-based / simple database  
It may or may not use tables.

RDBMS (Relational Database Management System)

A DBMS where data is stored in the form of tables (relations) and tables are connected using keys.

Example: MySQL, PostgreSQL, Oracle, SQL Server

SQL stands for Structured Query Language.

MySQL is a Relational Database Management System (RDBMS).

It is a language used to communicate with databases.    It is software that stores and manages databases.

SQL is a standard defined by ANSI/ISO.    MySQL is one implementation that supports SQL.

You use SQL commands like SELECT, INSERT, UPDATE, DELETE.  
You install MySQL on your computer/server to create and manage databases.

SQL itself cannot store data.    MySQL stores the actual data in tables.
