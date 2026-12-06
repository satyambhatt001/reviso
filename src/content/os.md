<!--
Operating systems: the questions asked most in placement and SDE interviews.
-->

# Basics

## What is an operating system? What are its main functions?
@difficulty: easy
@tags: os, basics
@frequency: high
@important: true

An **operating system** is system software that sits between the hardware and user programs. It **manages hardware resources** and gives programs a convenient, safe way to use them.

Main functions:

- **Process management:** create, schedule and end processes.
- **Memory management:** give memory to processes and protect them from each other.
- **File system management:** organise files and directories on disk.
- **Device (I/O) management:** talk to hardware through drivers.
- **Security and protection:** users, permissions, isolation.
- **User interface:** a shell (CLI) or GUI.

Examples: Windows, Linux, macOS, Android, iOS.

## What is a kernel? Monolithic vs microkernel?
@difficulty: medium
@tags: os, kernel
@frequency: high
@important: true

The **kernel** is the core of the OS. It runs in **kernel mode** (full hardware access) and handles process scheduling, memory, interrupts, system calls and device drivers.

| Monolithic kernel | Microkernel |
|---|---|
| All services (file system, drivers, networking) run **inside the kernel** | Only the bare minimum (IPC, scheduling, basic memory) runs in the kernel; the rest run as **user-space servers** |
| **Faster**: services call each other directly | **Slower**: services talk via message passing |
| A bug in a driver can **crash the whole system** | More **reliable and secure**: a crashed service can be restarted |
| e.g. **Linux**, older Unix | e.g. **Minix, QNX**, seL4 |

**Hybrid kernels** (Windows NT, macOS XNU) mix both.

## What is the difference between user mode and kernel mode? What is a system call?
@difficulty: medium
@tags: os, kernel, system-calls
@frequency: high
@important: true

The CPU has (at least) two privilege levels:

- **User mode:** normal programs run here. They can't touch hardware or other processes' memory directly.
- **Kernel mode:** the OS runs here with full access.

A **system call** is how a user program asks the kernel to do something privileged, like `open()`, `read()`, `write()`, `fork()` or `exec()`.

How it works:

1. The program calls a library wrapper (e.g. `read()` in libc).
2. That executes a special instruction (`syscall` / `int 0x80`) which **traps** into kernel mode.
3. The kernel runs the handler, then switches back to user mode with the result.

**Why the split:** a buggy or malicious program can't crash the machine or read another program's memory.

## What are the types of operating systems?
@difficulty: easy
@tags: os, basics
@frequency: medium

- **Batch OS:** jobs are grouped and run one after another with no user interaction (early mainframes).
- **Multiprogramming OS:** several programs in memory; when one waits for I/O, the CPU runs another, which **keeps the CPU busy**.
- **Multitasking / time-sharing OS:** the CPU switches between tasks so fast that each user feels they have the whole machine (Windows, Linux).
- **Multiprocessing OS:** uses **multiple CPUs/cores** at the same time.
- **Real-time OS (RTOS):** guarantees a response **within a deadline**. *Hard* real-time (airbag, pacemaker) vs *soft* real-time (video streaming).
- **Distributed OS:** many networked machines appear as one system.
- **Embedded OS:** for devices with limited resources (routers, washing machines).

## What happens when you turn on a computer (the boot process)?
@difficulty: medium
@tags: os, boot
@frequency: medium

1. **Power on:** the CPU starts executing firmware (**BIOS** or **UEFI**) stored in ROM/flash.
2. **POST** (Power-On Self-Test) checks the CPU, RAM and devices.
3. The firmware finds a bootable device and loads the **bootloader** (e.g. GRUB, Windows Boot Manager). BIOS reads it from the MBR; UEFI loads it from the EFI system partition.
4. The bootloader loads the **kernel** into memory and starts it.
5. The kernel initialises memory, drivers and devices, mounts the root file system, and starts the first user process (**`init` / `systemd`** on Linux).
6. `init` starts services and finally the login screen or shell.

## Why is the operating system important? Name some examples.
@difficulty: easy
@tags: os, basics
@frequency: medium

Without an OS, every program would have to drive the hardware itself: talk to the disk controller, manage memory, share the CPU. The OS does that once, for everyone:

- It gives programs a **simple, common interface** (system calls) instead of raw hardware.
- It **shares the CPU, memory and devices** fairly between many programs.
- It **protects** programs and users from each other.
- It gives users a way to work with the computer (a shell or GUI).

**Examples:**

- Desktop: Windows, macOS, Linux distributions (Ubuntu, Fedora, Debian, CentOS)
- Mobile: Android, iOS
- Others: Chrome OS, FreeBSD, Solaris

## What is the difference between the kernel and the operating system?
@difficulty: easy
@tags: os, kernel
@frequency: medium

| Kernel | Operating system |
|---|---|
| The **core part** of the OS | The **whole package**: kernel + system utilities + libraries + shell/GUI |
| Talks **directly to the hardware** | Gives the **user** a way to use the computer |
| Handles processes, memory, devices, system calls | Also includes file managers, settings, command-line tools, etc. |
| Loaded first at boot, stays in memory the whole time | Parts of it (apps, utilities) start and stop as needed |
| Types: monolithic, micro, hybrid | Types: batch, time-sharing, real-time, distributed |

Example: **Linux** is technically just a kernel; **Ubuntu** is an operating system built around it.

## What are the types of kernels?
@difficulty: medium
@tags: os, kernel
@frequency: medium

1. **Monolithic:** everything (drivers, file systems, networking) runs in kernel space. Fast; a driver bug can crash the system. Linux.
2. **Microkernel:** only the essentials run in the kernel; other services are user-space processes talking via messages. Reliable; slower. QNX, Minix.
3. **Hybrid:** a mostly monolithic design with some microkernel ideas. Windows NT, macOS (XNU).
4. **Nanokernel:** an extremely small kernel that offers almost only hardware abstraction (e.g. interrupt handling and timers).
5. **Exokernel:** gives applications almost **direct, safe access to hardware** and lets them manage resources themselves. Mostly a research idea.

**Correction to a common answer:** macOS is often listed as a microkernel. XNU is really a **hybrid** (a Mach microkernel combined with BSD code running in kernel space).

## What is the difference between an interrupt, a trap and an exception?
@difficulty: medium
@tags: os, interrupts
@frequency: high
@important: true

All three **transfer control to the OS**, but they come from different places:

| | Interrupt | Trap | Exception |
|---|---|---|---|
| **Caused by** | **Hardware**, outside the running program (timer, keyboard, disk done, network packet) | The **program on purpose** | An **error** in the program |
| **Timing** | **Asynchronous**: can arrive at any moment | Synchronous | Synchronous |
| **Example** | Timer tick that lets the scheduler preempt a process | `syscall` instruction to make a system call | Divide by zero, invalid memory access (segfault), page fault |
| **After handling** | The program continues where it was | Returns to the next instruction | The faulting instruction is retried (page fault) or the process is killed (segfault) |

Some books use "trap" as the general name for traps and exceptions together (any synchronous, software-caused switch to the kernel).

## What is the difference between a system call and a library call?
@difficulty: medium
@tags: os, system-calls
@frequency: medium

- A **library call** is a normal function in a user-space library (e.g. `printf`, `strlen`, `malloc` in libc). It runs in **user mode** and is cheap.
- A **system call** is a request to the **kernel** (e.g. `write`, `read`, `fork`, `open`). It **switches to kernel mode**, so it's much more expensive.

Many library functions **use system calls inside**:

- `printf` formats the text in user space, then calls the `write` system call to output it.
- `malloc` manages memory in user space and only calls `brk`/`mmap` when it needs more memory from the kernel.
- `strlen` never needs the kernel at all.

Libraries also **buffer**: `printf` may collect many calls into one `write`, which saves expensive switches to kernel mode.

## What are multiprogramming, multitasking, multiprocessing and time-sharing?
@difficulty: easy
@tags: os, basics
@frequency: high
@important: true

- **Multiprogramming:** several programs are kept **in memory at once**. When one waits for I/O, the CPU switches to another. **Goal: never leave the CPU idle.**
- **Multitasking / time-sharing:** the CPU **switches between tasks every few milliseconds** (a time slice), so many programs and users **feel like they run at the same time**. **Goal: fast response** for interactive users.
- **Multiprocessing:** the system has **two or more CPUs/cores** that run tasks **truly in parallel**.

| Multitasking | Multiprocessing |
|---|---|
| Can work with **one CPU** | Needs **multiple CPUs** |
| Tasks take turns (**concurrency**) | Tasks run at the same instant (**parallelism**) |
| Cheaper | More expensive hardware, higher throughput |

Modern systems do all of these at once: many cores, each time-sharing many processes.

## What are the advantages of a multiprocessor system? What are SMP, AMP and NUMA?
@difficulty: medium
@tags: os, multiprocessor
@frequency: medium

**Advantages of multiple processors:**

- **More throughput:** more work finished per second.
- **Cheaper than separate machines:** processors share memory, disks and power supply.
- **Reliability:** if one CPU fails, others can keep going (graceful degradation).

**Types:**

- **SMP (Symmetric Multiprocessing):** all CPUs are **equal**, share one memory and one OS, and any CPU can run any task. Most desktops and laptops.
- **AMP (Asymmetric Multiprocessing):** one **master** CPU assigns work; others do only specific tasks.
- **NUMA (Non-Uniform Memory Access):** each CPU has **its own nearby memory**. Using local memory is fast; using another CPU's memory is slower. This **scales better** to many CPUs than SMP's single shared memory, so large servers use it, and the OS tries to keep a process's memory **on the same node** as the CPU running it.

**Clustering** is the related idea across separate machines. In **asymmetric clustering**, one machine stays on **hot standby**, ready to take over if the active one fails. In **symmetric clustering**, all machines run work and watch each other.

## What is a real-time OS? Hard vs firm vs soft real-time?
@difficulty: medium
@tags: os, rtos
@frequency: medium

A **real-time OS (RTOS)** guarantees that tasks finish **within a fixed deadline**. Being **predictable** matters more than being fast on average.

| Type | Missing a deadline means | Example |
|---|---|---|
| **Hard** | **System failure**, possibly dangerous | Airbag, ABS brakes, pacemaker, flight control |
| **Firm** | The late result is **useless** but nothing breaks (an occasional miss is tolerated) | Video frame that arrives too late is dropped |
| **Soft** | The result is **less useful** but still used | Live streaming, online games |

**RTOS features:** priority-based **preemptive** scheduling, short and bounded interrupt handling, **priority inheritance**, small memory footprint. Examples: **FreeRTOS, VxWorks, QNX**.

## What is the difference between main memory and secondary memory?
@difficulty: easy
@tags: os, memory
@frequency: medium

| Main (primary) memory | Secondary memory |
|---|---|
| **RAM** (and cache, ROM) | **SSD, HDD**, USB drives, optical discs |
| The **CPU reads it directly** | Data must be **loaded into RAM first** |
| **Volatile**: lost when power goes off (RAM) | **Non-volatile**: data stays |
| **Fast** (nanoseconds) | **Slow** (microseconds for SSD, milliseconds for HDD) |
| **Expensive** per GB, so smaller | **Cheap** per GB, so much larger |
| Holds running programs and their data | Holds files and programs permanently |

The **memory hierarchy**, fastest and smallest first: registers → cache (L1/L2/L3) → RAM → SSD → HDD.

## What is spooling? What is buffering?
@difficulty: easy
@tags: os, io
@frequency: medium

- **Buffering:** a temporary memory area that holds data **while it moves between two devices or processes with different speeds**, e.g. data from the network collected in a buffer before the app reads it.
- **Spooling** (Simultaneous Peripheral Operations On-Line): jobs for a **slow device** are written to a **queue on disk**, and the device works through them one by one, so programs don't wait.

**Classic example: the print spooler.** Several programs "print" instantly: their documents are saved to the spool queue and they carry on working, while the printer prints them in order.

| Buffering | Spooling |
|---|---|
| Usually a small area in **memory** | Uses the **disk** as a large queue |
| Smooths out one transfer | Lets **many jobs** share one slow device |

# Processes and threads

## What is a process? What is a PCB?
@difficulty: easy
@tags: os, process
@frequency: high
@important: true

A **process** is a **program in execution**. A program is a passive file on disk; a process is that program loaded into memory and running.

A process has:

- **Text:** the code.
- **Data:** global and static variables.
- **Heap:** dynamically allocated memory (`malloc`, `new`).
- **Stack:** function calls, local variables, return addresses.
- Its **CPU state:** program counter and registers.

The **PCB (Process Control Block)** is the kernel's record of a process. It stores:

- process ID (PID) and state
- program counter and saved registers
- CPU scheduling info (priority, queue pointers)
- memory management info (page tables)
- open files list and I/O status
- accounting info (CPU time used)

## What are the states of a process?
@difficulty: easy
@tags: os, process
@frequency: high
@important: true

1. **New:** being created.
2. **Ready:** loaded in memory, waiting for the CPU.
3. **Running:** instructions are executing on the CPU.
4. **Waiting / Blocked:** waiting for an event (I/O completion, a signal).
5. **Terminated:** finished execution.

Transitions:

- Ready → Running: the **scheduler dispatches** it.
- Running → Ready: **preempted** (time slice over, or a higher-priority process arrived).
- Running → Waiting: it requested **I/O** or is waiting for an event.
- Waiting → Ready: the I/O or event **completed**.
- Running → Terminated: it **exited**.

Some systems add **suspended ready / suspended blocked** for processes swapped out to disk.

## Process vs thread?
@difficulty: easy
@tags: os, process, threads
@frequency: high
@important: true

A **thread** is the smallest unit of execution **inside a process**. A process can have many threads.

| Process | Thread |
|---|---|
| Has its **own address space** (code, data, heap) | **Shares** the process's code, data, heap and open files |
| Has its own stack | Has its **own stack, registers and program counter** |
| **Heavy** to create and switch | **Light** to create and switch |
| Communicate via **IPC** (pipes, sockets, shared memory) | Communicate via **shared memory** directly |
| A crash usually affects **only that process** | A crash in one thread can bring down **the whole process** |
| Isolated, so more secure | Needs synchronization (locks) to avoid race conditions |

Example: a browser runs each tab as a separate **process** (isolation), while inside a tab, separate **threads** handle rendering, networking and JavaScript.

## What is a context switch? Why is it expensive?
@difficulty: medium
@tags: os, process, scheduling
@frequency: high
@important: true

A **context switch** is when the CPU stops running one process (or thread) and starts running another.

Steps:

1. Save the current process's state (program counter, registers) into its **PCB**.
2. Pick the next process (the scheduler).
3. Load that process's saved state from its PCB.
4. For a process switch, also switch the **memory map** (page tables).

**Why it's overhead:** no useful work happens during the switch, and afterwards the **CPU caches and TLB** hold the old process's data, so the new process runs slowly at first (cache misses).

**Thread switches are cheaper** than process switches, because threads of the same process share the address space, so the page tables and TLB don't change.

## What is the difference between user-level and kernel-level threads?
@difficulty: medium
@tags: os, threads
@frequency: medium

| User-level threads | Kernel-level threads |
|---|---|
| Managed by a **library in user space**; the kernel doesn't know they exist | Managed by the **kernel** |
| **Very fast** to create and switch (no system call) | Slower (system calls) |
| If one thread makes a **blocking system call, the whole process blocks** | One thread blocking doesn't block the others |
| Can't run on multiple cores at the same time | Can run **truly in parallel** on multiple cores |

**Mapping models:**

- **Many-to-one:** many user threads on one kernel thread.
- **One-to-one:** each user thread gets a kernel thread. Used by Linux and Windows.
- **Many-to-many:** many user threads multiplexed onto several kernel threads, like Go's goroutines.

## What does fork() do? What is exec()?
@difficulty: medium
@tags: os, process, unix
@frequency: high
@important: true

**`fork()`** creates a **new child process** that is a **copy of the parent**.

- It returns **twice**: `0` in the child, and the **child's PID** in the parent (`-1` on failure).
- Modern systems use **copy-on-write**: parent and child share the same memory pages until one of them writes, and only then is that page copied.

```c
pid_t pid = fork();
if (pid == 0)      printf("child\n");
else if (pid > 0)  printf("parent of %d\n", pid);
```

**`exec()`** (`execvp`, `execl`…) **replaces** the current process's program with a new one. The PID stays the same but the code, data and stack are replaced.

A shell runs a command with **fork + exec**: it forks a child, the child `exec`s the command, and the parent `wait()`s.

**Classic question:** how many processes does `fork(); fork(); fork();` create? **2³ = 8** processes in total (7 new children).

## What are zombie and orphan processes?
@difficulty: medium
@tags: os, process, unix
@frequency: high
@important: true

- **Zombie process:** a child that has **finished**, but whose parent **hasn't called `wait()`** to read its exit status yet. It uses no memory or CPU, but its **entry stays in the process table**. Too many zombies can use up the available PIDs. Fix: the parent calls `wait()` / `waitpid()`, or handles `SIGCHLD`.
- **Orphan process:** a child whose **parent finished first**. It keeps running and is **adopted by `init`/`systemd` (PID 1)**, which waits for it, so orphans don't become permanent zombies.

## What is IPC? What are the ways processes communicate?
@difficulty: medium
@tags: os, ipc
@frequency: high
@important: true

**Inter-Process Communication (IPC)** lets separate processes exchange data, since they can't read each other's memory.

| Method | How it works | Notes |
|---|---|---|
| **Pipes** | One-way byte stream (`ls \| grep x`) | Anonymous pipes: related processes only. **Named pipes (FIFO)**: any processes |
| **Message queues** | Kernel-managed queue of messages | Structured messages; asynchronous |
| **Shared memory** | Both processes map the **same memory region** | **Fastest** (no copying through the kernel), but needs synchronization |
| **Semaphores** | Counters for synchronization | Usually used with shared memory |
| **Sockets** | Communication over a network or locally | Works **across machines** |
| **Signals** | Small notifications (`SIGKILL`, `SIGTERM`) | Carry almost no data |

## What is cascading termination?
@difficulty: easy
@tags: os, process
@frequency: low

**Cascading termination:** when a **parent process ends, the OS also ends all of its children** (and their children, and so on).

Some systems do this because a child shouldn't run without its parent. On **Unix/Linux it is not the default**: there, the children become **orphans** and are adopted by `init` (PID 1). A whole group can still be killed together by sending a signal to the **process group**, or when the terminal session closes (`SIGHUP`).

## What is a reentrant function?
@difficulty: medium
@tags: os, concurrency
@frequency: low

A **reentrant** function can be **interrupted in the middle and safely called again** (by another thread, or by an interrupt or signal handler) **before the first call finishes**, and both calls still work correctly.

Rules for reentrant code:

- **No changes to its own code.**
- **No static or global variables** that it modifies. It keeps its state in **local variables** (on each caller's stack) or in data the caller passes in.
- It only calls other reentrant functions.

Example: `strtok` is **not** reentrant (it remembers its position in a static variable); `strtok_r` is reentrant (the caller passes the position in).

**Reentrant vs thread-safe:** a thread-safe function may use locks to protect shared data; a reentrant one needs no shared state at all. That's why only reentrant functions are safe inside **signal handlers**: a lock already held by the interrupted code would deadlock.

## What are sockets? What types are there?
@difficulty: medium
@tags: os, ipc, networking
@frequency: medium

A **socket** is an **endpoint for communication** between two processes, on the same machine or across a network. A network socket is identified by **IP address + port**.

**Types:**

- **Stream sockets (`SOCK_STREAM`):** reliable, ordered byte stream. Uses **TCP**.
- **Datagram sockets (`SOCK_DGRAM`):** separate messages, no delivery guarantee. Uses **UDP**.
- **Sequenced packet sockets (`SOCK_SEQPACKET`):** reliable and ordered, but keeps message boundaries.
- **Raw sockets (`SOCK_RAW`):** direct access to lower-level protocols (used by `ping` and network tools).

**Unix domain sockets** connect processes on the **same machine** through the file system. They're faster than TCP on localhost.

Typical server flow: `socket()` → `bind()` → `listen()` → `accept()` → `read()`/`write()` → `close()`. A client calls `socket()` → `connect()`.

## What happens inside the OS when a process crashes?
@difficulty: medium
@tags: os, process
@frequency: low

1. The CPU raises an **exception** (e.g. invalid memory access, divide by zero, illegal instruction).
2. The kernel's handler decides the process can't continue and sends it a **signal**: `SIGSEGV`, `SIGFPE` or `SIGILL`.
3. If the process doesn't handle the signal, the default action is to **terminate** it, optionally writing a **core dump** (a snapshot of its memory, for debugging with `gdb`).
4. The OS **frees its resources**: memory pages, open files and sockets, locks, timers.
5. It becomes a **zombie** until the parent calls `wait()` and reads the exit status (which shows it was killed by a signal).

**Other processes are not affected**, because each has its own address space. That's the point of process isolation.

# CPU scheduling

## What is CPU scheduling? What are the scheduling criteria?
@difficulty: easy
@tags: os, scheduling
@frequency: high
@important: true

**CPU scheduling** decides **which ready process gets the CPU next**.

**Criteria:**

- **CPU utilisation:** keep the CPU busy (maximise).
- **Throughput:** processes finished per unit time (maximise).
- **Turnaround time:** completion time − arrival time (minimise).
- **Waiting time:** turnaround time − burst time, i.e. time spent in the ready queue (minimise).
- **Response time:** time from arrival to **first** run (minimise; matters for interactive systems).

**Preemptive vs non-preemptive:**

- **Non-preemptive:** once a process gets the CPU, it keeps it until it finishes or blocks.
- **Preemptive:** the OS can take the CPU away (e.g. when a time slice ends or a higher-priority process arrives).

## Explain the CPU scheduling algorithms: FCFS, SJF, SRTF, Priority, Round Robin.
@difficulty: medium
@tags: os, scheduling
@frequency: high
@important: true

| Algorithm | Rule | Preemptive? | Pros | Cons |
|---|---|---|---|---|
| **FCFS** | First come, first served (a queue) | No | Simple, fair in order | **Convoy effect**: short jobs wait behind a long one |
| **SJF** | Shortest burst first | No | **Minimum average waiting time** (optimal) | Needs burst times in advance; **starvation** of long jobs |
| **SRTF** | Shortest *remaining* time first | Yes (preemptive SJF) | Even lower waiting time | Starvation; many context switches |
| **Priority** | Highest priority first | Either | Important jobs first | **Starvation** of low priority; fixed by **aging** |
| **Round Robin** | Each process gets a **time quantum**, then goes to the back of the queue | Yes | Fair, **good response time**, no starvation | Quantum too small = too many switches; too big = acts like FCFS |
| **Multilevel queue** | Separate queues (e.g. system, interactive, batch) with their own algorithms | Yes | Different policies per job type | Rigid; lower queues may starve |
| **Multilevel feedback queue** | Processes **move between queues** based on behaviour | Yes | Adapts automatically; favours short/interactive jobs | Complex to tune |

## Work out FCFS and Round Robin for a small example.
@difficulty: medium
@tags: os, scheduling
@frequency: medium

Processes arriving at time 0: **P1 = 5, P2 = 3, P3 = 1** (burst times).

**FCFS (order P1, P2, P3):**

- P1 runs 0–5, P2 5–8, P3 8–9.
- Waiting times: P1 = 0, P2 = 5, P3 = 8, so the **average is 13/3 ≈ 4.33**.

**SJF (order P3, P2, P1):**

- P3 0–1, P2 1–4, P1 4–9.
- Waiting: 4 + 1 + 0, so the **average is 5/3 ≈ 1.67**. This shows why SJF is optimal for average waiting time.

**Round Robin, quantum 2:**

- Timeline: P1 0–2, P2 2–4, P3 4–5 (done), P1 5–7, P2 7–8 (done), P1 8–9 (done).
- Completion: P1 = 9, P2 = 8, P3 = 5. Waiting = completion − burst: P1 = 4, P2 = 5, P3 = 4, so the **average is 13/3 ≈ 4.33**.
- Average waiting isn't better than FCFS here, but **response time** is: every process starts within 4 units.

## What is starvation? How does aging fix it?
@difficulty: easy
@tags: os, scheduling
@frequency: high

**Starvation:** a process **waits indefinitely** because others keep getting picked ahead of it. For example, in priority scheduling, a low-priority process may never run if high-priority ones keep arriving. SJF can starve long jobs the same way.

**Aging:** **gradually increase the priority** of a process the longer it waits. Eventually it becomes high enough to run.

Starvation is not the same as deadlock: in starvation the system keeps making progress, just not for that one process.

## What is multilevel feedback queue (MLFQ) scheduling?
@difficulty: medium
@tags: os, scheduling
@frequency: medium

MLFQ uses **several queues with different priorities**, and **moves processes between them based on how they behave**. It doesn't need to know burst times in advance.

Typical rules:

1. A new process starts in the **highest-priority queue** (short time quantum).
2. If it **uses its whole quantum**, it's probably CPU-heavy, so it moves **down** a queue (lower priority, longer quantum).
3. If it **gives up the CPU early** (waits for I/O), it stays high. Interactive programs therefore stay responsive.
4. **Periodically boost** every process back to the top queue (aging), so CPU-heavy jobs don't starve.

**Result:** short and interactive jobs get quick response, and long jobs still finish. Variants of MLFQ are used by Windows, macOS and older Linux schedulers. Modern Linux uses **CFS/EEVDF**, which shares CPU time fairly based on how much each task has had.

## What is latency? How is it different from throughput?
@difficulty: easy
@tags: os, performance
@frequency: low

- **Latency:** how long **one request takes**: from an event (a keypress, an interrupt, a system call) to the response.
- **Throughput:** how **many requests are finished per second**.

They can pull in different directions. For example, batching work increases throughput but makes each item wait longer. Longer time slices mean fewer context switches (better throughput), but slower response for interactive apps (worse latency).

**Interactive and real-time systems care most about latency**; batch systems care most about throughput.

## What is priority inversion? How is it solved?
@difficulty: hard
@tags: os, scheduling, synchronization
@frequency: medium
@important: true

**Priority inversion:** a **high-priority** task is stuck waiting for a **low-priority** one, and a **medium-priority** task makes it worse.

1. Low-priority **L** locks a resource.
2. High-priority **H** needs that resource, so it blocks and waits for L.
3. Medium-priority **M** becomes ready. It doesn't need the resource, but it has higher priority than L, so **it preempts L**.
4. L can't run to release the lock, so **H is effectively waiting for M**, a lower-priority task.

**Famous real case:** the **Mars Pathfinder** rover (1997) kept resetting because of this. It was fixed remotely by turning on priority inheritance.

**Solutions:**

- **Priority inheritance:** while L holds a resource that H needs, **L temporarily runs at H's priority**, so M can't preempt it. L finishes quickly, releases the lock and drops back.
- **Priority ceiling:** each resource gets a ceiling priority (the highest priority of any task that uses it). Whoever locks it runs at that priority right away.

# Synchronization

## What is a race condition? What is a critical section?
@difficulty: medium
@tags: os, synchronization
@frequency: high
@important: true

A **race condition** happens when **two or more threads access shared data at the same time** and the result **depends on the timing** of their execution.

Example: two threads each run `count++` 1000 times on a shared counter. `count++` is really *read → add → write*. If both read 5 at the same time, both write 6, and one increment is lost. The final value can be less than 2000.

A **critical section** is the part of the code that accesses shared resources. A correct solution must guarantee:

1. **Mutual exclusion:** only one thread is in the critical section at a time.
2. **Progress:** if nobody is inside, a waiting thread must be able to enter (no needless blocking).
3. **Bounded waiting:** a thread can't be made to wait forever (no starvation).

## Mutex vs semaphore?
@difficulty: medium
@tags: os, synchronization
@frequency: high
@important: true

| Mutex | Semaphore |
|---|---|
| A **lock**: `lock()` / `unlock()` | An **integer counter**: `wait()` (P) / `signal()` (V) |
| Allows **one** thread at a time | **Counting semaphore**: up to N threads; **binary semaphore**: 0 or 1 |
| Has **ownership**: only the thread that locked it can unlock it | **No ownership**: any thread can signal |
| Used for **mutual exclusion** | Used for mutual exclusion *and* **signalling / limiting access** (e.g. a pool of 5 connections) |

**Semaphore operations:**

- `wait(S)`: decrement S; if S < 0, block.
- `signal(S)`: increment S; if a thread is waiting, wake one.

**Binary semaphore vs mutex:** they look similar, but a mutex has ownership (and often priority inheritance), while a binary semaphore can be signalled by a different thread, which makes it useful for signalling between threads.

## Explain the producer-consumer (bounded buffer) problem.
@difficulty: hard
@tags: os, synchronization, classic-problems
@frequency: high
@important: true

A **producer** adds items to a buffer of size N; a **consumer** removes them. The producer must wait when the buffer is **full**, and the consumer must wait when it's **empty**.

Solution with three semaphores:

- `mutex = 1`: protects the buffer.
- `empty = N`: counts free slots.
- `full = 0`: counts filled slots.

```c
// Producer
wait(empty);      // wait for a free slot
wait(mutex);
  add item to buffer;
signal(mutex);
signal(full);     // one more filled slot

// Consumer
wait(full);       // wait for an item
wait(mutex);
  remove item from buffer;
signal(mutex);
signal(empty);    // one more free slot
```

**Order matters:** if the producer did `wait(mutex)` before `wait(empty)` on a full buffer, it would sleep while holding the mutex, and the consumer could never get in: a **deadlock**.

## Explain the readers-writers and dining philosophers problems.
@difficulty: hard
@tags: os, synchronization, classic-problems
@frequency: medium

**Readers-writers:**

- Many **readers** can read shared data at the same time, but a **writer** needs exclusive access.
- The simple solution (first readers-writers) lets readers keep coming in while any reader is inside, so **writers can starve**. Variants give writers priority or use fair ordering.
- Real-world example: `pthread_rwlock`, database read/write locks.

**Dining philosophers:**

- 5 philosophers sit around a table with 5 chopsticks, one between each pair. Each needs **both neighbouring chopsticks** to eat.
- If all pick up their left chopstick at the same time, nobody can get a right one: **deadlock**.
- Fixes:
  - Allow at most **4** philosophers to sit at once.
  - Pick up **both chopsticks only if both are free** (atomically).
  - **Asymmetry:** odd philosophers pick left first, even ones pick right first. This breaks the circular wait.

## What is busy waiting? What is a spinlock?
@difficulty: medium
@tags: os, synchronization
@frequency: medium

**Busy waiting:** a thread repeatedly checks a condition in a loop (`while (locked) {}`) instead of sleeping, which **wastes CPU cycles**.

A **spinlock** is a lock that uses busy waiting.

- **Good when** the lock is held for a **very short time** on a **multi-core** system: spinning for a few cycles is cheaper than two context switches to sleep and wake up.
- **Bad on a single core**, or when the lock is held for long: the spinning thread wastes its whole time slice while the lock holder can't run.

Spinlocks are used inside OS kernels for short critical sections.

## What is process synchronization? Independent vs cooperating processes?
@difficulty: easy
@tags: os, synchronization
@frequency: high

- **Independent processes** don't share any data, so they can't affect each other.
- **Cooperating processes** share data or resources (shared memory, files, a buffer), so one can affect another.

**Process synchronization** coordinates cooperating processes so that shared data **stays consistent**. Its goals:

- **Mutual exclusion:** only one process in a critical section at a time.
- **Ordering:** e.g. the consumer waits until the producer has produced something.
- **No deadlock and no starvation.**

**Tools:**

- Locks / mutexes
- Semaphores
- Monitors and condition variables
- Atomic hardware instructions (test-and-set, compare-and-swap)

## What is a monitor? What are condition variables?
@difficulty: medium
@tags: os, synchronization
@frequency: medium

A **monitor** is a **higher-level synchronization construct**: shared data plus the functions that use it, packaged together, with a built-in rule that **only one thread can be running inside the monitor at a time**. The language or compiler adds the locking, so programmers can't forget a `signal()` the way they can with raw semaphores.

**Condition variables** let a thread inside a monitor **wait for a condition**:

- `wait(c)`: release the monitor lock and sleep until signalled.
- `signal(c)`: wake one waiting thread. `broadcast` wakes all of them.

Example: in a bounded buffer, the consumer does `while (empty) wait(notEmpty)`, and the producer calls `signal(notEmpty)` after adding an item.

**In real languages:**

- **Java:** `synchronized` methods with `wait()` / `notify()`, or `ReentrantLock` with `Condition`.
- **C++:** `std::mutex` with `std::condition_variable`.

Always re-check the condition in a **`while` loop**, because a thread can wake up without its condition being true (spurious wakeups).

# Deadlocks

## What is a deadlock? What are the four necessary conditions?
@difficulty: medium
@tags: os, deadlock
@frequency: high
@important: true

A **deadlock** is when a set of processes are **all waiting for each other**, so none of them can ever proceed.

Example: P1 holds resource A and wants B; P2 holds B and wants A.

**Coffman conditions:** all four must hold at the same time:

1. **Mutual exclusion:** a resource can be held by only one process at a time.
2. **Hold and wait:** a process holds at least one resource while waiting for another.
3. **No preemption:** a resource can't be taken away; it's released only voluntarily.
4. **Circular wait:** a cycle of processes, each waiting for a resource held by the next.

**Break any one** of these and deadlock can't happen.

## How are deadlocks handled? (Prevention, avoidance, detection, ignoring)
@difficulty: medium
@tags: os, deadlock
@frequency: high
@important: true

1. **Prevention:** make one Coffman condition impossible.
   - **No hold and wait:** request all resources at once.
   - **Allow preemption:** take resources away from waiting processes.
   - **No circular wait:** number all resources and **always request them in increasing order**. This is the most practical method.
2. **Avoidance:** before granting a request, check that the system will stay in a **safe state**, using the **Banker's algorithm**. The OS needs to know each process's maximum needs in advance.
3. **Detection and recovery:** let deadlocks happen, detect them periodically (a cycle in the **wait-for graph**), then recover by **killing processes** or **preempting resources** and rolling back.
4. **Ignore it (ostrich algorithm):** assume deadlocks are rare and let the user restart. This is what **Windows and Linux** do for user processes, because prevention costs too much.

## Explain the Banker's algorithm.
@difficulty: hard
@tags: os, deadlock
@frequency: medium
@important: true

A **deadlock avoidance** algorithm: grant a request only if the system stays in a **safe state**.

For each process it keeps:

- **Max:** the most it may ever need.
- **Allocation:** what it holds now.
- **Need = Max − Allocation.**

It also tracks **Available**: free resources.

**Safety check:**

1. Set `Work = Available`, and mark all processes unfinished.
2. Find an unfinished process with `Need ≤ Work`. Pretend it finishes and releases its resources: `Work += Allocation`. Mark it finished.
3. Repeat. If **all** processes can finish in some order (a **safe sequence**), the state is safe.

**Handling a request:** pretend to grant it, then run the safety check. If the state is safe, grant it; if not, the process waits.

**Limitations:** processes must declare their maximum needs in advance, and the number of processes and resources must be fixed. That's why it's rarely used in general-purpose OSes.

## Deadlock vs starvation vs livelock?
@difficulty: medium
@tags: os, deadlock
@frequency: medium

| | Deadlock | Starvation | Livelock |
|---|---|---|---|
| What happens | Processes are **blocked forever**, waiting on each other | One process **waits indefinitely** while others progress | Processes keep **changing state in response to each other** but make no progress |
| CPU use | None (all blocked) | Others use it | **Busy**, but no useful work |
| Example | Two processes each holding the lock the other needs | Low-priority job never scheduled | Two people in a corridor both stepping aside the same way, again and again |
| Fix | Prevention, avoidance, detection | **Aging** | Random back-off |

# Memory management

## What is the difference between logical and physical addresses? What does the MMU do?
@difficulty: medium
@tags: os, memory
@frequency: high

- **Logical (virtual) address:** the address the **program** uses, generated by the CPU. Every process thinks it starts at address 0.
- **Physical address:** the real location in **RAM**.

The **MMU (Memory Management Unit)** is hardware that **translates logical addresses to physical ones** at run time, using the process's page table (or base and limit registers in simple systems).

**Why:** each process gets its own isolated address space, programs don't need to know where they'll be loaded, and the OS can move or swap memory freely.

## What is fragmentation? Internal vs external?
@difficulty: easy
@tags: os, memory
@frequency: high
@important: true

**Fragmentation** is wasted memory that can't be used.

- **Internal fragmentation:** wasted space **inside** an allocated block. Example: fixed 4 KB blocks, and a process needs 4.1 KB, so it gets two blocks and wastes 3.9 KB in the second. Happens with **paging** and fixed partitions.
- **External fragmentation:** there's **enough free memory in total**, but it's split into small **non-contiguous** holes, so a large request can't fit. Happens with **segmentation** and variable partitions.

**Fixes:**

- **Compaction:** move processes so the free memory becomes one block (expensive).
- **Paging:** removes external fragmentation completely, because memory doesn't need to be contiguous.

## What is paging? How does address translation work?
@difficulty: medium
@tags: os, memory, paging
@frequency: high
@important: true

**Paging** divides:

- the process's logical memory into fixed-size **pages**
- physical memory into frames of the **same size** (often 4 KB)

Any page can go in **any free frame**, so memory doesn't need to be contiguous, and there's **no external fragmentation**.

**Address translation:**

- A logical address = **page number (p)** + **offset (d)**.
- The **page table** maps `p → frame number (f)`.
- Physical address = `f × page size + d`.

Example: page size 1 KB, logical address 2500 → page 2, offset 452. If the page table says page 2 → frame 7, the physical address = 7 × 1024 + 452 = **7620**.

**Problem:** every memory access now needs **two** accesses (page table + data). The **TLB** solves this.

## What is a TLB?
@difficulty: medium
@tags: os, memory, paging
@frequency: high
@important: true

The **TLB (Translation Lookaside Buffer)** is a small, very fast **hardware cache of recent page table entries** (page → frame) inside the MMU.

- **TLB hit:** the frame number is found immediately, with no page table access.
- **TLB miss:** look up the page table in memory, then store the entry in the TLB.

Because programs have **locality of reference** (they reuse the same pages), hit rates are usually above 98%.

**Effective access time (EAT)** = hit ratio × (TLB time + memory time) + miss ratio × (TLB time + 2 × memory time).

On a **context switch**, TLB entries belong to the old process, so they're flushed, or tagged with a process ID (ASID) to avoid flushing.

## Paging vs segmentation?
@difficulty: medium
@tags: os, memory
@frequency: high
@important: true

| Paging | Segmentation |
|---|---|
| Memory split into **fixed-size** pages | Memory split into **variable-size** segments |
| Division is done by the **hardware/OS**, invisible to the programmer | Segments match the **program's logical parts** (code, stack, heap, functions) |
| **Internal** fragmentation (last page partly empty) | **External** fragmentation |
| Address = page number + offset | Address = segment number + offset |
| Uses a page table | Uses a segment table (base + limit) |

**Segmented paging** combines both: segments are themselves divided into pages. This gives the logical view of segmentation without external fragmentation.

## What are the memory allocation strategies: first fit, best fit, worst fit?
@difficulty: easy
@tags: os, memory
@frequency: medium

When placing a process into variable-size free holes:

- **First fit:** use the **first hole that's big enough**. **Fastest**, and works well in practice.
- **Best fit:** use the **smallest hole that's big enough**. Leaves the smallest leftover, but creates many **tiny unusable holes**, and must search the whole list.
- **Worst fit:** use the **largest hole**. The idea is that the leftover stays big enough to be useful; in practice it usually performs worst.
- **Next fit:** like first fit, but starts searching from where the last search ended.

Studies show **first fit and best fit** use memory about equally well, and first fit is faster.

## How does the OS protect one process's memory from another?
@difficulty: medium
@tags: os, memory, security
@frequency: medium
@important: true

- **Separate virtual address spaces:** every process has its **own page table**, so the same virtual address in two processes maps to **different physical frames**. A process simply has no way to name another process's memory.
- **The MMU checks every access** against the page table. Each entry has **permission bits** (read, write, execute, user/kernel). A violation causes a **fault**, and the process gets `SIGSEGV`.
- **User vs kernel mode:** only the kernel can change page tables or access kernel memory.
- **Extra protections:**
  - **NX bit:** data pages can't be executed.
  - **ASLR:** random memory layout, so attackers can't guess addresses.
  - **Read-only code pages.**

Sharing is still possible when it's **on purpose**: shared memory, shared libraries, and copy-on-write after `fork()`.

## What are overlays?
@difficulty: easy
@tags: os, memory
@frequency: low

**Overlays** were an old technique to run a program **bigger than the available memory** before virtual memory existed.

- The programmer splits the program into parts that **aren't needed at the same time**.
- Only the **needed part is kept in memory**; when another part is needed, it's **loaded over (overlays) the old one**.
- Example: a two-pass assembler: pass 1 and pass 2 share the same memory area, since they never run together.

The OS gives **no help**: the programmer has to plan everything. **Virtual memory with demand paging** made overlays obsolete, because the OS now does this automatically, page by page.

# Virtual memory

## What is virtual memory? Why is it useful?
@difficulty: medium
@tags: os, virtual-memory
@frequency: high
@important: true

**Virtual memory** lets a process use an address space **larger than physical RAM**. Only the pages currently needed are kept in RAM; the rest stay on disk (the swap space / page file).

**Benefits:**

- Programs **bigger than RAM** can run.
- **More processes** fit in memory at once (better multiprogramming).
- Each process gets an **isolated address space** (protection).
- **Sharing** is easy: shared libraries map the same physical pages into many processes.
- Efficient `fork()` with **copy-on-write**.

It's implemented with **demand paging**.

## What is demand paging? What is a page fault?
@difficulty: medium
@tags: os, virtual-memory
@frequency: high
@important: true

**Demand paging:** a page is loaded into RAM **only when it's first accessed**, not when the program starts. Each page table entry has a **valid bit** saying whether the page is in memory.

A **page fault** happens when a process accesses a page that **isn't in RAM**. Steps:

1. The MMU sees valid bit = 0 and **traps** to the OS.
2. The OS checks the access is legal (if not, the process gets a **segmentation fault**).
3. It finds a **free frame**. If none is free, it **evicts a page** using a replacement algorithm, writing it to disk first if it was modified (the dirty bit).
4. It reads the needed page from disk into the frame.
5. It updates the page table (valid = 1).
6. It **restarts the instruction** that faulted.

Page faults are expensive (milliseconds of disk I/O versus nanoseconds for RAM), so even a small page fault rate slows a program down a lot.

## Explain the page replacement algorithms: FIFO, Optimal, LRU.
@difficulty: medium
@tags: os, virtual-memory, page-replacement
@frequency: high
@important: true

When RAM is full and a new page is needed, which page should be evicted?

- **FIFO:** evict the page that's been in memory **longest**. Simple, but may evict a heavily used page. Suffers from **Belady's anomaly**.
- **Optimal (OPT):** evict the page that **won't be used for the longest time in the future**. Gives the **fewest page faults**, but it's **impossible to implement** because the future is unknown. Used as a **benchmark**.
- **LRU (Least Recently Used):** evict the page **not used for the longest time in the past**. A close approximation of optimal, since the recent past predicts the near future. Exact LRU is costly, so real systems approximate it with the **clock (second-chance)** algorithm using a reference bit.
- **LFU / MFU:** based on how many times a page was used; rarely used.

**Example:** reference string `7 0 1 2 0 3 0 4` with 3 frames.

- FIFO: 7, 0, 1 miss; 2 replaces 7 (miss); 0 hit; 3 replaces 0 (miss); 0 replaces 1 (miss); 4 replaces 2 (miss). Total **7 faults**.
- LRU: 7, 0, 1 miss; 2 replaces 7 (miss); 0 hit; 3 replaces 1 (miss); 0 hit; 4 replaces 2 (miss). Total **6 faults**.

## What is Belady's anomaly?
@difficulty: medium
@tags: os, virtual-memory, page-replacement
@frequency: high

**Belady's anomaly:** with **FIFO** page replacement, **adding more frames can increase the number of page faults**.

Classic example: reference string `1 2 3 4 1 2 5 1 2 3 4 5`.

- With **3 frames**: **9 page faults**.
- With **4 frames**: **10 page faults**.

**LRU and Optimal never show this**, because they're **stack algorithms**: the set of pages in memory with N frames is always a subset of the set with N+1 frames.

## What is thrashing? How do you prevent it?
@difficulty: medium
@tags: os, virtual-memory
@frequency: high
@important: true

**Thrashing:** the system spends **more time swapping pages in and out than doing useful work**.

**How it happens:**

1. Too many processes are running, and each doesn't have enough frames for its **working set** (the pages it's actively using).
2. They page-fault constantly, so the CPU sits idle waiting for disk.
3. The OS sees low CPU use and **adds even more processes**, which makes it worse.

**Symptoms:** very high disk activity, very low CPU utilisation, and the system becomes extremely slow.

**Prevention:**

- **Working-set model:** only run a process if its working set fits in memory.
- **Page fault frequency (PFF):** if a process faults too often, give it more frames; if rarely, take some away.
- **Reduce multiprogramming:** suspend some processes.
- Add more RAM.

## Page size vs frame size?
@difficulty: easy
@tags: os, paging
@frequency: low

- A **page** is a fixed-size block of a process's **virtual (logical)** memory.
- A **frame** is a fixed-size block of **physical** memory (RAM).

They are **always the same size** (commonly 4 KB), so any page fits exactly into any frame. That's what makes the simple mapping `physical address = frame number × page size + offset` work.

**Choosing a page size is a trade-off:**

- **Bigger pages:** smaller page tables, fewer TLB misses, but more **internal fragmentation**.
- **Smaller pages:** less waste, but bigger page tables.

Modern systems also support **huge pages** (2 MB / 1 GB) for databases and big data workloads.

## What is copy-on-write (COW)?
@difficulty: medium
@tags: os, virtual-memory
@frequency: high
@important: true

**Copy-on-write:** instead of copying memory right away, two processes **share the same physical pages**, marked **read-only**. A private copy of a page is made **only when one of them writes to it**.

**How it works after `fork()`:**

1. The child gets a copy of the parent's **page table**, pointing to the **same frames**, all marked read-only.
2. Both processes read the shared pages freely.
3. When either one **writes** to a page, the CPU raises a **page fault**.
4. The kernel **copies just that page**, gives the writer its own copy (now writable), and resumes it.

**Why it matters:** `fork()` becomes fast and cheap, especially for **fork + exec**, where the child replaces its memory right away, so almost nothing was ever copied.

**Also used in:** file systems (ZFS, Btrfs snapshots), and copy-on-write data structures in programming languages.

# Files and storage

## What is a file system? How are files allocated on disk?
@difficulty: medium
@tags: os, file-systems
@frequency: medium

A **file system** organises data on a storage device into files and directories, and keeps track of where each file's blocks are. Examples: NTFS, ext4, APFS, FAT32.

**Allocation methods:**

| Method | How | Pros | Cons |
|---|---|---|---|
| **Contiguous** | Each file uses consecutive blocks | Fast sequential and random access | External fragmentation; hard to grow files |
| **Linked** | Each block points to the next | No external fragmentation; files grow easily | Slow random access; a broken pointer loses the rest |
| **Indexed** | An **index block** lists all of the file's blocks | Fast random access, no external fragmentation | Index block overhead |

**Unix inodes** use indexed allocation with **direct, single-indirect, double-indirect and triple-indirect** pointers: small files are fast, and huge files are still possible.

## What is an inode?
@difficulty: medium
@tags: os, file-systems, unix
@frequency: medium

An **inode** is the data structure Unix/Linux file systems use to describe a file. It stores:

- file type and **permissions**
- **owner** (user/group)
- **size**
- **timestamps** (created, modified, accessed)
- **link count**
- **pointers to the data blocks**

It does **not** store the **file name**. Names live in **directory entries**, which map name → inode number. That's why:

- **Hard links** are just two names pointing to the **same inode**; the file is deleted only when the link count reaches 0.
- **Soft (symbolic) links** are separate files that store a **path**; they break if the target is deleted.

## Explain the disk scheduling algorithms: FCFS, SSTF, SCAN, C-SCAN, LOOK.
@difficulty: medium
@tags: os, disk-scheduling
@frequency: medium

These decide the order in which pending disk requests are served, to minimise **seek time** (head movement on a hard disk).

- **FCFS:** in arrival order. Fair, but lots of head movement.
- **SSTF (Shortest Seek Time First):** serve the request **closest** to the head. Less movement, but **starvation** of far requests.
- **SCAN (elevator):** move in one direction serving requests to the **end of the disk**, then reverse.
- **C-SCAN (circular SCAN):** serve in one direction only; at the end, **jump back to the start** without serving. Gives more **uniform waiting times**.
- **LOOK / C-LOOK:** like SCAN / C-SCAN, but the head only goes **as far as the last request** in that direction, not to the physical end.

**SSDs** have no moving head, so seek-based scheduling barely matters for them.

## What is RAID? Explain the common levels.
@difficulty: medium
@tags: os, storage
@frequency: low

**RAID (Redundant Array of Independent Disks)** combines multiple disks for **speed**, **reliability**, or both.

| Level | How | Survives | Notes |
|---|---|---|---|
| **RAID 0** | **Striping**: data split across disks | 0 disk failures | Fastest, no redundancy |
| **RAID 1** | **Mirroring**: identical copies | 1 disk (of 2) | Uses 2× the disk space |
| **RAID 5** | Striping + **distributed parity** | 1 disk | Good balance; needs ≥ 3 disks |
| **RAID 6** | Striping + **double parity** | 2 disks | Needs ≥ 4 disks |
| **RAID 10** | Mirroring + striping | 1 per mirror pair | Fast and reliable; uses 2× space |

RAID is **not a backup**: deleting a file deletes it from every disk.

## Hard link vs soft (symbolic) link?
@difficulty: easy
@tags: os, file-systems, unix
@frequency: medium

| Hard link | Soft (symbolic) link |
|---|---|
| Another **name for the same inode** | A **separate small file** containing a **path** |
| `ln file link` | `ln -s file link` |
| Same inode number as the original | Has its **own inode** |
| If the original name is deleted, the data **still exists** (until the link count reaches 0) | If the target is deleted, the link **breaks** (dangling link) |
| Must be on the **same file system** | Can point **across file systems** |
| Normally **not allowed for directories** | Can point to directories |

A hard link is like a second name tag on the same box; a soft link is like a note saying "the box is over there".
