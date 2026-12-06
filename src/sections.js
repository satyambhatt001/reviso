// Section order and names. Questions for each one live in src/content/<id>.md.
// A new .md file shows up automatically even without an entry here.
// My own sections (projects, internship) aren't listed here: they live in server/private/
// (names in server/private/sections.json) and only load for the owner's account.

export const SECTIONS = [
  { id: 'dsa', name: 'DSA', full: 'Data structures & algorithms', blurb: 'Classic problems with the idea, complexity and code.' },
  { id: 'c', name: 'C', full: 'C', blurb: '' },
  { id: 'cpp', name: 'C++', full: 'C++', blurb: 'Basics, OOP in C++, memory, STL, exceptions and multithreading.' },
  { id: 'oops', name: 'OOPs', full: 'Object-oriented programming', blurb: 'The four pillars, classes and constructors, interfaces, and how classes relate.' },
  { id: 'java', name: 'Java', full: 'Java', blurb: 'Core Java for freshers and experienced, plus the "X vs Y" comparisons.' },
  { id: 'python', name: 'Python', full: 'Python', blurb: 'Data types, functions, OOP, decorators and generators, the GIL, plus NumPy and pandas basics.' },
  { id: 'js', name: 'JavaScript', full: 'JavaScript', blurb: 'Closures, the event loop, this, and the weird parts.' },
  { id: 'mysql', name: 'MySQL', full: 'MySQL and SQL', blurb: 'Data types, keys, joins, normalization, indexes, triggers.' },
  { id: 'mongodb', name: 'MongoDB', full: 'MongoDB', blurb: 'Documents, queries, indexing, aggregation, replication, sharding.' },
  { id: 'os', name: 'OS', full: 'Operating systems', blurb: 'Processes and threads, scheduling, synchronization, deadlocks, memory and virtual memory.' },
  { id: 'cn', name: 'CN', full: 'Computer networks', blurb: 'OSI and TCP/IP, TCP vs UDP, IP and subnetting, DNS, HTTP and TLS.' },
  { id: 'system-design', name: 'System Design', full: 'System design', blurb: 'Scaling, caching, databases, queues, rate limiting, plus classic problems like a URL shortener, chat app and the Netflix launch.' },
  { id: 'prompt-engineering', name: 'Prompt Engineering', full: 'Prompt engineering', blurb: 'Prompt structure, core techniques, few-shot and chain-of-thought, testing and structured output.' },
  { id: 'puzzles', name: 'Puzzles', full: 'Puzzles', blurb: 'The classic interview puzzles. Try each one before opening the answer.' },
  { id: 'ml', name: 'ML', full: 'Machine learning', blurb: 'Regression, classification, ensembles, SVM, clustering.' },
  { id: 'deep-learning', name: 'Deep Learning', full: 'Deep learning', blurb: 'Perceptrons, activations, optimizers, CNNs.' },
]
