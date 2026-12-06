<!--
Computer networks: the questions asked most in placement and SDE interviews.
-->

# Basics and models

## What is a computer network? What are LAN, MAN, WAN and PAN?
@difficulty: easy
@tags: cn, basics
@frequency: medium

A **computer network** is a set of devices (nodes) connected so they can **share data and resources**.

| Type | Range | Example |
|---|---|---|
| **PAN** (Personal Area Network) | A few metres | Bluetooth earbuds, phone hotspot |
| **LAN** (Local Area Network) | A building or campus | Office or home Wi-Fi network |
| **MAN** (Metropolitan Area Network) | A city | City-wide cable network |
| **WAN** (Wide Area Network) | Countries, continents | A company's network linking offices in different cities |
| **GAN** (Global Area Network) | The whole world | **The internet**, the largest network of networks |

**LAN** comes in two kinds: **wired** (Ethernet cables to a switch) and **wireless / WLAN** (Wi-Fi to an access point). A company's LAN is often called its **enterprise network**.

## What are the network topologies?
@difficulty: easy
@tags: cn, basics
@frequency: medium

- **Bus:** all devices share one cable. Cheap, but one cable break takes everything down.
- **Star:** every device connects to a **central switch or hub**. Easy to manage; the most common in LANs. If the centre fails, the network fails.
- **Ring:** each device connects to two neighbours in a loop. One break can stop the ring (unless it's a dual ring).
- **Mesh:** devices connect to many or all others. **Very reliable** (many paths), but expensive. The internet's core is a partial mesh.
- **Tree:** stars connected in a hierarchy.
- **Hybrid:** a mix of the above.

## Explain the OSI model and its 7 layers.
@difficulty: medium
@tags: cn, osi
@frequency: high
@important: true

The **OSI (Open Systems Interconnection)** model splits networking into **7 layers**, each with its own job. Mnemonic, top to bottom: **"All People Seem To Need Data Processing."**

| # | Layer | Job | Data unit | Examples |
|---|---|---|---|---|
| 7 | **Application** | Network services for apps | Data | HTTP, FTP, SMTP, DNS |
| 6 | **Presentation** | Format, **encryption**, compression | Data | TLS/SSL, JPEG, UTF-8 |
| 5 | **Session** | Open, manage and close sessions | Data | RPC, NetBIOS |
| 4 | **Transport** | **End-to-end delivery**, ports, reliability | **Segment** (TCP) / datagram (UDP) | TCP, UDP |
| 3 | **Network** | **Logical addressing and routing** between networks | **Packet** | IP, ICMP, routers |
| 2 | **Data link** | Delivery **within one network**, MAC addresses, error detection | **Frame** | Ethernet, Wi-Fi (802.11), switches |
| 1 | **Physical** | Raw **bits** over a medium | **Bits** | Cables, fibre, radio, hubs |

**Encapsulation:** going down the stack, each layer adds its own **header** (the data link layer also adds a trailer). The receiver strips them off going up.

## What is the TCP/IP model? How does it compare to OSI?
@difficulty: medium
@tags: cn, osi, tcp-ip
@frequency: high
@important: true

The **TCP/IP model** is the model the **internet actually uses**. It has 4 layers (some books say 5):

| TCP/IP layer | Matches OSI layers | Protocols |
|---|---|---|
| **Application** | Application + Presentation + Session (7, 6, 5) | HTTP, DNS, SMTP, FTP, SSH |
| **Transport** | Transport (4) | TCP, UDP |
| **Internet** | Network (3) | IP, ICMP, ARP* |
| **Network access / Link** | Data link + Physical (2, 1) | Ethernet, Wi-Fi |

| OSI | TCP/IP |
|---|---|
| **Theoretical reference** model, from ISO | **Practical** model used on the internet, from the US Department of Defense (DoD) |
| 7 layers | 4 layers |
| Defined before its protocols | Built around existing protocols |
| Clear split of services, interfaces and protocols | Less strict |

*ARP sits between layers 2 and 3.

## What are the networking devices: hub, switch, router, bridge, gateway?
@difficulty: easy
@tags: cn, devices
@frequency: high
@important: true

| Device | OSI layer | What it does |
|---|---|---|
| **Hub** | 1 (Physical) | Repeats incoming bits **to every port**. Not smart, so it causes collisions. Mostly obsolete. |
| **Repeater** | 1 | Regenerates a weak signal to extend range |
| **Bridge** | 2 (Data link) | Connects two LAN segments, filtering by MAC address |
| **Switch** | 2 | Learns which **MAC address** is on which port and sends frames **only to the right port**. Each port is its own collision domain. |
| **Router** | 3 (Network) | Forwards **packets between different networks** using **IP addresses** and a routing table. Your home router connects your LAN to the internet. |
| **Gateway** | Up to 7 | Connects networks that use **different protocols** and translates between them |
| **Modem** | 1 | Converts digital data to and from signals for the phone, cable or fibre line |

**Key difference:** a **switch** works within one network (MAC addresses); a **router** connects different networks (IP addresses).

## What are unicast, broadcast, multicast and anycast?
@difficulty: easy
@tags: cn, basics
@frequency: low

- **Unicast:** one sender → **one** receiver. Most traffic, e.g. loading a web page.
- **Broadcast:** one sender → **every device on the network**, e.g. an ARP request or DHCP discover.
- **Multicast:** one sender → a **group** of interested receivers, e.g. IPTV, video conferencing.
- **Anycast:** one sender → the **nearest** of several servers sharing the same address, e.g. DNS root servers and CDNs.

## What are nodes and links?
@difficulty: easy
@tags: cn, basics
@frequency: low

- **Node:** any device in a network that can **send, receive or forward data**: computers, phones, printers, servers, routers, switches.
- **Link:** the **connection between two nodes**. It can be **wired** (copper, fibre) or **wireless** (Wi-Fi, Bluetooth, satellite).

A network is just **nodes connected by links**; the **topology** is how they're arranged.

## What are simplex, half-duplex and full-duplex transmission?
@difficulty: easy
@tags: cn, physical
@frequency: medium

- **Simplex:** data flows in **one direction only**. Examples: keyboard → computer, TV broadcast.
- **Half-duplex:** **both directions, but one at a time**. Examples: walkie-talkie, old hub-based Ethernet, Wi-Fi on one channel.
- **Full-duplex:** **both directions at the same time**. Examples: phone call, modern switched Ethernet.

## What are the types of network delay? Bandwidth vs latency?
@difficulty: medium
@tags: cn, performance
@frequency: medium
@important: true

**Total delay (latency)** for a packet = processing + queueing + transmission + propagation.

| Delay | What it is | Depends on |
|---|---|---|
| **Processing** | A router reads the header and decides where to send it | Router speed (microseconds) |
| **Queueing** | Waiting in a router's buffer behind other packets | **Congestion**, the most unpredictable part |
| **Transmission** | Time to **push all the bits onto the link** = packet size ÷ bandwidth | Packet size, **bandwidth** |
| **Propagation** | Time for the signal to **travel** the distance = distance ÷ signal speed | **Distance** and medium (about 2 × 10⁸ m/s in fibre) |

**Example:** a 1,000-byte packet on a 1 Mbps link takes 8,000 bits ÷ 10⁶ = **8 ms to transmit**. Sending it 2,000 km over fibre takes 2 × 10⁶ m ÷ 2 × 10⁸ m/s = **10 ms to propagate**.

**Bandwidth vs latency:**

- **Bandwidth** is how much data per second a link can carry, like **the number of lanes on a highway**.
- **Latency** is how long one packet takes to arrive, like **the travel time**.

A huge download needs bandwidth; a video call or game needs low latency. **Throughput** is the data rate you actually get, which is usually below the bandwidth.

# Transport layer: TCP and UDP

## TCP vs UDP?
@difficulty: easy
@tags: cn, tcp, udp
@frequency: high
@important: true

| TCP | UDP |
|---|---|
| **Connection-oriented**: 3-way handshake first | **Connectionless**: just send |
| **Reliable**: acknowledgements and retransmission | **Unreliable**: no ACKs, packets may be lost |
| **Ordered** delivery (sequence numbers) | No ordering |
| **Flow control and congestion control** | None |
| Bigger header (**20–60 bytes**) | Small header (**8 bytes**) |
| **Slower**, more overhead | **Faster**, low latency |
| Byte stream | Individual datagrams |
| HTTP/1.1 and HTTP/2, email, file transfer, SSH | **DNS, video calls, online gaming, live streaming, VoIP**, QUIC/HTTP/3 |

**Rule of thumb:** use TCP when **every byte must arrive correctly**; use UDP when **speed matters more** than an occasional lost packet (a missing video frame is better than a frozen call).

## Explain the TCP 3-way handshake.
@difficulty: medium
@tags: cn, tcp
@frequency: high
@important: true

TCP sets up a connection in three steps before any data is sent:

1. **SYN:** the client sends `SYN` with its initial sequence number, **seq = x**.
2. **SYN-ACK:** the server replies with `SYN + ACK`, **seq = y, ack = x + 1**.
3. **ACK:** the client sends `ACK`, **ack = y + 1**. The connection is **established**.

**Why three steps, not two?** Both sides need to **send their own starting sequence number and confirm the other's**. Three steps also protect against an **old, delayed SYN** opening a connection by mistake.

**Follow-up: what if the SYN-ACK is lost?** The client gets no reply, so it **times out and resends the SYN** (with a growing wait between retries). The server also resends its SYN-ACK if no ACK arrives.

**Security note:** a **SYN flood** attack sends many SYNs and never completes step 3, filling the server's half-open connection queue. The defence is **SYN cookies**.

## How is a TCP connection closed? What is TIME_WAIT?
@difficulty: medium
@tags: cn, tcp
@frequency: medium

TCP uses a **4-way handshake** to close, because each direction is closed separately:

1. The client sends **FIN**: "I'm done sending."
2. The server sends **ACK**. The server can still send its remaining data (half-close).
3. The server sends its own **FIN**.
4. The client sends **ACK**, then waits in **TIME_WAIT** before fully closing.

**TIME_WAIT** lasts **2 × MSL** (maximum segment lifetime, typically 30 s–2 min) so that:

- if the final ACK is lost, the client can resend it when the server resends its FIN
- old delayed packets from this connection die out before a new connection reuses the same ports

## How does TCP guarantee reliable delivery?
@difficulty: medium
@tags: cn, tcp
@frequency: high
@important: true

- **Sequence numbers:** every byte is numbered, so the receiver can **put segments in order** and **detect duplicates**.
- **Acknowledgements (ACKs):** the receiver confirms what it got (cumulative ACK = "I have everything up to byte N").
- **Retransmission:** if no ACK arrives before a **timeout**, the segment is resent. **Fast retransmit:** 3 duplicate ACKs mean a segment was probably lost, so resend it without waiting for the timeout.
- **Checksum:** detects corrupted segments, which are dropped and resent.
- **Flow control:** the sliding window, so a fast sender doesn't overwhelm a slow receiver.
- **Congestion control:** the sender slows down when the network is overloaded.

## What is flow control? Explain the sliding window.
@difficulty: medium
@tags: cn, tcp
@frequency: high

**Flow control** stops a **fast sender from overwhelming a slow receiver**.

**Sliding window:**

- The receiver advertises a **receive window (rwnd)**: how many bytes it can still buffer.
- The sender may have at most that many **unacknowledged bytes** in flight.
- As ACKs arrive, the window **slides forward** and more data can be sent.
- If the receiver's buffer fills up, it advertises **window = 0** and the sender pauses (sending occasional probes until the window opens).

**Related protocols:**

- **Stop-and-wait:** window = 1, send one and wait. Simple but slow.
- **Go-Back-N:** on a loss, resend **that segment and everything after it**.
- **Selective Repeat:** resend **only the lost segments**. More efficient, but the receiver must buffer out-of-order segments.

## What is congestion control? Explain slow start and AIMD.
@difficulty: hard
@tags: cn, tcp
@frequency: high
@important: true

**Flow control protects the receiver; congestion control protects the network.** The sender keeps a **congestion window (cwnd)** and sends at most `min(cwnd, rwnd)`.

**Phases (TCP Reno):**

1. **Slow start:** cwnd starts small (e.g. 1 MSS, or 10 in modern stacks) and **doubles every round trip** (exponential growth) until it reaches the **slow-start threshold (ssthresh)**.
2. **Congestion avoidance:** above ssthresh, cwnd grows by **1 MSS per round trip** (linear growth).
3. **On loss:**
   - **Timeout** (serious congestion): ssthresh = cwnd / 2, cwnd = 1, back to slow start.
   - **3 duplicate ACKs** (mild): **fast retransmit + fast recovery**, so ssthresh = cwnd / 2 and cwnd = ssthresh, then continue linearly.

This pattern is **AIMD: Additive Increase, Multiplicative Decrease**, which gives the classic sawtooth graph.

Modern algorithms: **CUBIC** (Linux default) and **BBR** (Google; models bandwidth and delay instead of reacting to loss).

## What are ports and sockets? Name some well-known ports.
@difficulty: easy
@tags: cn, transport
@frequency: high
@important: true

- **IP address** identifies a **device**; a **port** (16-bit, 0–65535) identifies an **application/process** on that device.
- A **socket** = **IP address + port**. A TCP connection is uniquely identified by the 4-tuple `(source IP, source port, destination IP, destination port)`.

**Follow-up: can two services use the same port?** Not with the same protocol on the same IP at the same time. But **TCP and UDP ports are separate**, so TCP 53 and UDP 53 (both DNS) can be used together.

**Port ranges:**

- 0–1023: well-known ports
- 1024–49151: registered ports
- 49152–65535: dynamic (temporary client) ports

| Port | Protocol |
|---|---|
| 20/21 | FTP (data/control) |
| 22 | SSH |
| 23 | Telnet |
| 25 | SMTP |
| 53 | **DNS** |
| 67/68 | DHCP |
| **80** | **HTTP** |
| 110 | POP3 |
| 143 | IMAP |
| **443** | **HTTPS** |
| 161 | SNMP |
| 3306 | MySQL |
| 27017 | MongoDB |

# Network layer: IP and addressing

## What is an IP address? IPv4 vs IPv6?
@difficulty: easy
@tags: cn, ip
@frequency: high
@important: true

An **IP address** is a logical address that identifies a device on a network, so packets can be routed to it.

| IPv4 | IPv6 |
|---|---|
| **32-bit**, about **4.3 billion** addresses | **128-bit**, about 3.4 × 10³⁸ addresses |
| Dotted decimal: `192.168.1.10` | Hex groups: `2001:db8::1` |
| Addresses have **run out**, so NAT is needed | Enough addresses that NAT isn't needed |
| Header 20–60 bytes, with a checksum | Fixed 40-byte header, no checksum (faster routing) |
| Optional IPsec | IPsec built into the design |
| Broadcast supported | **No broadcast**; uses multicast and anycast |
| DHCP or manual configuration | Can **auto-configure** itself (SLAAC) |

**Today both run side by side.** IPv4 and IPv6 can't talk to each other directly, so networks use **transition methods**:

- **Dual stack:** a device runs both (most common).
- **Tunnelling:** IPv6 packets carried inside IPv4.
- **NAT64:** translation between the two.

## What are public and private IP addresses? What is NAT?
@difficulty: medium
@tags: cn, ip, nat
@frequency: high
@important: true

**Private IP ranges** (not routable on the internet, free to reuse in any LAN):

- `10.0.0.0/8`
- `172.16.0.0/12`
- `192.168.0.0/16`

**Public IPs** are globally unique and reachable on the internet. They're assigned by your ISP.

**NAT (Network Address Translation):** the router translates **private addresses to its one public address**, so many devices can share one public IP.

- **PAT / NAT overload** (what home routers do): the router also changes the **port number** and keeps a table `(private IP:port) ↔ (public IP:new port)` so replies reach the right device.
- **Benefits:** saves IPv4 addresses, and hides internal devices (unsolicited incoming traffic is dropped by default).
- **Downsides:** breaks end-to-end connectivity, so peer-to-peer and hosting need **port forwarding** or NAT traversal (STUN/TURN in video calls).

**Types of NAT:**

- **Static NAT:** a fixed **one-to-one** mapping of a private IP to a public IP. Used for servers that must be reachable from outside.
- **Dynamic NAT:** private IPs are mapped to addresses from a **pool** of public IPs, as needed.
- **PAT (NAT overload):** **many devices share one public IP**, told apart by port numbers. The most common type, used by every home router.

NAT exists mainly because **IPv4 ran out of addresses**. IPv6 has enough addresses that every device can have its own public one.

## What is subnetting? What does /24 mean?
@difficulty: medium
@tags: cn, ip, subnetting
@frequency: high
@important: true

**Subnetting** divides a network into smaller networks (subnets) for better organisation, security and less broadcast traffic.

**CIDR notation:** `192.168.1.0/24` means the **first 24 bits are the network part** and the remaining **8 bits are for hosts**.

- **Subnet mask** for /24: `255.255.255.0`.
- Addresses in the block: 2⁸ = **256**. **Usable hosts: 2⁸ − 2 = 254**, because the first address is the **network address** and the last is the **broadcast address**.

**Worked example:** `192.168.10.0/26`

- Host bits = 32 − 26 = 6, so a block size of 2⁶ = **64**, and **62 usable hosts**.
- Subnets: `.0–.63`, `.64–.127`, `.128–.191`, `.192–.255`.
- For `.64/26`: network = `.64`, broadcast = `.127`, usable = `.65–.126`.

**Splitting a /24 into two /25s:**

- `192.168.1.0/25`: `.0–.127`, usable `.1–.126`.
- `192.168.1.128/25`: `.128–.255`, usable `.129–.254`.
- Each new bit added to the network part **doubles the number of subnets** and **halves the hosts** in each one.

**Common masks:**

| CIDR | Mask | Addresses |
|---|---|---|
| /8 | 255.0.0.0 | about 16.7 million |
| /16 | 255.255.0.0 | 65,536 |
| /24 | 255.255.255.0 | 256 |
| /30 | 255.255.255.252 | 4 (2 usable, used for router-to-router links) |
| /32 | 255.255.255.255 | 1 (a single host) |

**Why subnet:** less broadcast traffic, **isolation** between groups (security), and less wasted address space.

**Formulas:**

- Usable hosts = **2^(host bits) − 2**.
- Number of subnets when borrowing *n* bits = **2ⁿ**.

## What are IP address classes?
@difficulty: easy
@tags: cn, ip
@frequency: medium

The old **classful** scheme (now replaced by CIDR, but still asked):

| Class | First octet | Default mask | Use |
|---|---|---|---|
| **A** | 1–126 | /8 (`255.0.0.0`) | Very large networks |
| **B** | 128–191 | /16 (`255.255.0.0`) | Medium networks |
| **C** | 192–223 | /24 (`255.255.255.0`) | Small networks |
| **D** | 224–239 | none | **Multicast** |
| **E** | 240–255 | none | Experimental |

**Special addresses:**

- `127.0.0.0/8` is **loopback** (`127.0.0.1` = localhost): traffic never leaves the machine. Used to test the network stack.
- `0.0.0.0` means "this host / any address" (e.g. a server listening on all interfaces).
- `255.255.255.255` is a **broadcast** on the local network.
- `169.254.x.x` is **link-local (APIPA)**: what a device gives itself when DHCP fails.
- **Private ranges:** `10.0.0.0/8` (inside class A), `172.16.0.0/12` (class B), `192.168.0.0/16` (class C).

So class A's usable range is **1–126**, because 0 and 127 are reserved.

## What is ARP?
@difficulty: medium
@tags: cn, arp
@frequency: high
@important: true

**ARP (Address Resolution Protocol)** finds the **MAC address for a known IP address** on the local network.

1. Host A wants to send to `192.168.1.5` but doesn't know its MAC address.
2. A **broadcasts** an ARP request: "Who has 192.168.1.5? Tell 192.168.1.2."
3. The owner **replies directly** (unicast) with its MAC address.
4. A stores the answer in its **ARP cache** for a while.

If the destination is on **another network**, A asks ARP for its **default gateway's (router's) MAC** instead, and the router forwards the packet.

**Security:** **ARP spoofing**, where an attacker answers with their own MAC to intercept traffic (man-in-the-middle). Defences: dynamic ARP inspection, static entries, encryption (HTTPS).

## What is DHCP? Explain the DORA process.
@difficulty: medium
@tags: cn, dhcp
@frequency: high
@important: true

**DHCP (Dynamic Host Configuration Protocol)** automatically gives a device its **IP address, subnet mask, default gateway and DNS servers** when it joins a network. It uses UDP ports 67 (server) and 68 (client).

**DORA:**

1. **Discover:** the new device **broadcasts** "Is there a DHCP server?"
2. **Offer:** a server offers an IP address and settings.
3. **Request:** the device broadcasts "I'll take that offer." (Broadcast, so other servers know their offers weren't chosen.)
4. **Acknowledge:** the server confirms, and the device uses the address.

The address is a **lease** with an expiry time. The device renews it at half the lease time.

## What is ICMP? How do ping and traceroute work?
@difficulty: medium
@tags: cn, icmp
@frequency: medium

**ICMP (Internet Control Message Protocol)** carries **error and diagnostic messages** for IP, e.g. "destination unreachable" and "time exceeded".

- **ping:** sends ICMP **Echo Request**; the target replies with **Echo Reply**. Measures whether a host is **reachable** and the **round-trip time**.
- **traceroute** (`tracert` on Windows): sends packets with **TTL = 1, 2, 3…**. Each router **decrements TTL**, and the router where it hits **0** sends back an ICMP **Time Exceeded** message, revealing itself. This maps every hop on the path.

**TTL (Time To Live)** is a counter in every IP packet. Each router **subtracts 1**, and at **0 the packet is dropped**. This stops packets from looping forever when routes are misconfigured.

- Default starting TTLs differ by OS: about **64** on Linux and macOS, **128** on Windows. So the TTL in a ping reply gives a rough hint of the remote OS.

**Follow-up: ping works but the website doesn't load. What does that mean?** Basic IP connectivity (layer 3) is fine, so the problem is **higher up**. For example:

- the **port is blocked** by a firewall
- the **web service isn't running**
- DNS gives the wrong address
- an application error (check with `curl -v`, `telnet host 443`, or `nslookup`)

The reverse also happens: many servers **block ICMP**, so ping can fail even though the website works.

## What is routing? Static vs dynamic routing? Distance vector vs link state?
@difficulty: medium
@tags: cn, routing
@frequency: medium

**Routing** is choosing the path a packet takes across networks. Routers use a **routing table** (destination network → next hop).

- **Static routing:** routes are entered **by hand**. Simple and secure, but doesn't adapt to failures.
- **Dynamic routing:** routers **exchange information** and update routes automatically.

| Distance vector | Link state |
|---|---|
| Each router shares its **whole routing table with neighbours** | Each router shares info about **its own links with everyone** |
| Uses **Bellman-Ford** | Each router builds the full map and runs **Dijkstra** |
| Slow to converge; **count-to-infinity** problem | **Fast convergence**, no loops |
| Less CPU and memory | More CPU and memory |
| e.g. **RIP** (hop count, max 15) | e.g. **OSPF**, IS-IS |

**BGP** (Border Gateway Protocol) routes **between ISPs and large networks** (autonomous systems) on the internet. It's a *path vector* protocol.

## What is a VLAN? Why is it used?
@difficulty: medium
@tags: cn, vlan, data-link
@frequency: medium
@important: true

A **VLAN (Virtual LAN)** splits **one physical switch network into several separate logical networks**.

- Normally, every device on a switch is in **one broadcast domain**: an ARP broadcast reaches everyone.
- With VLANs, each VLAN is its **own broadcast domain**. Broadcasts stay inside their VLAN, and devices in different VLANs **can't talk directly**.
- A VLAN can **span several switches**. Links between switches (**trunk ports**) tag each frame with a **VLAN ID** (1–4094) using the **IEEE 802.1Q** standard.
- Traffic **between VLANs** needs **inter-VLAN routing** through a router or a **Layer 3 switch**.

**Why use them:**

- **Security:** e.g. HR, Engineering and guest Wi-Fi are kept apart, even on the same switches.
- **Less broadcast traffic.**
- **Flexible management:** devices are grouped by team or function instead of by where they're plugged in.

VLAN 1 is the default VLAN on most switches.

# Application layer

## What happens when you type a URL in the browser and press Enter?
@difficulty: medium
@tags: cn, web, system-design
@frequency: high
@important: true

Example: `https://www.google.com`

1. **URL parsing:** the browser works out the protocol (HTTPS), host and path.
2. **DNS lookup:** find the IP of `www.google.com`. Checks in order: browser cache → OS cache → `hosts` file → the **DNS resolver** (ISP or 8.8.8.8), which asks **root → `.com` TLD → Google's authoritative server** if needed.
3. **TCP connection:** a 3-way handshake with the server's IP on port **443**.
4. **TLS handshake:** agree on encryption, verify the server's **certificate**, and create session keys.
5. **HTTP request:** `GET / HTTP/1.1` (or HTTP/2) with headers like Host, cookies and User-Agent.
6. **Server side:** a load balancer → web server → application → database, which builds the response.
7. **HTTP response:** status (`200 OK`), headers and the HTML body.
8. **Rendering:** the browser parses the HTML into the **DOM** and CSS into the **CSSOM**, runs JavaScript, fetches images, CSS and JS (more requests, often from a CDN), then lays out and paints the page.
9. The connection is **kept alive** for reuse, and closed later.

Under the hood, every packet also goes through **ARP** (to find the router's MAC), **NAT** at your router, and **routing** across the internet.

## How does DNS work?
@difficulty: medium
@tags: cn, dns
@frequency: high
@important: true

**DNS (Domain Name System)** translates **domain names into IP addresses**. It's the internet's phone book. It runs mainly on **UDP port 53** (TCP for large responses and zone transfers).

**Hierarchy:**

- **Root servers** (`.`): 13 named root server addresses, with hundreds of machines behind them via anycast.
- **TLD servers:** `.com`, `.org`, `.in`…
- **Authoritative servers:** hold the real records for a domain.

**Resolution of `www.example.com`:**

1. The client asks its **recursive resolver** (ISP, 8.8.8.8, 1.1.1.1).
2. The resolver asks a **root server**, which replies "ask the `.com` TLD servers".
3. It asks the **`.com` server**, which replies "ask example.com's authoritative servers".
4. It asks the **authoritative server**, which returns the IP.
5. The resolver **caches** the answer for its **TTL** and returns it to the client.

The client → resolver query is **recursive**; the resolver → other servers queries are **iterative**.

**Common record types:**

| Record | Meaning |
|---|---|
| **A** | Name → IPv4 address |
| **AAAA** | Name → IPv6 address |
| **CNAME** | Alias to another name |
| **MX** | Mail servers for the domain |
| **NS** | Authoritative name servers |
| **TXT** | Text (domain verification, SPF) |

## HTTP vs HTTPS? How does TLS work?
@difficulty: medium
@tags: cn, http, security
@frequency: high
@important: true

**HTTPS = HTTP over TLS.** It's encrypted, it verifies the server's identity, and it protects data integrity. Port **443** (HTTP uses 80).

| HTTP | HTTPS |
|---|---|
| Plain text: anyone on the path can read or change it | **Encrypted** |
| No identity check | Server proves its identity with a **certificate** |
| Port 80 | Port 443 |

**TLS 1.3 handshake (simplified):**

1. **Client Hello:** supported cipher suites + a key share (Diffie-Hellman).
2. **Server Hello:** chosen cipher + its key share + its **certificate** (signed by a trusted **Certificate Authority**).
3. The client **verifies the certificate** (the CA signature chain, the domain name, and that it hasn't expired).
4. Both sides compute the same **session key** from the Diffie-Hellman exchange.
5. All further data is encrypted with **symmetric encryption** (e.g. AES-GCM).

**Why both kinds of encryption:**

- **Asymmetric** (public/private keys) is slow, so it's only used to **agree on a key** and authenticate.
- **Symmetric** (one shared key) is fast, so it's used for the **actual data**.

TLS 1.3 needs only **1 round trip** (TLS 1.2 needed 2).

## What are the HTTP methods and status codes?
@difficulty: easy
@tags: cn, http
@frequency: high
@important: true

**Methods:**

| Method | Purpose | Idempotent? |
|---|---|---|
| **GET** | Read a resource | Yes |
| **POST** | Create / submit data | **No** |
| **PUT** | Replace a resource | Yes |
| **PATCH** | Partially update | Not necessarily |
| **DELETE** | Remove | Yes |
| HEAD | Like GET, headers only | Yes |
| OPTIONS | Which methods are allowed (CORS preflight) | Yes |

*Idempotent* = doing it many times has the same effect as doing it once.

**Status codes:**

- **1xx Informational:** 101 Switching Protocols (WebSocket upgrade).
- **2xx Success:** **200 OK**, **201 Created**, 204 No Content.
- **3xx Redirect:** **301 Moved Permanently**, **302 Found** (temporary), **304 Not Modified** (use the cache).
- **4xx Client error:** **400 Bad Request**, **401 Unauthorized** (not logged in), **403 Forbidden** (logged in but not allowed), **404 Not Found**, 405 Method Not Allowed, 409 Conflict, **429 Too Many Requests**.
- **5xx Server error:** **500 Internal Server Error**, **502 Bad Gateway**, **503 Service Unavailable**, **504 Gateway Timeout**.

## HTTP/1.1 vs HTTP/2 vs HTTP/3?
@difficulty: medium
@tags: cn, http
@frequency: medium

| | HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|---|
| Transport | TCP | TCP | **QUIC over UDP** |
| Format | Text | **Binary frames** | Binary frames |
| Requests per connection | One at a time (keep-alive, but **head-of-line blocking**) | **Multiplexing**: many streams at once on one connection | Multiplexing **without TCP head-of-line blocking** |
| Headers | Repeated in full every time | **Compressed (HPACK)** | Compressed (QPACK) |
| Extras | none | Stream priorities, server push (now mostly dropped) | **Faster setup** (TLS built in, 0–1 RTT), survives network changes (Wi-Fi → mobile) |

**Head-of-line blocking:** in HTTP/2, one lost TCP packet stalls **all** streams until it's resent. QUIC handles each stream separately, so a loss only stalls that stream.

## What are cookies, sessions and tokens? What is CORS?
@difficulty: medium
@tags: cn, http, web
@frequency: high
@important: true

**HTTP is stateless**: each request is independent. These keep track of who the user is:

- **Cookie:** a small piece of data the server asks the browser to store (`Set-Cookie`), which the browser sends back automatically with every request to that site. Important flags:
  - `HttpOnly`: JavaScript can't read it, which protects it from XSS.
  - `Secure`: sent only over HTTPS.
  - `SameSite`: limits sending it on cross-site requests, which protects against CSRF.
- **Session:** the server stores the user's data (in memory or a database) and gives the browser only a **session ID** in a cookie. The data stays on the server.
- **Token (e.g. JWT):** a **signed** token containing the user's identity. The server checks the signature instead of looking anything up, so it's **stateless** and scales easily. Sent in a cookie or an `Authorization: Bearer` header.

**CORS (Cross-Origin Resource Sharing):** browsers block JavaScript on site A from reading responses from site B by default (the **same-origin policy**). Site B's server can allow it with headers like `Access-Control-Allow-Origin`. For non-simple requests, the browser first sends an **OPTIONS preflight**.

## What are FTP, SMTP, POP3, IMAP and SSH?
@difficulty: easy
@tags: cn, protocols
@frequency: medium

- **FTP** (20/21): file transfer. Plain text, so **SFTP/FTPS** are the secure versions.
- **SMTP** (25, 587): **sends** email between mail servers and from your mail app to your server.
- **POP3** (110): **downloads** email to one device and usually **deletes it from the server**.
- **IMAP** (143): email **stays on the server** and syncs across all your devices. What Gmail and Outlook apps use.
- **SSH** (22): encrypted **remote login** and command execution. Replaced **Telnet** (23), which sends everything, passwords included, in plain text.

## What is a proxy vs a reverse proxy? What is a load balancer?
@difficulty: medium
@tags: cn, web, system-design
@frequency: medium

- **Forward proxy:** sits **in front of clients**. Clients' requests go through it to the internet. Used for content filtering, caching and hiding the client's IP (corporate proxies, VPN-like setups).
- **Reverse proxy:** sits **in front of servers**. Clients talk to it, and it forwards requests to the backend servers. Used for SSL termination, caching, compression and hiding the server layout (e.g. **Nginx**, Cloudflare).
- **Load balancer:** a reverse proxy that **spreads requests across many servers**, for scale and availability.
  - Algorithms: **round robin**, **least connections**, **IP hash** (sticky sessions), weighted.
  - **Layer 4** (TCP/UDP level) vs **Layer 7** (HTTP level: can route by URL or headers).
  - Uses **health checks** to stop sending traffic to dead servers.

# Data link layer and security

## What is a MAC address? MAC vs IP address?
@difficulty: easy
@tags: cn, mac
@frequency: high
@important: true

A **MAC address** is a **48-bit hardware address** burned into a network card, written in hex: `00:1A:2B:3C:4D:5E`. The first 24 bits identify the manufacturer (OUI).

| MAC address | IP address |
|---|---|
| **Physical**, assigned by the manufacturer | **Logical**, assigned by the network (DHCP or manual) |
| Layer 2 (data link) | Layer 3 (network) |
| 48 bits | 32 bits (IPv4) / 128 bits (IPv6) |
| Used **within one local network** | Used to route **across networks** |
| Usually stays the same | Changes when you change networks |

**Analogy:** the MAC address is like your **name**, which stays the same; the IP address is like your **postal address**, which changes when you move. A packet's **IP addresses stay the same end to end**, while its **MAC addresses change at every hop**.

## What is a collision domain vs a broadcast domain? What is CSMA/CD?
@difficulty: medium
@tags: cn, data-link
@frequency: medium

- **Collision domain:** a part of the network where two devices sending at the same time **collide**.
  - A **hub** puts all its ports in **one** collision domain.
  - A **switch** gives **each port its own**.
- **Broadcast domain:** the set of devices that receive each other's **broadcasts**. A switch forwards broadcasts to all ports (one broadcast domain); a **router does not forward broadcasts**, so each router interface is its own broadcast domain. **VLANs** split a switch into several broadcast domains.

**CSMA/CD** (Carrier Sense Multiple Access with Collision Detection, used by old shared Ethernet):

1. Listen first; only send if the line is idle.
2. If a collision is detected while sending, stop and send a jam signal.
3. Wait a **random back-off** time, then retry.

Modern **full-duplex switched Ethernet has no collisions**, so CSMA/CD isn't needed. **Wi-Fi uses CSMA/CA** (collision *avoidance*), because wireless devices can't detect collisions while sending.

## What is a firewall? What is a VPN?
@difficulty: easy
@tags: cn, security
@frequency: medium

**Firewall:** filters network traffic based on rules, allowing or blocking by IP, port, protocol or content.

- **Packet filtering:** checks each packet's headers on their own.
- **Stateful:** tracks connections, so replies to your own outgoing requests are allowed automatically.
- **Application-level / next-generation (NGFW):** inspects the actual content (e.g. HTTP).

**VPN (Virtual Private Network):** creates an **encrypted tunnel** between your device and a VPN server, over the public internet.

- Your traffic looks like it comes from the VPN server's IP.
- Protects you on public Wi-Fi.
- Lets remote employees access the **company's private network** securely.
- Protocols: **IPsec**, **OpenVPN**, **WireGuard**.

## What are common network attacks?
@difficulty: medium
@tags: cn, security
@frequency: medium

- **DoS / DDoS:** flood a server with traffic until it can't serve real users. DDoS uses many machines (a botnet). Defences: rate limiting, CDNs, scrubbing services.
- **Man-in-the-middle (MITM):** an attacker secretly relays and reads or changes traffic. Defence: **HTTPS/TLS** with certificate checks.
- **SYN flood:** half-open TCP connections fill the server's queue. Defence: **SYN cookies**.
- **ARP spoofing:** fake ARP replies redirect LAN traffic to the attacker.
- **DNS spoofing / cache poisoning:** fake DNS answers send users to malicious sites. Defence: **DNSSEC**.
- **IP spoofing:** forging the source IP address.
- **Phishing:** tricking users into giving up credentials. A social attack rather than a protocol one.

## How does the data link layer detect errors? What are CRC, parity and checksum?
@difficulty: medium
@tags: cn, data-link, error-detection
@frequency: medium

Bits can get flipped by noise, so the sender adds **extra check bits** and the receiver recalculates them.

- **Parity bit:** one extra bit makes the number of 1s even (or odd). Catches **any single-bit error**, but misses an even number of flipped bits.
- **Checksum:** add up the data in fixed-size chunks and send the sum. Used by **IP, TCP and UDP**. Simple, but weaker.
- **CRC (Cyclic Redundancy Check):** treat the data as a polynomial and divide it by a fixed generator polynomial; the **remainder** is sent with the frame. Catches **burst errors** very well. Used by **Ethernet** and Wi-Fi frames.

**Detection vs correction:** these methods only **detect** errors, and the frame is then dropped (TCP resends it). **Hamming codes** and other error-correcting codes (ECC) can also **fix** errors. They're used in ECC RAM and in noisy links like satellite, where resending is costly.

## What are the media access protocols: ALOHA, CSMA, token passing?
@difficulty: medium
@tags: cn, data-link, mac
@frequency: low

When several nodes share one link, they need rules for **who sends when**:

- **Pure ALOHA:** send whenever you like; if there's a collision, wait a random time and resend. Maximum efficiency is about **18%**.
- **Slotted ALOHA:** sending may only start at the beginning of a time slot. This doubles the efficiency to about **37%**.
- **CSMA:** **listen before sending**.
  - **CSMA/CD** detects collisions while sending (classic Ethernet).
  - **CSMA/CA** avoids collisions with random back-off and ACKs (Wi-Fi).
- **Token passing:** a special **token** frame goes around the nodes; **only the node holding the token may send**. There are no collisions, and each node gets a guaranteed turn (Token Ring, FDDI).

## What are the types of VPN? What are their advantages?
@difficulty: medium
@tags: cn, security, vpn
@frequency: medium

**Types:**

- **Remote-access (access) VPN:** an **individual user** connects to the company network from home or while travelling, through a VPN client.
- **Site-to-site VPN:** connects **whole office networks** to each other over the internet, router to router.
  - **Intranet VPN:** links branches of the **same company**.
  - **Extranet VPN:** links the company with **partners, suppliers or customers**, with limited access.

**Advantages:**

- **Encryption:** safe to use on public Wi-Fi.
- **Cheaper** than leased private lines between offices.
- **Secure remote access** to internal systems.
- **Hides your IP address** from the websites you visit.

**Limitations:**

- Adds some **latency**.
- The VPN provider can see your traffic.
- A VPN doesn't protect you from malware or phishing.
