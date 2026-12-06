<!--
Python: the questions asked most in placement, SDE and data/ML interviews.
-->

# Basics

## What is Python? What are its key features?
@difficulty: easy
@tags: python, basics
@frequency: high
@important: true

Python is a **high-level, interpreted, general-purpose** programming language known for **readable, short code**.

Key features:

- **Interpreted:** no separate compile step; code runs line by line through the interpreter. It's actually compiled to **bytecode** first, which the Python virtual machine runs.
- **Dynamically typed:** variable types are decided at run time (`x = 5`, then `x = "hi"` is fine).
- **Strongly typed:** it won't silently mix types: `"3" + 4` raises a `TypeError`.
- **Multi-paradigm:** procedural, object-oriented and functional styles.
- **Automatic memory management** with garbage collection.
- **Huge standard library** ("batteries included") and ecosystem: NumPy, pandas, Django, Flask, PyTorch.
- **Indentation defines blocks** instead of braces.
- **Cross-platform.**

Used for web backends, data science, ML/AI, automation and scripting.

## Is Python compiled or interpreted? What is bytecode?
@difficulty: medium
@tags: python, internals
@frequency: medium

Both, in a way:

1. When you run `script.py`, **CPython compiles** the source into **bytecode**, a lower-level, platform-independent set of instructions. For imported modules it's cached in `__pycache__/*.pyc` files.
2. The **Python Virtual Machine (PVM)** then **interprets** that bytecode instruction by instruction.

So Python is usually called "interpreted", but there is a compile step to bytecode. You can see the bytecode with the `dis` module:

```python
import dis
dis.dis(lambda x: x + 1)
```

Other implementations work differently: **PyPy** uses a **JIT compiler** (much faster for long-running loops), Jython runs on the JVM.

## What is PEP 8?
@difficulty: easy
@tags: python, basics
@frequency: medium

**PEP 8** is Python's official **style guide**. Main rules:

- **4 spaces** per indentation level (no tabs).
- Lines under **79 characters** (many teams allow 88–100).
- `snake_case` for functions and variables, `PascalCase` for classes, `UPPER_CASE` for constants.
- Two blank lines between top-level functions and classes.
- Imports at the top, one per line, grouped: standard library, third-party, local.
- Spaces around operators (`x = a + b`), none inside brackets.

Tools like **black**, **flake8** and **ruff** format or check code automatically.

## What are the built-in data types in Python?
@difficulty: easy
@tags: python, data-types
@frequency: high
@important: true

| Category | Types |
|---|---|
| Numeric | `int` (unlimited size), `float`, `complex` |
| Text | `str` |
| Sequence | `list`, `tuple`, `range` |
| Mapping | `dict` |
| Set | `set`, `frozenset` |
| Boolean | `bool` (`True` / `False`, a subclass of `int`) |
| Binary | `bytes`, `bytearray`, `memoryview` |
| None | `NoneType` (`None`) |

**Mutable:** `list`, `dict`, `set`, `bytearray`.
**Immutable:** `int`, `float`, `str`, `tuple`, `frozenset`, `bytes`, `bool`.

Python `int` never overflows: `2 ** 1000` works.

## Mutable vs immutable objects?
@difficulty: easy
@tags: python, data-types
@frequency: high
@important: true

- **Mutable** objects can be **changed in place** after creation: `list`, `dict`, `set`.
- **Immutable** objects **can't**: any "change" creates a **new object**. `int`, `float`, `str`, `tuple`, `frozenset`.

```python
a = [1, 2]
b = a
b.append(3)
print(a)        # [1, 2, 3]: a and b are the same list

s = "hi"
t = s
t += "!"
print(s)        # "hi": t now points to a new string
```

**Why it matters:**

- Only **immutable (hashable)** objects can be **dict keys** or **set members**.
- Passing a mutable object to a function lets the function change the caller's object.
- The **mutable default argument** trap (see the Functions section).

## What is the difference between `is` and `==`?
@difficulty: easy
@tags: python, basics
@frequency: high
@important: true

- `==` checks **equality of value**: do the two objects have the same content? (It calls `__eq__`.)
- `is` checks **identity**: are they the **same object in memory**? (Same `id()`.)

```python
a = [1, 2, 3]
b = [1, 2, 3]
a == b      # True: same content
a is b      # False: two different lists

c = a
c is a      # True
```

Use `is` only for singletons: `x is None`, `x is True`.

**Gotcha:** small integers (−5 to 256) and some strings are **cached (interned)** by CPython, so `a = 256; b = 256; a is b` is `True`, but for 257 it may be `False`. Never use `is` to compare numbers or strings.

## What are `*args` and `**kwargs`?
@difficulty: easy
@tags: python, functions
@frequency: high
@important: true

They let a function accept a **variable number of arguments**:

- `*args` collects extra **positional** arguments into a **tuple**.
- `**kwargs` collects extra **keyword** arguments into a **dict**.

```python
def show(a, *args, **kwargs):
    print(a)        # 1
    print(args)     # (2, 3)
    print(kwargs)   # {'x': 4, 'y': 5}

show(1, 2, 3, x=4, y=5)
```

The same symbols **unpack** when calling:

```python
nums = [1, 2, 3]
opts = {"sep": "-"}
print(*nums, **opts)   # 1-2-3
```

Order in a definition: `def f(a, b=2, *args, c, **kwargs)`. Anything after `*args` is **keyword-only**.

## What is the difference between a list, tuple, set and dictionary?
@difficulty: easy
@tags: python, collections
@frequency: high
@important: true

| | List | Tuple | Set | Dict |
|---|---|---|---|---|
| Syntax | `[1, 2]` | `(1, 2)` | `{1, 2}` | `{"a": 1}` |
| Ordered | Yes | Yes | **No** | Yes (insertion order, Python 3.7+) |
| Mutable | Yes | **No** | Yes | Yes |
| Duplicates | Allowed | Allowed | **Not allowed** | Keys unique |
| Indexing | `l[0]` | `t[0]` | No | By key `d["a"]` |
| Lookup `x in` | O(n) | O(n) | **O(1)** average | **O(1)** average by key |
| Use for | General sequence | Fixed records, dict keys | Uniqueness, membership | Key → value mapping |

**Empty set:** `set()`. `{}` is an empty **dict**.

## List vs tuple: when do you use which?
@difficulty: easy
@tags: python, collections
@frequency: high
@important: true

| List | Tuple |
|---|---|
| **Mutable** | **Immutable** |
| `[ ]` | `( )`; a one-element tuple needs a comma: `(5,)` |
| More methods (`append`, `remove`, `sort`…) | Only `count` and `index` |
| Slightly more memory, slower to create | **Less memory, faster** |
| **Not hashable**, so can't be a dict key | **Hashable** (if its items are), so it can be a dict key or set member |

**Use a tuple** for fixed data that shouldn't change: coordinates `(x, y)`, function returns `return a, b`, dict keys.
**Use a list** for collections you'll add to, remove from or sort.

A tuple holding a list can still have that list changed: `t = ([1],); t[0].append(2)` works. The tuple only stops you from replacing its items.

# Strings and collections

## How do you reverse a string or list in Python?
@difficulty: easy
@tags: python, strings
@frequency: high

```python
s = "hello"
s[::-1]                 # 'olleh': slicing with step -1
"".join(reversed(s))    # 'olleh'

nums = [1, 2, 3]
nums[::-1]              # new reversed list
nums.reverse()          # reverses in place, returns None
list(reversed(nums))    # reversed() returns an iterator
```

**Slicing** is `seq[start:stop:step]`: `stop` is excluded, and negative indexes count from the end (`s[-1]` is the last character).

## What are list comprehensions? Dict and set comprehensions?
@difficulty: easy
@tags: python, comprehensions
@frequency: high
@important: true

A short way to **build a collection from an iterable**, optionally filtering it:

```python
squares = [x * x for x in range(10)]                 # list
evens   = [x for x in range(20) if x % 2 == 0]       # with a filter
labels  = ["even" if x % 2 == 0 else "odd" for x in range(5)]   # if/else goes before "for"
pairs   = [(i, j) for i in range(3) for j in range(3)]          # nested loops

lengths = {w: len(w) for w in ["hi", "hello"]}       # dict comprehension
unique  = {x % 3 for x in range(10)}                 # set comprehension
gen     = (x * x for x in range(10))                 # generator expression (lazy)
```

**Why use them:** shorter and usually **faster** than an equivalent `for` loop with `append`. Don't nest them so deeply that they become hard to read.

## How do dictionaries work internally? Why is lookup O(1)?
@difficulty: medium
@tags: python, collections, internals
@frequency: medium
@important: true

A Python `dict` is a **hash table**:

1. `hash(key)` gives an integer.
2. That integer picks a **slot** in an internal array.
3. The slot stores the key, the value and the hash. Lookup recomputes the hash, jumps to the slot, and compares keys.

So `get`, `set`, `delete` and `in` are **O(1) on average**.

- **Collisions** (two keys landing in the same slot) are handled with **open addressing**: try other slots in a set pattern.
- When the table gets about two-thirds full, it **grows** and re-inserts everything, so occasional inserts cost O(n), but the average stays O(1).
- Since Python 3.7, dicts **keep insertion order** (a compact array of entries plus a separate index table).

**Keys must be hashable:** immutable types, or objects with `__hash__` and `__eq__`. That's why a list can't be a key but a tuple can.

## What are the useful modules in `collections`?
@difficulty: medium
@tags: python, collections
@frequency: medium

- **`Counter`:** counts items. `Counter("banana")` → `{'a': 3, 'n': 2, 'b': 1}`; `.most_common(2)`.
- **`defaultdict`:** a dict that creates a default value for missing keys. `defaultdict(list)` lets you write `d[k].append(x)` without checking whether `k` exists.
- **`deque`:** a double-ended queue with **O(1) append and pop at both ends**. Use it for queues and BFS (`list.pop(0)` is O(n)).
- **`namedtuple`:** a tuple with named fields: `Point = namedtuple("Point", "x y")`, then `p.x`.
- **`OrderedDict`:** remembers order and has `move_to_end`, which is handy for an LRU cache.

```python
from collections import deque
q = deque([1, 2, 3])
q.appendleft(0)
q.pop()          # 3
q.popleft()      # 0
```

Also useful: **`heapq`** (a min-heap on a list: `heappush`, `heappop`) and **`bisect`** (binary search in a sorted list).

## What is the difference between shallow copy and deep copy?
@difficulty: medium
@tags: python, memory
@frequency: high
@important: true

- **Assignment** (`b = a`) copies nothing: both names point to the **same object**.
- **Shallow copy** creates a **new outer object**, but the items inside are **the same objects** as before.
- **Deep copy** creates a new outer object **and recursively copies everything inside**.

```python
import copy

a = [[1, 2], [3, 4]]
s = copy.copy(a)        # also: a[:], list(a), a.copy()
d = copy.deepcopy(a)

a[0].append(99)
print(s)   # [[1, 2, 99], [3, 4]]: the shallow copy shares inner lists
print(d)   # [[1, 2], [3, 4]]: the deep copy is fully independent
```

**Classic interview trap:** `grid = [[0] * 3] * 3` creates **three references to the same row**, so `grid[0][0] = 1` changes every row. Use `[[0] * 3 for _ in range(3)]` instead.

# Functions

## What is the mutable default argument problem?
@difficulty: medium
@tags: python, functions
@frequency: high
@important: true

Default values are created **once, when the function is defined**, not on every call. So a mutable default is **shared between calls**:

```python
def add(item, items=[]):
    items.append(item)
    return items

add(1)   # [1]
add(2)   # [1, 2]: the same list as before
```

**Fix:** use `None` as the default and create a new object inside:

```python
def add(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items
```

## What is a lambda function?
@difficulty: easy
@tags: python, functions
@frequency: high

A **lambda** is a small **anonymous function** written as one expression:

```python
square = lambda x: x * x
square(4)                     # 16

pairs = [(1, "b"), (3, "a"), (2, "c")]
sorted(pairs, key=lambda p: p[1])   # sort by the second item
```

Limits:

- Only **one expression**: no statements, assignments or multiple lines.
- No name, which makes errors harder to read in tracebacks.

Best used for short `key=` functions in `sorted`, `max`, `min`, `map` and `filter`. For anything longer, write a normal `def`.

## What do map, filter and reduce do?
@difficulty: easy
@tags: python, functional
@frequency: medium

```python
from functools import reduce
nums = [1, 2, 3, 4]

list(map(lambda x: x * 2, nums))         # [2, 4, 6, 8]: apply a function to each item
list(filter(lambda x: x % 2 == 0, nums)) # [2, 4]: keep items where the function is True
reduce(lambda a, b: a + b, nums)         # 10: combine items into one value
```

- `map` and `filter` return **lazy iterators** in Python 3, so wrap them in `list()` to see the values.
- **Comprehensions are usually preferred** because they're more readable: `[x * 2 for x in nums]`.
- `reduce` lives in `functools`. Built-ins like `sum`, `max` and `any` cover most of its uses.

## What is a closure?
@difficulty: medium
@tags: python, functions
@frequency: medium
@important: true

A **closure** is an inner function that **remembers variables from the enclosing function**, even after that outer function has returned.

```python
def make_multiplier(n):
    def multiply(x):
        return x * n        # n comes from the enclosing scope
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)
double(5)    # 10
triple(5)    # 15
```

To **change** an enclosing variable (not just read it), declare it **`nonlocal`**:

```python
def counter():
    count = 0
    def inc():
        nonlocal count
        count += 1
        return count
    return inc
```

Closures are how **decorators** work.

## What is the LEGB rule (variable scope)?
@difficulty: medium
@tags: python, scope
@frequency: medium

Python looks up a name in this order:

1. **L, Local:** inside the current function.
2. **E, Enclosing:** in any outer functions (for nested functions).
3. **G, Global:** at the top level of the module.
4. **B, Built-in:** Python's built-ins (`len`, `print`, `range`).

```python
x = "global"
def outer():
    x = "enclosing"
    def inner():
        x = "local"
        print(x)     # local
    inner()
```

To **assign** to a global variable inside a function, declare it `global x`; for an enclosing one, use `nonlocal x`. Without that, assigning creates a new local variable, and reading the name before assigning it raises `UnboundLocalError`.

## How are arguments passed in Python: by value or by reference?
@difficulty: medium
@tags: python, functions, memory
@frequency: high
@important: true

Neither exactly. Python uses **pass by object reference** (also called *call by sharing*):

- The function receives a **reference to the same object** the caller passed.
- If the object is **mutable** and the function **changes it in place**, the caller sees the change.
- If the function **reassigns** the parameter to a new object, the caller is **not** affected.

```python
def modify(lst):
    lst.append(4)      # changes the caller's list

def reassign(lst):
    lst = [9, 9]       # only rebinds the local name

nums = [1, 2, 3]
modify(nums)     # nums is now [1, 2, 3, 4]
reassign(nums)   # nums is still [1, 2, 3, 4]
```

Immutable arguments (int, str, tuple) can never be changed by the function, so they behave like pass-by-value.

# Object-oriented Python

## What is `self`? What is `__init__`?
@difficulty: easy
@tags: python, oop
@frequency: high
@important: true

- **`self`** is the **instance the method was called on**. Python passes it automatically: `obj.method(x)` is really `Class.method(obj, x)`. It's just a convention; any name works, but always use `self`.
- **`__init__`** is the **initialiser**. It runs right after an object is created and sets up its attributes. It's often called a constructor; strictly, the object is created by **`__new__`**, and `__init__` fills it in.

```python
class Student:
    school = "NIT"                  # class attribute, shared by all students

    def __init__(self, name, marks):
        self.name = name            # instance attributes
        self.marks = marks

    def passed(self):
        return self.marks >= 40

s = Student("Asha", 72)
s.passed()     # True
```

## What are instance, class and static methods?
@difficulty: medium
@tags: python, oop
@frequency: high
@important: true

| | Instance method | Class method | Static method |
|---|---|---|---|
| Decorator | none | `@classmethod` | `@staticmethod` |
| First parameter | `self` (the object) | `cls` (the class) | none |
| Can access | instance **and** class data | class data only | neither |
| Typical use | normal behaviour | **alternative constructors**, factory methods | utility functions that belong with the class |

```python
class Date:
    def __init__(self, d, m, y):
        self.d, self.m, self.y = d, m, y

    @classmethod
    def from_string(cls, s):            # alternative constructor
        d, m, y = map(int, s.split("-"))
        return cls(d, m, y)

    @staticmethod
    def is_leap(y):                     # needs no object or class
        return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)

Date.from_string("07-12-2026")
Date.is_leap(2024)    # True
```

## How does inheritance work in Python? What is MRO and `super()`?
@difficulty: medium
@tags: python, oop, inheritance
@frequency: high
@important: true

A class can inherit from **one or more** parent classes (Python supports **multiple inheritance**).

**MRO (Method Resolution Order)** decides which parent's method is used. Python computes it with the **C3 linearisation** algorithm; you can see it with `Class.__mro__` or `Class.mro()`.

**`super()`** calls the **next class in the MRO**, not simply "the parent". That's what makes multiple inheritance work in the diamond case:

```python
class A:
    def hello(self): print("A")

class B(A):
    def hello(self): print("B"); super().hello()

class C(A):
    def hello(self): print("C"); super().hello()

class D(B, C):
    def hello(self): print("D"); super().hello()

D().hello()          # D B C A: each class runs once
print(D.mro())       # [D, B, C, A, object]
```

## Does Python support method overloading and overriding? What about access modifiers?
@difficulty: medium
@tags: python, oop
@frequency: medium

- **Overriding: yes.** A child class can redefine a parent's method, and `super()` calls the parent version.
- **Overloading: not directly.** Defining two methods with the same name just keeps the last one. Use **default arguments** or `*args` instead, or `functools.singledispatch` to pick an implementation by argument type.
- **Operator overloading: yes,** through magic methods (`__add__`, `__eq__`, `__lt__`).

**Access modifiers are only conventions:**

- `name`: public.
- `_name`: "protected", meaning "internal, please don't use from outside". Nothing enforces it.
- `__name`: "private". Python **name-mangles** it to `_ClassName__name`, which makes accidental access and clashes in subclasses harder, but it's still reachable.

## What are magic (dunder) methods?
@difficulty: medium
@tags: python, oop
@frequency: high
@important: true

**Dunder** (double underscore) methods let your class work with Python's built-in syntax and functions:

| Method | Called by |
|---|---|
| `__init__` | creating an object |
| `__str__` | `str(obj)`, `print(obj)`: readable text for users |
| `__repr__` | `repr(obj)`, the console: unambiguous text for developers |
| `__len__` | `len(obj)` |
| `__eq__`, `__lt__` | `==`, `<` |
| `__add__` | `+` |
| `__getitem__` | `obj[key]` |
| `__iter__`, `__next__` | `for` loops |
| `__contains__` | `in` |
| `__call__` | calling the object like a function: `obj()` |
| `__enter__`, `__exit__` | `with` blocks |
| `__hash__` | `hash(obj)`, dict keys |

```python
class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)
    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

Vector(1, 2) + Vector(3, 4)   # Vector(4, 6)
```

**`__str__` vs `__repr__`:** `__repr__` should be precise (ideally valid code to recreate the object); `__str__` should be friendly. If only `__repr__` is defined, `print` uses it.

## What are dataclasses?
@difficulty: easy
@tags: python, oop
@frequency: low

`@dataclass` (Python 3.7+) writes the boring methods for classes that mainly hold data: `__init__`, `__repr__` and `__eq__`, and optionally ordering and immutability.

```python
from dataclasses import dataclass, field

@dataclass
class Item:
    name: str
    price: float
    tags: list = field(default_factory=list)   # safe mutable default

Item("pen", 10)   # Item(name='pen', price=10, tags=[])
```

- `@dataclass(frozen=True)` makes instances **immutable** (and hashable).
- `@dataclass(order=True)` adds `<`, `>` and the rest.

# Advanced Python

## What is a decorator? Write one.
@difficulty: medium
@tags: python, decorators
@frequency: high
@important: true

A **decorator** is a function that **takes a function and returns a new function** that adds behaviour around it, without changing the original code. `@decorator` above a function is shorthand for `func = decorator(func)`.

```python
import time
from functools import wraps

def timer(func):
    @wraps(func)                       # keeps func's name and docstring
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.perf_counter() - start:.4f}s")
        return result
    return wrapper

@timer
def slow_add(a, b):
    time.sleep(0.1)
    return a + b
```

**Decorator with arguments** needs one more level:

```python
from functools import wraps

def repeat(n):
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(n):
                func(*args, **kwargs)
        return wrapper
    return decorator

@repeat(3)
def hi(): print("hi")
```

**Real uses:** logging, timing, caching (`@functools.lru_cache`), access checks (`@login_required`), retries, and `@property`, `@staticmethod`, `@classmethod`.

## What are iterators and iterables?
@difficulty: medium
@tags: python, iterators
@frequency: high
@important: true

- An **iterable** is anything you can loop over: it has `__iter__`, which returns an iterator. Lists, strings, dicts, files and ranges are iterables.
- An **iterator** is the object that actually **produces values one at a time**. It has `__next__`, which returns the next value and raises **`StopIteration`** when it's done. An iterator is also iterable (its `__iter__` returns itself).

```python
nums = [1, 2, 3]       # iterable
it = iter(nums)        # iterator
next(it)               # 1
next(it)               # 2
```

A `for` loop calls `iter()` once, then `next()` repeatedly until `StopIteration`.

**Key difference:** a list can be looped over **many times**; an iterator is **used up after one pass**.

## What are generators? What does `yield` do?
@difficulty: medium
@tags: python, generators
@frequency: high
@important: true

A **generator** is a function that uses **`yield`** instead of `return`. Each `yield` **hands back one value and pauses** the function, keeping its local state; the next `next()` call **resumes** right after the `yield`.

```python
def countdown(n):
    while n > 0:
        yield n
        n -= 1

for x in countdown(3):
    print(x)          # 3, 2, 1

def read_big_file(path):
    with open(path) as f:
        for line in f:
            yield line.strip()     # one line in memory at a time
```

**Why use them:**

- **Lazy evaluation:** values are produced only when needed.
- **Memory efficient:** `sum(x * x for x in range(10**8))` never builds a 100-million-item list.
- They can represent **infinite sequences**.

**Generator expression:** `(x * x for x in data)`, like a list comprehension but lazy.

**`yield from other`** passes on every value from another iterable or generator.

## Generator vs list: what is the difference?
@difficulty: easy
@tags: python, generators
@frequency: medium

| List | Generator |
|---|---|
| Builds **all values at once** and keeps them in memory | Produces **one value at a time**, when asked |
| Memory grows with size (O(n)) | Almost constant memory (O(1)) |
| Can be looped over **many times**, indexed, sliced, `len()` | Can be looped over **once**; no indexing or `len()` |
| `[x for x in data]` | `(x for x in data)` or a function with `yield` |

Use a **generator** for big or streaming data, or when you only need one pass. Use a **list** when you need to reuse, index or sort the results.

## What is a context manager? How does `with` work?
@difficulty: medium
@tags: python, context-managers
@frequency: high
@important: true

A **context manager** sets something up and **guarantees clean-up**, even if an exception happens. The `with` statement uses it:

```python
with open("data.txt") as f:      # the file is closed automatically, even on errors
    data = f.read()
```

Under the hood, `with` calls `__enter__` at the start and `__exit__` at the end.

**Writing one as a class:**

```python
class Timer:
    def __enter__(self):
        import time
        self.start = time.perf_counter()
        return self
    def __exit__(self, exc_type, exc, tb):
        import time
        print("took", time.perf_counter() - self.start)
        return False     # False: don't hide exceptions
```

**Writing one with `contextlib`** (simpler):

```python
from contextlib import contextmanager

@contextmanager
def opened(path):
    f = open(path)
    try:
        yield f
    finally:
        f.close()
```

**Common uses:** files, locks (`with lock:`), database connections and transactions, temporary changes to settings.

## What is the GIL?
@difficulty: hard
@tags: python, concurrency, internals
@frequency: high
@important: true

The **GIL (Global Interpreter Lock)** is a lock in **CPython** that lets **only one thread run Python bytecode at a time**, even on a multi-core CPU.

**Why it exists:** CPython's memory management (reference counting) isn't thread-safe. One global lock is simpler and makes single-threaded code fast.

**Effect:**

- **CPU-bound** work (heavy maths, loops) gets **no speed-up from threads**; it can even get slower.
- **I/O-bound** work (network, disk, waiting) **still benefits from threads**, because a thread **releases the GIL while it waits** for I/O.

**Ways around it for CPU-bound work:**

- **`multiprocessing`** / `ProcessPoolExecutor`: separate processes, each with its own interpreter and GIL.
- **C extensions** like **NumPy**, which release the GIL during heavy calculations.
- Other implementations (Jython has no GIL). Python **3.13+** has an experimental **free-threaded** build without the GIL.

## Multithreading vs multiprocessing vs asyncio in Python?
@difficulty: hard
@tags: python, concurrency
@frequency: high
@important: true

| | `threading` | `multiprocessing` | `asyncio` |
|---|---|---|---|
| Runs as | Several threads in **one process** | Several **processes** | **One thread**, one event loop |
| Memory | Shared | **Separate** (data must be sent between processes) | Shared |
| GIL | Limits CPU work to one thread at a time | **Each process has its own GIL**, so true parallelism | Not relevant (one thread) |
| Best for | **I/O-bound** work with blocking libraries | **CPU-bound** work (maths, image processing) | **Many I/O tasks at once** (thousands of network requests) |
| Overhead | Low | High (starting processes, copying data) | Very low |

```python
import asyncio

async def fetch(i):
    await asyncio.sleep(1)      # pretend network call
    return i

async def main():
    results = await asyncio.gather(*(fetch(i) for i in range(100)))
    print(len(results))          # 100, in about 1 second total

asyncio.run(main())
```

`concurrent.futures` (`ThreadPoolExecutor`, `ProcessPoolExecutor`) gives a simple shared interface for threads and processes.

## How does memory management and garbage collection work in Python?
@difficulty: hard
@tags: python, memory, internals
@frequency: high
@important: true

CPython uses **two mechanisms**:

1. **Reference counting (main one):** every object counts how many references point to it. When the count drops to **0**, the object is freed **immediately**. `sys.getrefcount(obj)` shows the count.
2. **Cyclic garbage collector:** reference counting can't free **cycles** (A points to B and B points to A, with nothing else pointing at them). The `gc` module periodically finds and frees these unreachable cycles. It's **generational**: new objects are checked often, long-lived ones rarely.

**Other details:**

- All objects live on a **private heap** managed by Python. Small objects come from a fast allocator called **pymalloc**.
- `del x` only removes the **name** and lowers the count; the object is freed when nothing else refers to it.
- **Memory leaks** in Python usually come from references kept by accident: growing global lists or caches, or cycles involving objects with `__del__`.

## What does `if __name__ == "__main__":` do?
@difficulty: easy
@tags: python, modules
@frequency: high
@important: true

Every module has a built-in variable `__name__`:

- When a file is **run directly** (`python app.py`), its `__name__` is **`"__main__"`**.
- When it's **imported** (`import app`), its `__name__` is the **module name** (`"app"`).

```python
def main():
    print("running the script")

if __name__ == "__main__":
    main()        # runs only when this file is executed directly
```

This lets one file work both as a **script** and as an **importable module**, without running its script code on import (tests, demos, command-line entry points).

## What are modules and packages? What is `__init__.py`?
@difficulty: easy
@tags: python, modules
@frequency: medium

- **Module:** a single `.py` file. `import math`, `from utils import helper`.
- **Package:** a **folder of modules**, usually with an **`__init__.py`** file. Packages can contain sub-packages: `from mypkg.sub import tool`.
- **`__init__.py`** runs when the package is imported. It can be empty, or it can set up what the package exposes (`__all__`, convenient imports). Since Python 3.3, folders without it also work as *namespace packages*, but adding it is still standard.
- **Library:** a collection of packages, e.g. NumPy, requests.

Python finds modules by searching **`sys.path`**: the script's folder, `PYTHONPATH`, then the standard library and `site-packages`. Install third-party packages with **pip**, ideally inside a **virtual environment** (`python -m venv .venv`).

# Errors and files

## How does exception handling work? What do else and finally do?
@difficulty: easy
@tags: python, exceptions
@frequency: high
@important: true

```python
try:
    x = int(input("Number: "))
    result = 10 / x
except ValueError:
    print("That wasn't a number")
except ZeroDivisionError as e:
    print("Can't divide by zero:", e)
else:
    print("Result:", result)     # runs only if NO exception happened
finally:
    print("Always runs")         # clean-up: runs whether or not there was an error
```

- **`except`** blocks are checked **in order**, so put specific exceptions before general ones.
- Avoid a bare `except:`, which also catches `KeyboardInterrupt` and hides bugs. Catch specific exceptions, or at most `Exception`.
- **`raise`** throws an exception; `raise` on its own re-raises the current one; `raise NewError(...) from e` keeps the original as the cause.
- **Custom exceptions:** subclass `Exception`: `class InsufficientFunds(Exception): pass`.

## How do you read and write files in Python?
@difficulty: easy
@tags: python, files
@frequency: medium

```python
# write (creates or overwrites)
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("line 1\n")

# append
with open("notes.txt", "a", encoding="utf-8") as f:
    f.write("line 2\n")

# read
with open("notes.txt", encoding="utf-8") as f:
    for line in f:              # reads one line at a time: good for big files
        print(line.strip())
```

| Mode | Meaning |
|---|---|
| `r` | read (default); error if the file is missing |
| `w` | write; **erases** existing content |
| `a` | append to the end |
| `x` | create; error if the file exists |
| `b` | binary, e.g. `rb`, `wb` for images |
| `+` | read and write, e.g. `r+` |

Always use **`with`** so the file is closed even if an error occurs. For JSON use the `json` module; for CSV use `csv` or pandas.

# Coding and output questions

## Predict the output: common Python tricks
@difficulty: medium
@tags: python, output
@frequency: high

```python
print(0.1 + 0.2 == 0.3)     # False: floating-point rounding (0.30000000000000004)
print(round(2.5), round(3.5))   # 2 4: banker's rounding (to the nearest even number)
print(True + True)          # 2: bool is a subclass of int
print("5" * 3)              # 555
print([1, 2] * 2)           # [1, 2, 1, 2]
print(bool([]), bool([0]))  # False True: empty collections are falsy
print(7 // 2, -7 // 2)      # 3 -4: floor division rounds DOWN, not toward zero
print(-7 % 3)               # 2: the result takes the sign of the divisor
x = [1, 2, 3]
print(x[10:])               # []: slicing out of range doesn't raise an error
```

Use `math.isclose(a, b)` to compare floats.

**Falsy values:** `None`, `False`, `0`, `0.0`, `""`, `[]`, `()`, `{}`, `set()`, `range(0)`. Everything else is truthy.

## Write a function to check if a string is a palindrome and count character frequencies.
@difficulty: easy
@tags: python, coding
@frequency: high

```python
from collections import Counter

def is_palindrome(s):
    cleaned = [c.lower() for c in s if c.isalnum()]
    return cleaned == cleaned[::-1]

def char_frequency(s):
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    return freq

is_palindrome("A man, a plan, a canal: Panama")   # True
char_frequency("hello")      # {'h': 1, 'e': 1, 'l': 2, 'o': 1}
Counter("hello").most_common(1)   # [('l', 2)]
```

**Two-pointer palindrome check** (O(1) extra space):

```python
def is_palindrome_2p(s):
    i, j = 0, len(s) - 1
    while i < j:
        if not s[i].isalnum():
            i += 1
        elif not s[j].isalnum():
            j -= 1
        else:
            if s[i].lower() != s[j].lower():
                return False
            i += 1
            j -= 1
    return True
```

## Write a function to find the second largest number and remove duplicates while keeping order.
@difficulty: easy
@tags: python, coding
@frequency: high

```python
def second_largest(nums):
    first = second = float("-inf")
    for n in nums:
        if n > first:
            second = first
            first = n
        elif first > n > second:
            second = n
    return None if second == float("-inf") else second

def dedupe_keep_order(items):
    seen = set()
    out = []
    for x in items:
        if x not in seen:
            seen.add(x)
            out.append(x)
    return out

second_largest([4, 1, 7, 7, 3])      # 4
dedupe_keep_order([3, 1, 3, 2, 1])   # [3, 1, 2]
```

- Both are **O(n)**.
- `sorted(set(nums))[-2]` also finds the second largest, but in O(n log n).
- `list(dict.fromkeys(items))` is a one-line way to remove duplicates while keeping order.

## Write a memoised Fibonacci and explain `lru_cache`.
@difficulty: medium
@tags: python, coding, decorators
@frequency: medium

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

fib(100)     # instant: each value is computed once

def fib_iter(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

- Plain recursion is **O(2ⁿ)**: `fib(40)` takes seconds.
- With **`@lru_cache`**, each `fib(k)` is stored after its first call, so the whole thing becomes **O(n)**.
- **`lru_cache`** stores results keyed by the arguments (which must be **hashable**); `maxsize` limits it, removing the least recently used entries first. `@functools.cache` (3.9+) is the unlimited version.
- The **iterative** version is O(n) time, O(1) space, with no recursion limit (Python's default is about 1000 levels deep).

# Python for data and ML

## NumPy array vs Python list?
@difficulty: easy
@tags: python, numpy, data
@frequency: high
@important: true

| Python list | NumPy array |
|---|---|
| Can hold **mixed types** | **One type** (`dtype`) for all items |
| Stores pointers to separate objects | Stores raw values in **one contiguous block** of memory |
| Loops run in Python, so slow | **Vectorised** operations run in C, often **10–100× faster** |
| `[1, 2] * 2` → `[1, 2, 1, 2]` | `np.array([1, 2]) * 2` → `[2, 4]` (element-wise) |
| No built-in maths | Linear algebra, statistics, **broadcasting** |

```python
import numpy as np
a = np.array([[1, 2], [3, 4]])
a.shape          # (2, 2)
a * 10           # every element × 10
a @ a            # matrix multiplication
a.mean(axis=0)   # column means: [2., 3.]
```

**Broadcasting:** NumPy stretches smaller arrays to match bigger ones, e.g. adding a row vector to every row of a matrix, without copying data.

## What are the basics of pandas: Series, DataFrame, loc vs iloc, groupby?
@difficulty: medium
@tags: python, pandas, data
@frequency: high
@important: true

- **Series:** a 1-D labelled array (one column).
- **DataFrame:** a 2-D table of columns, each column a Series.

```python
import pandas as pd
df = pd.DataFrame({"name": ["A", "B", "C"], "dept": ["CS", "EE", "CS"], "marks": [82, 67, 91]})

df.head()                         # first rows
df.info(); df.describe()          # types and summary statistics
df[df["marks"] > 70]              # filter rows
df.loc[0, "name"]                 # by LABEL: row label 0, column "name"
df.iloc[0, 0]                     # by POSITION: first row, first column
df.groupby("dept")["marks"].mean()   # average per department
df.sort_values("marks", ascending=False)
df.isna().sum(); df.fillna(0); df.dropna()   # missing values
pd.merge(df, other, on="dept", how="left")   # SQL-style join
```

**`loc` vs `iloc`:**

- **`loc`** uses **labels**, and its slices **include** the end: `df.loc[0:2]` gives rows 0, 1 and 2.
- **`iloc`** uses **integer positions**, and its slices **exclude** the end like normal Python: `df.iloc[0:2]` gives rows 0 and 1.

**Performance tip:** use vectorised column operations (`df["a"] * 2`) instead of looping over rows with `iterrows()`.
