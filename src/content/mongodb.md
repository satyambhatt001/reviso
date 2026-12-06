# MongoDB

<!-- Imported from my DSA folder: mongoDbInterviewQs/mongo.cpp -->

## What is MongoDB?
@tags: mongodb
@frequency: high
@important: true

MongoDB is an open-source NoSQL database written in C++ language.  
It uses JSON-like documents with optional schemas.  
It provides easy scalability and is a cross-platform, document-oriented database.  
MongoDB works on the concept of Collection and Document.  
It combines the ability to scale out with features such as Secondary Indexes, range queries, sorting, etc.

## What are some of the advantages of MongoDB?
@tags: mongodb
@frequency: medium

It supports field, range-based, and string pattern matching type queries for searching the data in the database.

It supports primary and secondary indexes on any fields.

It uses JS objects in place of procedures.

It uses a dynamic database schema.

It has built-in support for data partitioning (Sharding).

## When to use MongoDB?
@tags: mongodb
@frequency: high
@important: true

You should use MongoDB when you are building internet and business applications that need to evolve quickly and scale elegantly.  
MongoDB is popular with developers building scalable applications using agile methodologies.

MongoDB is a great choice if you need to:

Support a rapid iterative development.

Scale to high levels of read and write traffic.

MongoDB supports horizontal scaling through Sharding.

Scale your data repository to a massive size.

Evolve the type of deployment as the business changes.

Store, manage and search data with text, geospatial, or time series dimensions.

## What are the data types in MongoDB?
@tags: mongodb
@frequency: medium

MongoDB supports a wide range of data types.  
Documents in MongoDB are similar to objects in JavaScript.

Examples:

Null

Boolean

Number

String

Date

Regular Expression

Embedded Document

Object ID

## How to perform queries in MongoDB?
@tags: mongodb
@frequency: medium

The find() method is used to perform queries in MongoDB.  
Querying returns a subset of documents in a collection, from no documents at all to the entire collection.  
Which documents get returned is determined by the first argument to find(), which is a document specifying the query criteria.

## How do you update a document?
@tags: mongodb
@frequency: medium

Once a document is stored in the database, it can be changed using one of several update methods:

updateOne()

updateMany()

replaceOne()

## How to add data in MongoDB?
@tags: mongodb
@frequency: medium

For inserting multiple documents we use insertMany()

For inserting a single document we use insertOne()

## What are some features of MongoDB?
@tags: mongodb
@frequency: medium

Indexing:  
Supports generic secondary indexes and provides unique, compound, geospatial, and full-text indexing capabilities.

Aggregation:  
Provides an aggregation framework based on the concept of data processing pipelines.

Special collection and index types

File Storage

Sharding:  
Dividing a large database into smaller, faster, and more manageable parts called shards.

## How does scale-out occur in MongoDB?
@tags: mongodb
@frequency: medium

The document-oriented data model of MongoDB makes it easier to split data across multiple servers.  
Balancing and loading data across a cluster is done by MongoDB.  
It redistributes documents automatically.

Sharding Architecture Components

mongos:  
Acts as a query router, providing an interface between client applications and the sharded cluster.

Config Servers:  
Store metadata and configuration settings for the cluster. MongoDB uses the config servers to manage distributed locks.  
Each sharded cluster must have its own config servers.

## What is in the Mongo Shell?
@tags: mongodb
@frequency: low

It is a JavaScript shell that allows interaction with a MongoDB instance from the command line.  
Using it, one can perform administrative functions.

## What are Databases in MongoDB?
@tags: mongodb
@frequency: low

MongoDB groups collections into databases.  
MongoDB can host several databases, each grouping together collections.

Some reserved database names are:

admin

local

config

Intermediate Q/A

## How is querying done in MongoDB?
@tags: mongodb
@frequency: low

The find() method is used to perform queries in MongoDB.  
Querying returns a subset of documents in a collection, from no documents at all to the entire collection.

## Explain $set modifier in MongoDB
@tags: mongodb
@frequency: medium

If the value of the field does not yet exist, $set sets the value.  
This can be useful for updating schemas or adding user-defined keys.

## Explain Sharding process
@tags: mongodb
@frequency: high
@important: true

Sharding means splitting data across machines.  
We use the term partitioning sometimes to describe this concept.  
We can store more data and handle more load without requiring larger or more powerful machines.

MongoDB's Sharding allows you to create a cluster of many machines (shards) and break up a collection across them, putting a subset of data on each shard.

Diagram Flow:  
Client → Mongos → Config Servers (Replica Set) → Shards (S1, S2, S3...)

## What is a collection in MongoDB?
@tags: mongodb
@frequency: high
@important: true

A collection in MongoDB is a group of documents.  
It is the MongoDB equivalent of a table in an RDBMS (Relational Database Management System).  
A collection exists within a single database.

Key points:

Collections do not enforce a schema.

Documents within a collection can have different fields.

Typically, all documents in a collection are of similar or related purpose.

## What is a document in MongoDB?
@tags: mongodb
@frequency: high
@important: true

A document in MongoDB is an ordered set of keys with associated values.  
It is represented by a map, hash, or dictionary.  
In JavaScript, documents are represented as objects.

Complex documents contain multiple key/value pairs.

Advanced Interview Questions

## What do you mean by transactions?
@tags: mongodb
@frequency: medium

A transaction is a logical unit of processing in a database that includes one or more database operations (read or write).  
Transactions provide a useful feature in MongoDB to ensure consistency.

MongoDB provides Two Phase Commits (2PC) to execute transactions.

Transaction APIs

Core API:  
Similar syntax to relational databases (e.g., start_transaction and commit_transaction).

Call-back API (Recommended):  
Starts a transaction, executes specified operations, and commits (or aborts on error).  
Also automatically incorporates error handling logic.

## What are MongoDB Charts?
@tags: mongodb
@frequency: low

MongoDB Charts is a new, integrated tool in MongoDB for data visualization.  
MongoDB Charts offers one of the best ways to create visualizations using data from a MongoDB database.

## What are Geospatial indexes in MongoDB?
@tags: mongodb
@frequency: low

MongoDB has two types of geospatial indexes:

2dsphere

2d

Explanation:

2d indexes work with spherical geometries that model the surface of the earth based on the WGS84 datum.

2dsphere allows you to specify geometries for points, lines, and polygons in the GeoJSON format.

## Explain the term Indexing
@tags: mongodb
@frequency: high
@important: true

In MongoDB, indexes help in efficiently resolving queries.  
Without an index, MongoDB must scan every document in a collection to select those that match the query statement.  
If an appropriate index exists for a query, MongoDB can use the index to limit the number of documents it must inspect.

Indexes create a separate structure for faster searching.

## What is the Aggregation Framework in MongoDB?
@tags: mongodb
@frequency: high
@important: true

The aggregation framework is a set of analytics tools within MongoDB that allows you to do analytics on documents in one or more collections.

It is based on the concept of a data processing pipeline.  
Documents enter a multi-stage pipeline that transforms the documents into an aggregated result.

## Explain the concept of pipeline in MongoDB aggregation framework
@tags: mongodb
@frequency: medium

An individual stage of an aggregation pipeline is a data processing unit.  
Documents enter the pipeline in a stream of input documents and are processed one at a time.  
Each document that streams through the pipeline produces an output stream of documents.

Diagram:  
Collection → Stages → Data Processor → Output Docs

## What is a Replica Set in MongoDB?
@tags: mongodb
@frequency: high
@important: true

To keep identical copies of your data on multiple servers, replication is recommended for all production deployments.  
Replication keeps your data safe even if something happens to one or more servers.

A replica set is a group of servers with:

One Primary

Multiple Secondaries

Key points:

The server taking writes is the primary.

Servers that take copies of the primary’s data are secondaries.

If the primary crashes, the secondaries elect a new primary from among themselves.

## Explain the Replication Strategy in MongoDB
@tags: mongodb
@frequency: medium

Replication means copying data from one MongoDB server to another so that your data is safe and always available even if servers fail.

## What are some utilities for backup and restore in MongoDB?
@tags: mongodb
@frequency: low

mongoimport: Imports data into MongoDB in a readable format like JSON or CSV.

mongoexport: Exports data from MongoDB.

mongodump: Creates a binary backup.

mongorestore: Restores data from a mongodump backup.
