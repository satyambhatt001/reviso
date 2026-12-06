<!--
System design: the concepts and classic design problems asked in SDE interviews.
-->

# How to approach it

## How do you approach a system design interview?
@difficulty: medium
@tags: system-design, approach
@frequency: high
@important: true

Follow the same steps every time and **say them out loud**. Interviewers mainly judge how you think and the trade-offs you weigh.

1. **Clarify requirements (about 5 minutes).**
   - **Functional:** what must it do? ("users can shorten a URL and get redirected")
   - **Non-functional:** scale, latency, availability, consistency, durability.
   - **Out of scope:** say what you won't cover.
2. **Estimate (2–3 minutes):** users, requests per second, read/write ratio, storage per year. This shows which parts are hard.
3. **Define the API:** the main endpoints, e.g. `POST /shorten {url}` → `{code}`.
4. **Design the data model:** tables or collections, keys, and SQL vs NoSQL.
5. **High-level design:** draw the boxes: clients → load balancer → app servers → cache → database, plus queues and storage.
6. **Deep dive** into the 1–2 hardest parts: how IDs are generated, how it scales, the hot spots.
7. **Bottlenecks and trade-offs:** single points of failure, what happens when a component dies, how you'd monitor it.

**Tips:**

- Start simple, then scale it up.
- Always explain **why** you chose something, and what you'd give up.
- Ask questions instead of assuming.

## How do you do back-of-the-envelope estimation?
@difficulty: medium
@tags: system-design, estimation
@frequency: high
@important: true

Round everything aggressively; you only need the **order of magnitude**.

**Useful numbers:**

- 1 day ≈ **86,400 s ≈ 10⁵ s** (100k).
- 1 million requests a day ≈ **12 per second**.
- 1 KB = 10³ bytes, 1 MB = 10⁶, 1 GB = 10⁹, 1 TB = 10¹².
- **Latency:** memory read ≈ 100 ns; SSD read ≈ 100 µs; same-datacenter round trip ≈ 0.5 ms; disk seek ≈ 10 ms; India ↔ US round trip ≈ 200 ms.
- One app server handles roughly **1,000–10,000 simple requests per second**.

**Example: a Twitter-like app.** 100M daily active users, each posting 2 tweets and reading 100 a day.

- Writes: 200M a day ÷ 10⁵ s ≈ **2,000 per second** (peak ×2–3, so about 5,000/s).
- Reads: 10B a day ÷ 10⁵ s ≈ **100,000 per second**. **Read-heavy (50:1), so cache hard.**
- Storage: 200M tweets × 300 bytes ≈ **60 GB a day**, about **22 TB a year** for text (media goes to object storage).

# Scaling fundamentals

## Vertical vs horizontal scaling?
@difficulty: easy
@tags: system-design, scaling
@frequency: high
@important: true

| Vertical scaling (scale up) | Horizontal scaling (scale out) |
|---|---|
| A **bigger machine**: more CPU, RAM, disk | **More machines** sharing the load |
| Simple: no code changes | Needs a **load balancer** and usually **stateless** servers |
| Hard **upper limit**, and expensive at the top end | Practically **unlimited** |
| **Single point of failure** | **Fault tolerant**: one machine can die |
| Good for databases early on | The standard way for web and app servers |

To scale horizontally, **keep app servers stateless**: store sessions in Redis or a database, or use tokens (JWT), so **any server can handle any request**.

## What is a load balancer? What algorithms does it use?
@difficulty: medium
@tags: system-design, load-balancing
@frequency: high
@important: true

A **load balancer** spreads incoming requests across many servers. It gives:

- **scalability:** add more servers behind it
- **availability:** **health checks** stop traffic to dead servers
- one public address for many servers

**Algorithms:**

- **Round robin:** each server in turn. Simple; assumes equal servers and requests.
- **Weighted round robin:** stronger servers get more requests.
- **Least connections:** send to the server with the fewest active connections. Good for long requests.
- **IP hash / consistent hashing:** the same client always goes to the same server (**sticky sessions**, cache locality).
- **Random:** surprisingly decent at large scale.

**Layer 4 vs layer 7:**

- **L4** (TCP/UDP level): very fast, but can't see URLs.
- **L7** (HTTP level): can route by **path, headers or cookies** (`/api` → API servers, `/images` → image servers), terminate TLS, and compress.

Examples: Nginx, HAProxy, AWS ALB/NLB. The load balancer itself must not be a single point of failure, so run **two** (active-passive) or use a managed one.

## What is caching? Where can you cache?
@difficulty: medium
@tags: system-design, caching
@frequency: high
@important: true

A **cache** stores the results of expensive work (database queries, computations, remote calls) in **fast storage, usually memory**, so repeated requests are quick and the database does less work.

**Where to cache, from the user inwards:**

1. **Browser cache:** HTTP headers like `Cache-Control` and `ETag`.
2. **CDN:** static files and even API responses, at the edge near users.
3. **Load balancer / reverse proxy:** cached whole responses (Nginx, Varnish).
4. **Application cache:** **Redis** or **Memcached**, shared by all app servers.
5. **Database cache:** the database's own buffer pool, query cache, materialised views.

**What to cache:** data that's **read often and changes rarely**: user profiles, product pages, feeds, configuration, results of expensive queries.

**Hit ratio** = hits ÷ (hits + misses). Aim for 80–99%.

## Explain the caching strategies: cache-aside, write-through, write-back.
@difficulty: medium
@tags: system-design, caching
@frequency: high
@important: true

| Strategy | How it works | Pros | Cons |
|---|---|---|---|
| **Cache-aside (lazy loading)** | The app reads the cache; on a **miss**, it reads the DB and **fills the cache** | Simple; only caches what's actually used; cache failure isn't fatal | First request is slow; data can go **stale** |
| **Read-through** | The cache itself loads from the DB on a miss | App code is simpler | Needs a cache that supports it |
| **Write-through** | Every write goes to the **cache and the DB together** | Cache is always fresh | Writes are slower; caches data that may never be read |
| **Write-back (write-behind)** | Write to the **cache only**; flush to the DB later | **Very fast writes** | **Data loss** if the cache crashes before the flush |
| **Write-around** | Writes go straight to the DB; the cache fills on reads | No cache pollution from one-off writes | A read right after a write misses |

**Most common in practice:** **cache-aside + a TTL**, and **delete the cache entry on update** (not update it), which avoids race conditions.

## What are cache eviction policies? What problems can caches cause?
@difficulty: medium
@tags: system-design, caching
@frequency: medium

**Eviction** (what to remove when the cache is full):

- **LRU:** least recently used. The most common default.
- **LFU:** least frequently used.
- **FIFO:** oldest first.
- **TTL:** entries expire after a set time, which also limits staleness.

**Common problems:**

- **Stale data:** fix with a TTL plus invalidation on writes.
- **Cache stampede / thundering herd:** a popular key expires and thousands of requests hit the DB at once. Fixes:
  - let **one request rebuild** the value while the others wait (a lock or request coalescing)
  - **add randomness to TTLs** so keys don't all expire together
  - refresh popular keys before they expire
- **Cache penetration:** repeated requests for keys that **don't exist** always miss. Fix: **cache the "not found" result** briefly, or use a **Bloom filter**.
- **Hot key:** one key gets enormous traffic. Fix: replicate it, or keep a small local in-memory cache on each server.

## What is a CDN?
@difficulty: easy
@tags: system-design, cdn
@frequency: high
@important: true

A **CDN (Content Delivery Network)** is a worldwide network of **edge servers** that keep **copies of your content close to users**.

**How it works:** a user in Delhi requests `logo.png`. DNS directs them to the nearest edge server (e.g. in Mumbai). If that server has it cached, it's returned immediately; if not, the edge fetches it from your **origin** server once, caches it, and serves everyone nearby after that.

**Benefits:**

- **Lower latency:** shorter distance.
- **Less load and bandwidth cost** on your servers.
- **Absorbs traffic spikes and DDoS attacks.**

**What goes on a CDN:** images, video, CSS/JS bundles, downloads. Increasingly also cached API responses and code running at the edge.

**Push vs pull:** a *pull* CDN fetches from the origin on the first request (most common); with a *push* CDN, you upload content in advance.

Examples: Cloudflare, Akamai, AWS CloudFront, Vercel's edge network.

# Databases at scale

## SQL vs NoSQL: how do you choose?
@difficulty: medium
@tags: system-design, databases
@frequency: high
@important: true

| SQL (relational) | NoSQL |
|---|---|
| Tables with a **fixed schema** | **Flexible schema**: documents, key-value, wide-column, graph |
| **Joins** and complex queries | Usually no joins; data is **denormalised** around how it's read |
| **ACID transactions** | Often **BASE** / eventual consistency (many now offer transactions too) |
| Scales up easily; scaling out (sharding) is harder | Built to **scale out** |
| MySQL, PostgreSQL | MongoDB (document), Redis / DynamoDB (key-value), Cassandra (wide-column), Neo4j (graph) |

**Choose SQL** for **related data and consistency**: payments, orders, inventory, banking, anything with many relationships and transactions.

**Choose NoSQL** for **huge scale, a flexible structure or simple access patterns**:

- **Key-value:** sessions, caches, shopping carts.
- **Document:** catalogues, user profiles, content.
- **Wide-column:** time series, chat messages, logs, write-heavy work.
- **Graph:** social networks, recommendations.

Many real systems use **both** (polyglot persistence).

## What are database replication and read replicas?
@difficulty: medium
@tags: system-design, databases, replication
@frequency: high
@important: true

**Replication** keeps **copies of the same data on several database servers**.

**Leader-follower (primary-replica):**

- All **writes go to the leader**; it sends changes to the **followers**.
- **Reads can go to followers** (read replicas), which spreads the read load. This is ideal for read-heavy apps.
- If the leader dies, a follower is **promoted** (failover).

**Synchronous vs asynchronous:**

- **Synchronous:** the write succeeds only when replicas have it. **No data loss**, but slower.
- **Asynchronous:** the leader doesn't wait. **Fast**, but replicas **lag** behind, so a user may not see their own update on a replica. Fix: **read-your-writes** (read from the leader just after you write).

**Multi-leader / leaderless** (Cassandra, DynamoDB): writes are accepted on several nodes. Better availability, but **conflicts** must be resolved (last-write-wins, version vectors).

**Replication ≠ backup:** a mistaken `DELETE` is copied to every replica.

## What is sharding (partitioning)? How do you choose a shard key?
@difficulty: hard
@tags: system-design, databases, sharding
@frequency: high
@important: true

**Sharding** splits one large dataset **across many database servers**. Each shard holds **part of the data**, so storage and write load are spread out.

**Strategies:**

- **Range-based:** users A–M on shard 1, N–Z on shard 2. Range queries are easy, but **hot spots** appear (e.g. sharding by date: all new data goes to one shard).
- **Hash-based:** `shard = hash(user_id) % N`. **Even spread**, but range queries are hard, and changing N moves almost all data (use **consistent hashing**).
- **Directory-based:** a lookup table maps key → shard. Flexible, but the table is an extra component that can fail.
- **Geographic:** shard by region. Good for latency and data-location laws.

**A good shard key:**

- spreads data and traffic **evenly** (high cardinality, no celebrity hot spots)
- keeps data that's **queried together on the same shard** (e.g. shard chat messages by `conversation_id`)

**Problems sharding brings:**

- **Cross-shard joins and transactions** get hard.
- **Rebalancing** when adding shards.
- **Hot shards.**
- More operational complexity.

So **shard last**: first try indexes, caching, read replicas and a bigger machine.

## What is consistent hashing?
@difficulty: hard
@tags: system-design, sharding, hashing
@frequency: high
@important: true

**Problem:** with `server = hash(key) % N`, adding or removing **one** server changes N, so **almost every key moves**. That causes a massive cache miss storm or data migration.

**Consistent hashing:**

1. Picture a **ring** of hash values (0 to 2³² − 1).
2. Hash each **server** onto the ring.
3. Hash each **key** onto the ring, then walk **clockwise** to the first server: that server owns the key.
4. **Adding a server** only takes keys from its clockwise neighbour; **removing one** only gives its keys to the next server. Only about **1/N of the keys move**.

**Virtual nodes:** each physical server is placed at **many points** on the ring (say 100–200). This gives a much **more even spread**, and stronger servers can get more virtual nodes.

```python
import bisect, hashlib

class Ring:
    def __init__(self, nodes, vnodes=100):
        self.ring = []                  # sorted list of (hash, node)
        for n in nodes:
            for i in range(vnodes):
                self.ring.append((self._h(f"{n}#{i}"), n))
        self.ring.sort()
        self.keys = [h for h, _ in self.ring]

    def _h(self, s):
        return int(hashlib.md5(s.encode()).hexdigest(), 16)

    def node_for(self, key):
        i = bisect.bisect(self.keys, self._h(key)) % len(self.ring)
        return self.ring[i][1]
```

**Used by:** DynamoDB, Cassandra, Memcached clients, CDNs and load balancers.

## What is database indexing? What are the trade-offs?
@difficulty: medium
@tags: system-design, databases, indexing
@frequency: high

An **index** is an extra data structure, usually a **B+ tree**, that lets the database find rows **without scanning the whole table**: O(log n) instead of O(n).

- **Primary / clustered index:** the table data itself is stored in this order (one per table).
- **Secondary index:** a separate structure that points to rows.
- **Composite index** on `(a, b)`: helps queries on `a`, or on `a` and `b` together, but **not on `b` alone** (the leftmost-prefix rule).
- **Hash indexes** are good for exact matches only; B-trees also support ranges and sorting.

**Trade-offs:**

- **Faster reads** for the queried columns.
- **Slower writes:** every insert or update must also update each index.
- **Extra storage.**

**Index** columns used in `WHERE`, `JOIN` and `ORDER BY` on large tables. **Don't index** tiny tables, columns with very few distinct values (like a boolean), or write-heavy columns that are rarely queried. Check with **`EXPLAIN`**.

## What is the CAP theorem?
@difficulty: medium
@tags: system-design, distributed-systems
@frequency: high
@important: true

In a distributed system, when a **network partition** happens (nodes can't talk to each other), you have to choose between:

- **Consistency (C):** every read gets the **latest write**, or an error.
- **Availability (A):** every request gets a **response** (maybe not the latest data).

**Partition tolerance (P)** isn't optional, because networks do fail. So in practice the choice is **CP or AP during a partition**:

- **CP:** refuse or delay requests rather than return stale data. Used for banking, inventory and locks. Examples: HBase, ZooKeeper, MongoDB with majority writes.
- **AP:** always answer, possibly with stale data, and sync up later (**eventual consistency**). Used for social feeds, likes and shopping carts. Examples: Cassandra, DynamoDB (defaults).

**PACELC** adds: when there's **no** partition (Else), you still trade **Latency vs Consistency**. Strong consistency needs coordination between nodes, which costs time.

## What are the consistency models: strong, eventual, causal?
@difficulty: medium
@tags: system-design, distributed-systems
@frequency: medium

- **Strong consistency:** after a write, **every** read everywhere sees it, as if there were one copy. Simple to reason about, but slower and less available.
- **Eventual consistency:** replicas **converge over time**; a read just after a write may be stale. Fast and highly available. Like counts, view counts and DNS work this way.
- **Read-your-writes:** **you** always see your own updates, even if others briefly don't. Users expect this after editing a profile.
- **Monotonic reads:** you never see data go **backwards** in time.
- **Causal consistency:** if B was caused by A (a reply to a comment), everyone sees A before B.

**ACID vs BASE:**

- **ACID** (SQL transactions): Atomicity, Consistency, Isolation, Durability.
- **BASE** (many NoSQL systems): Basically Available, Soft state, Eventually consistent.

# Communication

## REST vs GraphQL vs gRPC?
@difficulty: medium
@tags: system-design, api
@frequency: high
@important: true

| | REST | GraphQL | gRPC |
|---|---|---|---|
| Style | **Resources + HTTP verbs** (`GET /users/1`) | **One endpoint**; the client sends a **query** asking for exactly the fields it wants | **Calling remote functions** defined in `.proto` files |
| Format | Usually JSON | JSON | **Protocol Buffers** (binary, compact) |
| Transport | HTTP/1.1 or 2 | HTTP | **HTTP/2** (streaming in both directions) |
| Strengths | Simple, cacheable, universal | **No over- or under-fetching**; great for mobile and complex UIs | **Very fast**, strongly typed, streaming |
| Weaknesses | Several round trips; returns fixed shapes | Harder caching; heavy queries need limits | Not browser-friendly without a proxy; less human-readable |
| Typical use | Public APIs, CRUD apps | Frontends needing flexible data (GitHub, Shopify) | **Service-to-service** calls in microservices |

## What is idempotency? Why does it matter in APIs?
@difficulty: medium
@tags: system-design, api
@frequency: medium
@important: true

An operation is **idempotent** if doing it **many times has the same effect as doing it once**.

- `GET`, `PUT`, `DELETE` should be idempotent: deleting the same item twice leaves it deleted.
- `POST` usually isn't: posting twice creates two orders.

**Why it matters:** networks fail, so **clients retry**. If a payment request times out after the server processed it, a retry could **charge the user twice**.

**Fix: idempotency keys.** The client sends a unique `Idempotency-Key` header (a UUID) with the request. The server stores key → result; if the same key comes again, it **returns the stored result instead of doing the work again**. Stripe and payment gateways work this way.

Message consumers should be idempotent too (e.g. "set status = PAID", not "add 100"), because queues often deliver a message **more than once**.

## What is a message queue? Why use one?
@difficulty: medium
@tags: system-design, messaging
@frequency: high
@important: true

A **message queue** lets one service (the **producer**) put messages into a queue, and other services (**consumers**) process them **later, at their own pace**.

**Why use one:**

- **Asynchronous processing:** reply to the user right away ("order placed") and do slow work (emails, invoices, video encoding) in the background.
- **Decoupling:** the producer doesn't need to know who consumes, or whether they're up right now.
- **Absorbing traffic spikes:** the queue buffers bursts; consumers work through them steadily.
- **Reliability:** messages wait in the queue if a consumer crashes, and failed ones can be **retried** or moved to a **dead-letter queue**.
- **Fan-out:** one event, many consumers (pub/sub).

**Queue vs pub/sub:**

- **Queue (point-to-point):** each message goes to **one** consumer. Used to share out work.
- **Pub/sub (topics):** each message goes to **every subscriber**. Used for events like "user signed up" → email service, analytics, recommendations.

**Delivery guarantees:** *at-most-once* (may lose), *at-least-once* (may duplicate, the most common, so make consumers idempotent), *exactly-once* (hard and costly).

Examples: **Kafka** (a durable, replayable log with very high throughput), **RabbitMQ** (flexible routing), **AWS SQS / SNS**, Redis Streams.

## Polling vs long polling vs WebSockets vs Server-Sent Events?
@difficulty: medium
@tags: system-design, real-time
@frequency: high
@important: true

How does the server push **real-time updates** to a client?

| Method | How | Good for | Downsides |
|---|---|---|---|
| **Short polling** | The client asks every few seconds | Simple | Wasteful; delayed by the interval |
| **Long polling** | The client asks; the server **holds the request open until there's news**, then the client asks again | Works everywhere | One request per update; complex at scale |
| **Server-Sent Events (SSE)** | One long HTTP connection; the **server streams** events **to** the client | Notifications, live scores, **AI token streaming** | **One direction only** (server → client) |
| **WebSockets** | Upgrades HTTP to a **persistent two-way** connection | **Chat**, multiplayer games, collaborative editing | Stateful connections are harder to load balance and scale |

**Scaling WebSockets:** each server holds many open connections, so a message for user B, who is connected to server 2, must reach server 2. Use a **pub/sub layer (e.g. Redis)** between servers, or keep a "user → server" connection registry.

## What is rate limiting? Explain the algorithms.
@difficulty: hard
@tags: system-design, rate-limiting
@frequency: high
@important: true

**Rate limiting** caps how many requests a client (by user ID, API key or IP) can make in a time window. It protects against abuse, brute force and overload, and keeps usage fair. Over the limit, the server returns **429 Too Many Requests** with a `Retry-After` header.

| Algorithm | How | Pros | Cons |
|---|---|---|---|
| **Token bucket** | A bucket holds up to B tokens, refilled at R per second; each request takes one | **Allows bursts** up to B, smooth average; most popular | Two values to tune |
| **Leaky bucket** | Requests join a queue that drains at a fixed rate | **Perfectly smooth** output | Bursts get queued or dropped |
| **Fixed window counter** | Count requests per clock minute | Simplest, little memory | **Edge bursts**: up to 2× the limit around the minute boundary |
| **Sliding window log** | Store each request's timestamp; count those in the last 60 s | Exact | Memory heavy |
| **Sliding window counter** | Weighted mix of the current and previous window counts | Accurate and cheap | An approximation |

```python
import time

class TokenBucket:
    def __init__(self, capacity, refill_per_sec):
        self.capacity = capacity
        self.tokens = capacity
        self.rate = refill_per_sec
        self.last = time.monotonic()

    def allow(self):
        now = time.monotonic()
        self.tokens = min(self.capacity, self.tokens + (now - self.last) * self.rate)
        self.last = now
        if self.tokens >= 1:
            self.tokens -= 1
            return True
        return False
```

**In a distributed system**, keep the counters in **Redis**, using atomic operations (`INCR` + `EXPIRE`, or a Lua script), so every app server shares the same limits.

# Architecture

## Monolith vs microservices?
@difficulty: medium
@tags: system-design, architecture
@frequency: high
@important: true

| Monolith | Microservices |
|---|---|
| One codebase, **deployed as one unit** | Many **small services**, each with its own job, deployed **independently** |
| **Simple** to build, test, deploy and debug | Each part **scales and deploys on its own**; teams work independently |
| Fast in-process function calls | **Network calls** between services: latency and failures |
| One shared database | Usually a **database per service** |
| Gets slow to build and risky to change as it grows | Needs service discovery, an API gateway, tracing, and a plan for **distributed transactions** |

**Start with a (well-organised) monolith.** Split out services only when there's a real reason: one part needs to scale differently, separate teams keep blocking each other, or something needs isolating for reliability.

**Supporting pieces for microservices:**

- **API gateway:** a single entry point that handles routing, auth and rate limits.
- **Service discovery.**
- **Circuit breakers.**
- **Centralised logging and distributed tracing.**
- **Saga pattern** for transactions that span services.

## What is an API gateway?
@difficulty: easy
@tags: system-design, architecture
@frequency: medium

An **API gateway** is the **single entry point** in front of many backend services. Clients call the gateway, and it:

- **routes** each request to the right service (`/orders` → order service)
- handles **authentication** and **rate limiting** in one place
- terminates **SSL**
- can **combine responses** from several services into one (fewer client round trips)
- does logging, metrics, caching, and request/response transformation

Examples: Kong, AWS API Gateway, Nginx, Spring Cloud Gateway.

**Risk:** it can become a single point of failure and a bottleneck, so run several instances behind a load balancer.

## How do you make a system highly available and fault tolerant?
@difficulty: medium
@tags: system-design, reliability
@frequency: high
@important: true

**Availability** is the share of time the system works:

- 99.9% ("three nines") ≈ **8.8 hours** of downtime a year.
- 99.99% ≈ **53 minutes** a year.

**Techniques:**

- **Remove single points of failure:** run **at least 2 of everything** (servers, load balancers, databases), ideally in **different availability zones**.
- **Replication + automatic failover** for databases.
- **Health checks:** the load balancer stops sending traffic to unhealthy instances.
- **Timeouts + retries with exponential backoff and jitter:** never wait forever, and don't retry in lockstep.
- **Circuit breaker:** after repeated failures to a dependency, **stop calling it for a while** and fail fast (or serve a fallback), so the failure doesn't spread.
- **Graceful degradation:** if recommendations are down, still show the page without them.
- **Bulkheads:** isolate resources (separate thread pools or instances) so one overloaded feature can't sink everything.
- **Queues** to absorb spikes.
- **Monitoring and alerts** (metrics, logs, traces), plus **backups that you test restoring**.

## How do you generate unique IDs in a distributed system?
@difficulty: medium
@tags: system-design, distributed-systems
@frequency: medium
@important: true

A single database's auto-increment doesn't work across many servers or shards. Options:

- **UUID (v4):** 128-bit random, made anywhere with no coordination. **Simple**, but **long**, **not sortable by time**, and random inserts hurt B-tree index performance. **UUID v7** is time-ordered, which fixes the last two.
- **Database ticket server:** one DB hands out IDs (Flickr's approach). Simple, but a **bottleneck and single point of failure** unless you run two (one gives odd numbers, the other even).
- **Twitter Snowflake:** a **64-bit** ID made of:
  - **41 bits timestamp** (milliseconds)
  - **10 bits machine ID**
  - **12 bits sequence** (4,096 IDs per millisecond per machine)

  It's **roughly time-sortable**, compact, and generated locally without coordination. The main risk is clock skew between machines.
- **Range allocation:** each server reserves a block of IDs (e.g. 1,000 at a time) from a coordinator.

# Classic design problems

## Netflix is about to release a hugely awaited web series. Millions will hit play at the same moment. How do you handle the load?
@difficulty: hard
@tags: system-design, design-problem, scaling, netflix
@frequency: high
@important: true

**First, frame it:** this is a **predictable spike**. The release time is known in advance, so you **prepare beforehand** instead of reacting. Then cover three things: **before**, **at launch**, and **if things still break**.

**What actually gets hit at release:**

- Opening the app (home page, the series page)
- **Login** and **playback authorisation** (licence checks)
- The **video bytes themselves**: by far the biggest load

**1. Video delivery: move it close to users, ahead of time**

- Video is served from a **CDN**, never from the app servers. Netflix runs its own CDN, **Open Connect**, with cache servers placed **inside ISPs' networks**.
- **Pre-position the episodes** on those edge caches **during off-peak hours, days before release**, so at launch the bytes travel only a short distance and the origin barely gets touched.
- Encode each episode **ahead of time** in many resolutions and bitrates. **Adaptive bitrate streaming** lets each player drop to a lower quality when the network is busy, instead of buffering.

**2. Backend services: scale before the spike**

- **Pre-scale:** raise auto-scaling minimums and **warm up instances, caches and connection pools before release**. Auto-scaling alone reacts too slowly to a spike that arrives in one minute.
- **Cache everything that's the same for everyone:** series metadata, artwork, episode lists, and the "New release" row go into **in-memory caches** (Netflix uses **EVCache**, built on Memcached) and CDNs.
- **Stateless services behind load balancers**, deployed **active-active across several regions**, so one region can take over another's traffic.
- Databases: **read replicas** and caches for reads; spread writes like "continue watching" through **queues** instead of writing synchronously.

**3. Protect the system when demand exceeds capacity**

- **Rate limiting and load shedding:** drop low-priority traffic first (prefetching, analytics events) so **"press play" keeps working**.
- **Graceful degradation:** if the personalised recommendation service is overloaded, **show a generic, pre-computed row** instead of an error. The user can still watch.
- **Circuit breakers and timeouts** between services (Netflix built **Hystrix** for this), so one slow service doesn't take others down.
- **Retries with exponential backoff and jitter** in the apps, so millions of clients don't retry at the same instant.
- **Queues** absorb bursts of writes (watch history, ratings).

**4. Before the day: prove it works**

- **Load-test** with realistic traffic at more than the expected peak.
- **Chaos engineering:** deliberately kill servers or a whole region in advance (Netflix's **Chaos Monkey** and related tools) to check failover really works.
- **Feature-freeze** risky deployments before the release, and have a **monitoring "war room"** with dashboards and alerts, plus a rollback plan.

**Good follow-ups to raise:**

- **On-demand vs live:** a series release is on-demand, so content can be pre-positioned. **Live events** (a live match or fight) are much harder, because content can't be cached in advance and everyone watches the same moment.
- **Spreading the spike:** releasing at one global time creates one huge peak, while time-zone-based releases spread it out. That's a product trade-off against everyone watching together.

**One-line summary:** "Push the video to the edge in advance, pre-scale and warm the backend, cache everything that isn't personal, and protect the play button with load shedding, graceful degradation and circuit breakers."

## Design a URL shortener (like bit.ly).
@difficulty: hard
@tags: system-design, design-problem
@frequency: high
@important: true

**Requirements:**

- Shorten a long URL and redirect short → long. Optional: custom aliases, expiry, click analytics.
- Very **read-heavy** (about 100:1), redirects must be **fast**, highly available, and codes unguessable enough.

**Estimate:** 100M new URLs a month ≈ 40 writes a second, and about 4,000 reads a second. 5 years ≈ 6B URLs × 500 bytes ≈ **3 TB**.

**API:**

- `POST /api/shorten {longUrl}` → `{shortUrl}`
- `GET /{code}` → **301 or 302 redirect**
  - **301** (permanent) lets browsers cache it, which means less load but lost analytics.
  - **302** sends every click through you, which keeps analytics.

**Generating the code:**

- **Base62** (`a-z A-Z 0-9`): 7 characters give 62⁷ ≈ **3.5 trillion** codes.
- **Option A: counter + base62.** A unique ID (Snowflake, or ranges handed out to servers) converted to base62. **No collisions**, but codes are sequential and guessable unless shuffled.
- **Option B: hash** (MD5/SHA of the URL) → take 7 characters. Needs a **collision check** and retry.
- **Option C:** a pre-generated pool of unused random codes (a key generation service).

**Storage:** a key-value / NoSQL store (`code → longUrl, createdAt, expiry, userId`). It's a simple lookup with huge scale and no joins.

**Read path:** request → load balancer → app → **Redis cache** (the popular links are a small hot set) → DB on a miss → redirect. Analytics events go to a **queue** (Kafka), not the redirect path.

**Extras:** rate-limit creation, check URLs for malware, delete expired links with a background job.

## Design a rate limiter.
@difficulty: hard
@tags: system-design, design-problem, rate-limiting
@frequency: high
@important: true

**Requirements:** limit requests per user, IP or API key (e.g. 100 per minute); **low latency** (it's on every request); works across **many servers**; clear errors (429 + `Retry-After`); configurable rules per endpoint and plan.

**Where it lives:** in the **API gateway** or as middleware, before the request reaches business logic.

**Algorithm:** **token bucket** (allows short bursts) or a **sliding window counter** (accurate and cheap).

**Distributed state:** keep counters in **Redis**:

- **Fixed window:** `INCR rate:{user}:{minute}`, plus `EXPIRE 60` on the first hit.
- Use a **Lua script** (atomic) so check-and-update can't race between servers.
- Redis is in-memory, so the check takes about a millisecond.

**Design details:**

- **Rules** in a config store (e.g. free plan 100/min, pro 1,000/min, login 5/min per IP), cached in each server.
- **Headers:** `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `Retry-After`.
- **If Redis is down:** **fail open** (allow requests, to stay available) or **fail closed** (block, to stay secure). Say which and why.
- **Hard vs soft limits;** optional per-server local limiter to reduce Redis load.

## Design a chat application (like WhatsApp).
@difficulty: hard
@tags: system-design, design-problem, real-time
@frequency: high
@important: true

**Requirements:** one-to-one and group chat, **real-time delivery**, online/last-seen status, delivered and read receipts, message history, offline delivery, media.

**Connections:**

- Each client keeps a **WebSocket** to a **chat server**.
- A **session service** (Redis) records `user → which chat server`.

**Sending a message (A → B):**

1. A sends it over its WebSocket to chat server 1.
2. Server 1 gives it an **ID** (time-sortable, per conversation), **stores it** (message DB), and acknowledges to A (✓ sent).
3. It looks up B's server.
   - B is **online** on server 2: forward it through **pub/sub** (Redis or Kafka), and server 2 pushes it down B's WebSocket.
   - B is **offline**: send a **push notification** (FCM/APNs); B gets it when it reconnects.
4. B's app acknowledges, so A sees ✓✓ delivered, then a read receipt.

**Storage:**

- Messages: a **wide-column store** (Cassandra / HBase), **partitioned by `conversation_id`** and sorted by message ID. It handles heavy writes, and "latest 50 messages in a chat" is a fast range read.
- Users and groups: SQL.
- Media: **object storage (S3) + CDN**; the message only holds the link.

**Groups:** fan-out to each member's server. For huge groups, fan out through a queue.

**Other points:**

- **Ordering** within a conversation (by sequence or ID).
- **Retries + idempotent message IDs**, so there are no duplicates.
- **End-to-end encryption** (Signal protocol): the server only stores ciphertext.
- **Presence** through heartbeats with a TTL in Redis.

## Design a news feed (like Instagram or Twitter).
@difficulty: hard
@tags: system-design, design-problem
@frequency: high
@important: true

**Requirements:** users post, follow others, and see a **feed** of posts from people they follow, newest or ranked first. It's **very read-heavy**, and the feed should load in under about 200 ms.

**The key decision is how the feed is built:**

- **Fan-out on write (push):** when a user posts, **add the post ID to every follower's feed cache** (a Redis list per user). Reading a feed is very fast, but a **celebrity with 50M followers** means 50M writes per post.
- **Fan-out on read (pull):** when a user opens the app, **fetch recent posts from everyone they follow** and merge them. Writes are cheap, but **reads are slow** for people who follow many accounts.
- **Hybrid (what real systems do):** push for normal users; for **celebrities, pull** their posts at read time and merge them in.

**Components:**

- **Post service:** stores posts in a DB, with media in S3 + CDN.
- **Social graph service:** who follows whom (a DB plus a cache).
- **Fan-out workers:** fed by a queue (Kafka) on each new post.
- **Feed cache:** Redis, the latest ~500 post IDs per user.
- **Feed service:** reads the IDs, fetches post details in batches (cached), and applies **ranking** (an ML model scoring engagement) if needed.
- **Pagination with cursors** (`?after=postId`), not page numbers, because new posts keep arriving.

## Design a notification system.
@difficulty: medium
@tags: system-design, design-problem
@frequency: medium

**Requirements:** send **push, SMS and email** (and in-app) notifications, triggered by events or scheduled; respect user **preferences** and quiet hours; **don't lose or duplicate** messages; handle spikes (a sale announcement to 10M users).

**Flow:**

1. Services publish events ("order shipped") to a **notification service API** or straight to a queue.
2. The notification service:
   - checks **user preferences** and opt-outs (cached)
   - fills in the **template** (language, personal details)
   - applies **rate limits** (don't spam) and **de-duplication** (an idempotency key per notification)
3. It puts each notification on a **queue per channel** (push / SMS / email), so a slow email provider doesn't delay push notifications.
4. **Workers** call the third-party providers: **FCM/APNs** (push), Twilio (SMS), SES/SendGrid (email).
5. **Failures:** retry with exponential backoff; after N attempts, move to a **dead-letter queue**. Switch to a backup provider if one is down.
6. A **notification log** records the status (sent, delivered, opened) for analytics and support.

**Scheduled and bulk sends:** a scheduler service puts jobs on the queue at the right time, throttled so millions aren't sent in the same second.

## Design a file storage service (like Google Drive or Dropbox).
@difficulty: hard
@tags: system-design, design-problem
@frequency: medium

**Requirements:** upload and download files, **sync across devices**, sharing with permissions, version history; large files; durable (never lose data).

**Key ideas:**

- **Split files into chunks** (e.g. 4 MB), each identified by its **content hash**:
  - **Resumable uploads:** only failed chunks are re-sent.
  - **Delta sync:** when a file changes, upload **only the changed chunks**.
  - **Deduplication:** identical chunks (even across users) are stored once.
- **Metadata DB** (SQL: files, folders, versions, chunk lists, permissions) is **kept separate from the file data**, which goes to **object storage** (S3) and is served through a **CDN** for downloads.
- **Upload flow:** the client asks the API for **pre-signed URLs**, uploads chunks **directly to S3** (not through your app servers), then tells the metadata service to commit the new version.
- **Sync:** each client keeps a connection (long polling or WebSocket) to a **notification service**. When a file changes, other devices are told and pull the changed chunks.
- **Conflicts:** if two devices edit offline, keep both copies ("file (conflicted copy)") or let the latest version win, and keep the history.
- **Durability:** S3-style storage replicates across zones; offer version history and a recycle bin.

## Design a parking lot (low-level design).
@difficulty: medium
@tags: system-design, lld, oop
@frequency: high
@important: true

**Low-level design (LLD)** checks **object-oriented modelling**: classes, relationships, and SOLID principles.

**Clarify:** several floors; spot sizes (small, medium, large); vehicle types (bike, car, truck); a ticket on entry; fee on exit by duration; show free spots.

**Main classes:**

- `ParkingLot`: a **singleton**, with floors and entry/exit gates.
- `Floor`: a list of spots and a free count per size.
- `ParkingSpot`: id, size, `isFree`, and the current vehicle.
- `Vehicle` (abstract) → `Bike`, `Car`, `Truck`, each with a required spot size.
- `Ticket`: id, vehicle, spot, entry time.
- `FeeStrategy` (interface) → `HourlyFee`, `WeekendFee`. The **strategy pattern** makes pricing easy to change.
- `SpotAllocator`: finds the nearest free spot that fits.

```python
from enum import Enum
from datetime import datetime

class Size(Enum):
    SMALL = 1
    MEDIUM = 2
    LARGE = 3

class Spot:
    def __init__(self, sid, size):
        self.id, self.size, self.vehicle = sid, size, None

    def fits(self, vehicle):
        return self.vehicle is None and self.size.value >= vehicle.size.value

class ParkingLot:
    def __init__(self, spots, fee_per_hour=20):
        self.spots = spots
        self.fee_per_hour = fee_per_hour
        self.tickets = {}

    def park(self, vehicle):
        for spot in self.spots:
            if spot.fits(vehicle):
                spot.vehicle = vehicle
                ticket = (vehicle.plate, spot, datetime.now())
                self.tickets[vehicle.plate] = ticket
                return ticket
        return None          # lot full for this size

    def leave(self, plate):
        _, spot, start = self.tickets.pop(plate)
        spot.vehicle = None
        hours = max(1, int((datetime.now() - start).total_seconds() // 3600) + 1)
        return hours * self.fee_per_hour
```

**Talking points:**

- Keep a **free-spot list per size** (e.g. a min-heap by distance) for O(log n) allocation.
- **Thread safety** when two gates assign the same spot: lock or use an atomic compare-and-set.
- **Open/closed principle:** add a new vehicle type or pricing rule without changing existing classes.

## Design an LRU cache.
@difficulty: medium
@tags: system-design, lld, data-structures
@frequency: high
@important: true

**Requirements:** `get(key)` and `put(key, value)` in **O(1)**; when the cache is full, evict the **least recently used** item.

**Data structures:**

- A **hash map**: key → node, for O(1) lookup.
- A **doubly linked list** in usage order: most recent at the head, least recent at the tail. O(1) to move a node to the front or remove the tail.

```python
class Node:
    def __init__(self, key=0, val=0):
        self.key, self.val = key, val
        self.prev = self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.map = {}
        self.head, self.tail = Node(), Node()     # dummy ends
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _add_front(self, node):
        node.next, node.prev = self.head.next, self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.map:
            return -1
        node = self.map[key]
        self._remove(node)
        self._add_front(node)
        return node.val

    def put(self, key, val):
        if key in self.map:
            self._remove(self.map[key])
        node = Node(key, val)
        self.map[key] = node
        self._add_front(node)
        if len(self.map) > self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.map[lru.key]
```

In Python, `collections.OrderedDict` with `move_to_end()` and `popitem(last=False)` does the same thing in a few lines. Mention it, but interviewers usually want the linked-list version.

**At system scale:** Redis offers LRU-style eviction (`maxmemory-policy allkeys-lru`). For a **thread-safe** version, add a lock, or split the cache into segments.
