# Redis Use Cases

Redis is an in-memory key-value data store. Because data is primarily accessed from memory, Redis is very fast and is often used when an application needs low-latency access to frequently requested data.

In this assignment, Redis Strings store simple product properties, while a Hash stores several fields of one product under a single key. A List is used for recent order IDs because lists preserve order and allow fast access to the newest elements. A Set stores product tags because sets automatically prevent duplicates and support quick membership checks with `SISMEMBER`. A Sorted Set is used for the sales leaderboard because each product has a numeric score and Redis can return products ordered by that score.

TTL is useful for temporary data. The `featured_product` key expires after 60 seconds, and the cached product page expires after 120 seconds. Automatic expiration prevents stale temporary data from remaining in Redis forever.

Caching improves application performance because the application can return frequently requested data directly from Redis instead of repeatedly querying a slower database or recomputing the same result. This reduces database load and improves response time. Redis is especially useful for caches, sessions, counters, queues, leaderboards, rate limiting, and other workloads that require very fast access.
