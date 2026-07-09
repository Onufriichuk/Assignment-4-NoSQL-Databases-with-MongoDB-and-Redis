# NoSQL Databases Assignment: MongoDB and Redis

This project demonstrates the use of MongoDB and Redis for an online bookstore and an e-commerce caching layer.

## Contents

- `mongodb_assignment.js` - MongoDB dataset generation, CRUD operations, aggregation pipelines, index creation, and query performance analysis.
- `mongodb_optimization_report.pdf` - short report about MongoDB query optimization and indexing.
- `redis_assignment.txt` - Redis commands for Strings, Hashes, Lists, Sets, TTL, caching, and the bonus Sorted Set leaderboard.
- `redis_notes.md` - explanation of Redis data structures and use cases.
- `screenshots/mongodb/` - screenshots of MongoDB commands, results, and execution plans.
- `screenshots/redis/` - screenshots of Redis commands and results.

## MongoDB Scenario

The MongoDB part creates a `bookstore` database and a `books` collection. The script inserts 30 initial books, adds 5 more books, performs read, update, and delete operations, runs four aggregation pipelines, and compares a query execution plan before and after creating a compound index on `category` and `published_year`.

## Redis Scenario

The Redis part demonstrates:

- Strings for simple product properties.
- Hashes for structured product data.
- Lists for recent orders.
- Sets for unique product tags.
- TTL for automatic expiration.
- A cached product page with a 120-second expiration.
- A Sorted Set leaderboard as the bonus task.

## Expected MongoDB Optimization Result

Before the compound index, the query should normally use a collection scan (`COLLSCAN`) and examine all documents in the collection. After the compound index is created, the execution plan should use an index scan (`IXSCAN`) and examine only matching index entries and documents. Exact execution time depends on the machine, cluster tier, cache state, and dataset size.
