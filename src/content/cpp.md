<!--
C++ interview questions, following the GeeksforGeeks "C++ Interview Questions" list
(https://www.geeksforgeeks.org/cpp/cpp-interview-questions/) for which questions to cover.
Answers are my own notes.
-->

# Freshers

## What is C++?
@difficulty: easy
@tags: basics
@frequency: medium

A general-purpose, compiled language built by Bjarne Stroustrup as "C with classes". It keeps C's speed and low-level control and adds:

- classes and objects (OOP)
- templates (generic programming) and the STL
- references, function and operator overloading
- exceptions, RAII and smart pointers
- modern features: `auto`, lambdas, move semantics, threads

Used for game engines, browsers, databases, trading systems and competitive programming.

## What are the different data types present in C++?
@difficulty: easy
@tags: basics, data-types
@frequency: medium

- **Primitive / built-in:** `int`, `char`, `bool`, `float`, `double`, `void`, `wchar_t`, plus modifiers `short`, `long`, `signed`, `unsigned`.
- **Derived:** arrays, pointers, references, functions.
- **User-defined:** `class`, `struct`, `union`, `enum` / `enum class`, `typedef` / `using` aliases.

Sizes depend on the platform; typically `int` is 4 bytes and `double` is 8.

## Define token in C++
@difficulty: easy
@tags: basics
@frequency: low

A token is the smallest meaningful unit the compiler sees. The kinds are:

- **Keywords:** `int`, `class`, `return`
- **Identifiers:** names you choose (`sum`, `Student`)
- **Constants / literals:** `10`, `3.14`, `'a'`, `"hi"`
- **Operators:** `+`, `==`, `<<`
- **Punctuators / separators:** `;`, `{}`, `()`, `,`

## Define 'std'?
@difficulty: easy
@tags: basics, namespace
@frequency: low

`std` is the namespace that holds the whole C++ standard library: `cout`, `string`, `vector`, `sort` and so on. You write `std::cout`, or bring names in with `using`.

`using namespace std;` is fine in small programs and competitive code, but avoid it in header files because it pulls every std name into every file that includes the header.

## What is a namespace in C++?
@difficulty: easy
@tags: basics, namespace
@frequency: medium

A named scope that groups identifiers so names from different libraries don't clash.

```cpp
namespace math { int add(int a, int b) { return a + b; } }
namespace str  { int add(int a, int b) { return a * 10 + b; } }

math::add(2, 3);   // 5
str::add(2, 3);    // 23
```

You can access members with `::`, a `using` declaration (`using math::add;`) or a `using` directive (`using namespace math;`).

## What is the difference between C and C++?
@difficulty: easy
@tags: basics, c-vs-cpp
@frequency: high
@important: true

| C | C++ |
|---|---|
| Procedural | Multi-paradigm: procedural + OOP + generic |
| No classes, inheritance or polymorphism | Has all of them |
| No function or operator overloading | Supports both |
| `malloc` / `free` | `new` / `delete` (and `malloc` still works) |
| No references | References |
| No namespaces | Namespaces |
| Error codes only | Exceptions |
| `stdio.h` (`printf` / `scanf`) | `iostream` (`cout` / `cin`) |
| Small standard library | STL: containers, algorithms, iterators |

C++ is almost a superset of C, so most C code compiles as C++.

## What is the function of the keyword "Auto"?
@difficulty: easy
@tags: modern-cpp, auto
@frequency: medium

Since C++11, `auto` tells the compiler to work out a variable's type from its initializer.

```cpp
auto x = 5;                 // int
auto it = v.begin();        // std::vector<int>::iterator
for (auto& [k, val] : mp)   // structured bindings (C++17)
```

It shortens long iterator and template types. The variable must be initialized. In old C, `auto` meant "automatic storage", which was the default anyway; C++11 replaced that meaning.

## What is the mutable storage class specifier? How is it used?
@difficulty: medium
@tags: const, storage-classes
@frequency: low

`mutable` lets a data member be changed even inside a `const` object or a `const` member function. It is useful for things that aren't part of the object's logical state, like caches, counters or a mutex.

```cpp
class Cache {
    mutable int hits = 0;
public:
    int get() const { ++hits; return 42; }   // allowed because hits is mutable
};
```

## When is the void return type used?
@difficulty: easy
@tags: functions
@frequency: low

When a function does its job but has no value to give back, like printing, modifying something through a reference, or updating member state.

```cpp
void printArr(const vector<int>& v) { for (int x : v) cout << x << ' '; }
```

You can still use a bare `return;` to exit early. `void*` is different: it is a generic pointer.

## What are classes and objects in C++?
@difficulty: easy
@tags: oops, class
@frequency: high
@important: true

- A **class** is a blueprint: a user-defined type that bundles data members and member functions.
- An **object** is an instance of a class. It occupies memory and holds its own copy of the data members.

```cpp
class Car {
public:
    string brand; int speed;
    void drive() { cout << brand << " at " << speed; }
};
Car c{"Tata", 80};   // c is an object
c.drive();
```

## What is a block scope variable?
@difficulty: easy
@tags: scope
@frequency: low

A variable declared inside a pair of braces `{ }`: a function body, loop, `if` or a plain block. It exists only from its declaration to the closing brace, and it hides any outer variable with the same name.

```cpp
int x = 1;
{
    int x = 2;      // block scope, shadows the outer x
    cout << x;      // 2
}
cout << x;          // 1
```

## What is the Difference Between a struct and a class in C++?
@difficulty: easy
@tags: oops, class, struct
@frequency: high
@important: true

In C++ they are almost the same: both can have functions, constructors, inheritance and access specifiers. The only differences are the defaults:

| | struct | class |
|---|---|---|
| Default member access | public | private |
| Default inheritance | public | private |

By convention, `struct` is used for plain data holders and `class` for types with invariants and behaviour.

## What are the various OOPs concepts in C++?
@difficulty: easy
@tags: oops
@frequency: high
@important: true

- **Class and object:** blueprint and instance.
- **Encapsulation:** data and methods kept together, internals hidden with `private` / `protected`.
- **Abstraction:** show only what the user needs, through abstract classes and pure virtual functions.
- **Inheritance:** a derived class reuses and extends a base class.
- **Polymorphism:** one interface, many forms. Compile time through overloading and templates, run time through virtual functions.

Supporting ideas: dynamic binding and message passing (objects calling each other's methods).

## What is the Difference Between an Array and a Linked List?
@difficulty: easy
@tags: data-structures
@frequency: low

| Array | Linked list |
|---|---|
| Contiguous memory | Nodes scattered, linked by pointers |
| Fixed size (static) or resized by copying (`vector`) | Grows one node at a time |
| O(1) random access `a[i]` | O(n) access, must walk from the head |
| Insert / delete in the middle O(n) (shifting) | O(1) once you have the node |
| Cache-friendly | Poor cache locality, extra pointer memory |

## What is a Storage Class in C++? Name Some Common Storage Classes.
@difficulty: medium
@tags: storage-classes
@frequency: medium

A storage class decides a variable's **lifetime**, **scope** and **linkage**.

- **auto** (old meaning): default for locals. Modern `auto` is type deduction instead.
- **register:** a hint to keep the variable in a CPU register. Deprecated and removed in C++17.
- **static:** lives for the whole program. Inside a function it keeps its value between calls; at file level it limits visibility to that file.
- **extern:** declares a variable that is defined in another file.
- **mutable:** a member that can change inside a `const` object.
- **thread_local:** each thread gets its own copy.

## Differentiate between virtual functions and pure virtual functions?
@difficulty: medium
@tags: oops, virtual, polymorphism
@frequency: high
@important: true

| Virtual function | Pure virtual function |
|---|---|
| Has a body in the base class | No body: `= 0` |
| Derived classes **may** override it | Derived classes **must** override it, or they stay abstract |
| Base class can be instantiated | Base class becomes abstract and cannot be instantiated |

```cpp
class Shape {
public:
    virtual void name() { cout << "shape"; }   // virtual
    virtual double area() = 0;                  // pure virtual
    virtual ~Shape() = default;
};
```

## What is Function Overriding in C++?
@difficulty: easy
@tags: oops, polymorphism
@frequency: high
@important: true

A derived class gives its own version of a base class function with the **same name, parameters and return type**. If the base function is `virtual`, the version that runs is chosen at run time from the actual object type.

```cpp
struct Animal { virtual void speak() { cout << "..."; } virtual ~Animal() = default; };
struct Dog : Animal { void speak() override { cout << "Woof"; } };

Animal* a = new Dog();
a->speak();   // Woof
```

Write `override` so the compiler catches signature mistakes.

## What is inheritance in C++?
@difficulty: easy
@tags: oops, inheritance
@frequency: medium

A derived class acquires the members of a base class and can add or change behaviour. It models an "is-a" relationship and lets you reuse code.

```cpp
class Vehicle { public: int wheels; };
class Bike : public Vehicle { public: bool kickStart; };
```

Types: single, multiple, multilevel, hierarchical and hybrid. The access mode (`public`, `protected`, `private`) decides how base members appear in the derived class.

## What is encapsulation in C++?
@difficulty: easy
@tags: oops, encapsulation
@frequency: medium

Keeping data and the functions that work on it together in one class, and hiding the data behind `private` so outsiders change it only through controlled methods.

```cpp
class Account {
    double balance = 0;             // hidden
public:
    void deposit(double x) { if (x > 0) balance += x; }   // validation
    double getBalance() const { return balance; }
};
```

The benefit: the class can protect its own rules (no negative deposit) and you can change internals without breaking callers.

## What is polymorphism in C++?
@difficulty: easy
@tags: oops, polymorphism
@frequency: high
@important: true

"Many forms": the same name or interface behaves differently depending on the type it is used with. For example, `shape->draw()` draws a circle for a `Circle` and a square for a `Square`, and `+` adds numbers but joins strings.

## What are the different types of polymorphism in C++?
@difficulty: medium
@tags: oops, polymorphism
@frequency: medium

1. **Compile-time (static):** decided by the compiler.
   - function overloading
   - operator overloading
   - templates
2. **Run-time (dynamic):** decided while the program runs.
   - virtual functions called through a base pointer or reference (function overriding)

## Explain the differences between Compile-Time Polymorphism and Run-Time Polymorphism.
@difficulty: medium
@tags: oops, polymorphism
@frequency: high
@important: true

| Compile-time | Run-time |
|---|---|
| Resolved by the compiler (early / static binding) | Resolved while running (late / dynamic binding) |
| Overloading, operator overloading, templates | Virtual functions + overriding |
| No lookup cost, can be inlined | Small cost: a vtable lookup per call |
| Less flexible | Works with objects whose type is only known at run time |

## What is an abstract class and when do you use it?
@difficulty: medium
@tags: oops, abstraction
@frequency: high
@important: true

A class with at least one pure virtual function (`= 0`). You can't create objects of it, only pointers and references.

Use it when you want to define a common interface and force every subclass to implement it, while possibly sharing some code.

```cpp
class Payment {
public:
    virtual void pay(double amt) = 0;
    void log() { cout << "paid\n"; }      // shared code
    virtual ~Payment() = default;
};
class Upi : public Payment { public: void pay(double a) override { /*...*/ } };
```

## Explain the constructor in C++.
@difficulty: easy
@tags: oops, constructor
@frequency: high
@important: true

A special member function that runs automatically when an object is created. It has the class's name, no return type, and sets up the object.

Types:

- **Default:** no arguments.
- **Parameterized:** takes arguments.
- **Copy:** `T(const T&)`, builds from another object.
- **Move (C++11):** `T(T&&)`, steals resources from a temporary.
- **Delegating:** one constructor calls another.

Prefer member initializer lists: `Point(int x, int y) : x(x), y(y) {}`. If you write no constructor, the compiler generates a default one.

## What is a destructor in C++?
@difficulty: easy
@tags: oops, destructor
@frequency: high
@important: true

A special member `~ClassName()` that runs automatically when an object goes out of scope or is `delete`d. It frees resources the object owns: memory, files, locks.

- No arguments, no return type, can't be overloaded (one per class).
- Objects are destroyed in reverse order of construction.
- This is the basis of **RAII**: resources are released automatically when the owner dies.

## What is a virtual destructor in C++?
@difficulty: medium
@tags: oops, destructor, virtual
@frequency: high
@important: true

A base class destructor marked `virtual`. If you `delete` a derived object through a base pointer and the destructor is **not** virtual, only the base part is destroyed: the behaviour is undefined and the derived resources leak.

```cpp
struct Base { virtual ~Base() { cout << "Base "; } };
struct Derived : Base { ~Derived() { cout << "Derived "; } };

Base* p = new Derived();
delete p;   // "Derived Base", correct because ~Base is virtual
```

Rule: any class meant to be used polymorphically should have a virtual destructor.

# Intermediate

## What are references in C++?
@difficulty: easy
@tags: references
@frequency: medium

A reference is another name (alias) for an existing variable. It must be initialized when declared and can never be made to refer to something else.

```cpp
int a = 10;
int& r = a;
r = 20;          // a is now 20
```

Common uses: pass large objects without copying (`const string&`), let a function modify its argument, and return elements from containers (`v[i]`).

## What is the Difference Between a Reference and Pointer in C++?
@difficulty: medium
@tags: references, pointers
@frequency: high
@important: true

| Reference | Pointer |
|---|---|
| Alias for an existing object | Variable holding an address |
| Must be initialized | Can be left uninitialized or `nullptr` |
| Can't be reseated | Can point somewhere else later |
| No null reference | Can be null |
| Used directly (`r = 5`) | Needs `*` and `->` |
| No reference arithmetic | Pointer arithmetic allowed |
| No reference to a reference | Pointer to pointer allowed |

Use a reference when something must always exist; use a pointer when it is optional or needs to change.

## What are void pointers?
@difficulty: medium
@tags: pointers
@frequency: medium

A `void*` is a generic pointer that can hold the address of any data type. It can't be dereferenced or used in arithmetic until you cast it to a real type.

```cpp
int x = 5;
void* p = &x;
cout << *static_cast<int*>(p);   // 5
```

Seen in `malloc`, `memcpy` and C-style callbacks. In modern C++, templates or `std::any` are usually safer.

## What do you mean by Call by Value and Call by Reference?
@difficulty: easy
@tags: functions, references
@frequency: high
@important: true

- **Call by value:** the function gets a copy. Changes inside don't affect the caller.
- **Call by reference:** the function gets an alias (`T&`) or a pointer, so changes affect the caller's variable. It also avoids copying big objects.

```cpp
void byVal(int x) { x = 100; }
void byRef(int& x) { x = 100; }

int a = 1;
byVal(a);   // a is still 1
byRef(a);   // a is now 100
```

For large read-only arguments, use `const T&`.

## Which operations are allowed on pointers in C++?
@difficulty: medium
@tags: pointers
@frequency: medium

- Dereference: `*p`, member access: `p->x`
- Add or subtract an integer: `p + 1` moves by `sizeof(*p)` bytes
- Increment / decrement: `p++`, `--p`
- Subtract two pointers into the same array: gives the number of elements between them
- Compare: `==`, `!=`, `<`, `>` (ordering is meaningful within one array)
- Assign, and compare or assign with `nullptr`

Not allowed: adding two pointers, multiplying or dividing pointers, arithmetic on `void*`.

## How is new different from malloc() in C++?
@difficulty: medium
@tags: memory
@frequency: high
@important: true

| `new` | `malloc()` |
|---|---|
| Operator | Library function |
| Calls the constructor | Just raw bytes, no constructor |
| Returns the correct type | Returns `void*`, needs a cast |
| Size worked out from the type | You pass the size in bytes |
| Throws `std::bad_alloc` on failure | Returns `NULL` |
| Freed with `delete` (runs the destructor) | Freed with `free` |
| Can be overloaded | Can't be |

Never mix them: memory from `new` must go to `delete`, memory from `malloc` to `free`.

## What is the purpose of the `delete` operator in C++?
@difficulty: easy
@tags: memory
@frequency: medium

`delete` destroys an object created with `new`: it first calls the destructor, then returns the memory to the heap.

```cpp
Student* s = new Student("Asha");
delete s;     // ~Student() runs, memory freed
s = nullptr;  // avoid a dangling pointer
```

Deleting `nullptr` is safe. Deleting the same pointer twice is undefined behaviour. In modern code, smart pointers call `delete` for you.

## How is `delete[]` different from `delete` in C++?
@difficulty: medium
@tags: memory
@frequency: high
@important: true

- `delete p` frees a single object made by `new T`.
- `delete[] p` frees an array made by `new T[n]` and calls the destructor for **every** element.

```cpp
int* one = new int(5);    delete one;
int* arr = new int[10];   delete[] arr;
```

Using the wrong form is undefined behaviour: destructors may not run for the other elements, or the heap can get corrupted. Use `std::vector` and you never have to think about it.

## What is the difference between shallow copy and deep copy?
@difficulty: medium
@tags: oops, copy-constructor, memory
@frequency: high
@important: true

- **Shallow copy:** copies member values as they are. If a member is a pointer, both objects now point to the **same** memory. Deleting one leaves the other dangling, and you get a double free. The compiler's default copy constructor does this.
- **Deep copy:** allocates new memory and copies the pointed-to data, so each object owns its own copy.

```cpp
class Buf {
    int* data; int n;
public:
    Buf(int n) : data(new int[n]), n(n) {}
    Buf(const Buf& o) : data(new int[o.n]), n(o.n) {   // deep copy
        copy(o.data, o.data + n, data);
    }
    ~Buf() { delete[] data; }
};
```

Rule of three: if you need a custom destructor, you usually need a custom copy constructor and copy assignment too. Better still, use `vector` or smart pointers.

## What are the static data members and static member functions?
@difficulty: medium
@tags: oops, static
@frequency: high
@important: true

- A **static data member** belongs to the class, not to any object: there is one copy shared by all objects. It must be defined outside the class (or be `inline static` in C++17).
- A **static member function** can be called without an object (`Counter::count()`). It has no `this` pointer, so it can only touch static members directly.

```cpp
class Counter {
    static int made;
public:
    Counter() { ++made; }
    static int count() { return made; }
};
int Counter::made = 0;
```

## What is the difference between const and #define?
@difficulty: easy
@tags: const, preprocessor
@frequency: medium

| `const` | `#define` |
|---|---|
| Handled by the compiler | Text replacement by the preprocessor |
| Has a type, so it is type-checked | No type |
| Follows scope (block, class, namespace) | Global from the point it's defined |
| Visible in the debugger | Gone before compilation |
| Can be `constexpr` for compile-time values | Can also make function-like macros |

In C++, prefer `const` / `constexpr` (and `inline` functions over macros).

## What is virtual inheritance?
@difficulty: hard
@tags: oops, inheritance, diamond
@frequency: high
@important: true

It solves the **diamond problem**. When `B` and `C` both inherit from `A`, and `D` inherits from both, `D` normally gets **two** copies of `A`, and `d.x` is ambiguous. Declaring the inheritance `virtual` keeps one shared `A` subobject.

```cpp
struct A { int x; };
struct B : virtual A {};
struct C : virtual A {};
struct D : B, C {};      // one A, so d.x works
```

The most-derived class (`D`) is responsible for constructing the virtual base.

## When should multiple inheritance be used in C++?
@difficulty: medium
@tags: oops, inheritance
@frequency: low

Use it sparingly, mostly for combining **interfaces**: abstract classes with only pure virtual functions, like `class Robot : public Movable, public Chargeable`. That gives Java-style "implements many interfaces" without the problems.

Inheriting state from several concrete classes brings ambiguous names and the diamond problem. Often composition (holding objects as members) is the cleaner choice.

## Can we call a virtual function from a constructor?
@difficulty: hard
@tags: oops, virtual, constructor
@frequency: medium

Yes, it compiles, but it **won't** dispatch to the derived class. While the base constructor runs, the derived part doesn't exist yet, so the object is treated as the base type and the base version is called. The same happens in destructors.

```cpp
struct Base {
    Base() { hello(); }                // calls Base::hello
    virtual void hello() { cout << "Base"; }
};
struct Derived : Base { void hello() override { cout << "Derived"; } };
Derived d;   // prints "Base"
```

Calling a **pure** virtual function this way is undefined behaviour (often a crash).

## Can a class have multiple destructors in C++? Why or why not?
@difficulty: easy
@tags: oops, destructor
@frequency: medium

No. A destructor takes no arguments, so there is nothing to overload on, and the compiler calls it automatically without any way of choosing between versions. Each class has exactly one destructor.

## What is the difference between Function Overloading and Operator Overloading?
@difficulty: easy
@tags: oops, polymorphism, overloading
@frequency: high
@important: true

- **Function overloading:** several functions share a name but differ in parameter types or count. The compiler picks one from the arguments: `add(int, int)` and `add(double, double)`.
- **Operator overloading:** you define what an operator means for your own type.

```cpp
struct Vec { int x, y;
    Vec operator+(const Vec& o) const { return {x + o.x, y + o.y}; }
};
Vec c = a + b;
```

Both are compile-time polymorphism. Some operators can't be overloaded: `::`, `.`, `.*`, `?:`, `sizeof`.

## Discuss the difference between prefix and postfix?
@difficulty: easy
@tags: operators
@frequency: medium

- **Prefix `++i`:** increments first, then gives the new value.
- **Postfix `i++`:** gives the old value, then increments.

```cpp
int i = 5;
int a = ++i;   // a = 6, i = 6
int b = i++;   // b = 6, i = 7
```

For class types like iterators, prefix is a little cheaper because postfix has to make a copy of the old value. When overloading, postfix takes a dummy `int` parameter: `T operator++(int)`.

## What is the scope resolution operator (::) in C++, and where is it used?
@difficulty: easy
@tags: basics, operators
@frequency: medium

`::` says which scope a name belongs to. Uses:

- Access a global variable hidden by a local: `::x`
- Define a member function outside the class: `void Car::drive() { }`
- Namespace members: `std::cout`
- Static members: `Counter::count()`
- A specific base class version: `Base::show()`, which also resolves ambiguity in multiple inheritance
- Nested types: `vector<int>::iterator`

## What are the C++ access modifiers?
@difficulty: easy
@tags: oops, access-modifiers
@frequency: high
@important: true

| Modifier | Same class | Derived class | Outside |
|---|---|---|---|
| `public` | yes | yes | yes |
| `protected` | yes | yes | no |
| `private` | yes | no | no |

Class members are `private` by default; struct members are `public`. `friend` functions and classes can bypass these rules.

## What are friend classes and friend functions in C++?
@difficulty: medium
@tags: oops, friend
@frequency: high
@important: true

A class can declare a function or another class as its `friend`, which lets it access the class's private and protected members.

```cpp
class Box {
    int w = 5;
    friend void show(const Box& b);   // friend function
    friend class Inspector;           // friend class
};
void show(const Box& b) { cout << b.w; }
```

Friendship is granted, not taken, and is not inherited or transitive. A common use is overloading `operator<<` for printing.

## Can a C++ program be compiled without a main() function?
@difficulty: medium
@tags: basics
@frequency: medium

It can **compile**, for example into an object file or a library, because `main` is only needed when **linking** an executable. Without it the linker reports "undefined reference to main".

Tricks like a macro that expands to `main`, or a startup-code entry point other than `main`, technically avoid writing the word but still produce a `main` or bypass the standard. A normal standard program needs `main`.

## Define inline function. Can we have a recursive inline function in C++?
@difficulty: medium
@tags: functions, inline
@frequency: high
@important: true

`inline` asks the compiler to replace a call with the function body to avoid call overhead. It suits small functions that are called often. It is a **hint**: the compiler may ignore it, and modern compilers decide on their own. Today `inline` mostly means "may be defined in several files", which is why functions defined in headers use it.

Recursive inline: you can write `inline` on a recursive function and it compiles, but the compiler can't expand infinite recursion. It usually treats the function as normal, or inlines only a few levels.

## What is STL?
@difficulty: easy
@tags: stl
@frequency: high
@important: true

The Standard Template Library: a set of generic, ready-made tools built with templates. It has four parts:

- **Containers:** `vector`, `list`, `deque`, `set`, `map`, `unordered_map`, `stack`, `queue`, `priority_queue`
- **Algorithms:** `sort`, `find`, `binary_search`, `reverse`, `accumulate`, `lower_bound`
- **Iterators:** connect algorithms to containers
- **Functors / function objects:** like `greater<int>()`, and lambdas

It means you don't rewrite data structures and they are well tested and fast.

## What are STL containers? Explain different types with examples.
@difficulty: medium
@tags: stl, containers
@frequency: high
@important: true

- **Sequence containers** keep insertion order:
  - `vector`: dynamic array, fast access and `push_back`
  - `deque`: fast insert and remove at both ends
  - `list`: doubly linked list, fast insert anywhere
  - `array`: fixed-size array
- **Associative containers** are sorted, built on red-black trees, O(log n):
  - `set`, `multiset`, `map`, `multimap`
- **Unordered containers** are hash tables, O(1) on average:
  - `unordered_set`, `unordered_map` (and multi versions)
- **Container adapters** are restricted interfaces on top of others:
  - `stack` (LIFO), `queue` (FIFO), `priority_queue` (a heap, max by default)

```cpp
priority_queue<int, vector<int>, greater<int>> minHeap;
```

## What are iterators in STL? Describe types of iterators with examples.
@difficulty: medium
@tags: stl, iterators
@frequency: medium

An iterator is an object that points to an element in a container and moves through it, like a generalized pointer. Algorithms work on iterator ranges such as `begin()` to `end()`.

Categories, weakest to strongest:

- **Input:** read once, move forward (reading a stream)
- **Output:** write once, move forward (`back_inserter`)
- **Forward:** read and write, forward only (`forward_list`, `unordered_map`)
- **Bidirectional:** forward and back (`list`, `set`, `map`)
- **Random access:** jump with `it + n`, compare with `<` (`vector`, `deque`, `array`). C++20 adds contiguous iterators.

```cpp
for (auto it = v.begin(); it != v.end(); ++it) cout << *it;
sort(v.begin(), v.end());   // needs random access iterators
```

## What are lambda expressions in C++? How do they relate to STL?
@difficulty: medium
@tags: modern-cpp, lambda, stl
@frequency: medium

A lambda is an unnamed function written inline: `[capture](params) { body }`.

- The capture list says what outside variables it can use: `[x]` by value, `[&x]` by reference, `[=]` all by value, `[&]` all by reference.

They are perfect for STL algorithms that take a function:

```cpp
sort(v.begin(), v.end(), [](int a, int b) { return a > b; });      // descending
int k = 3;
int cnt = count_if(v.begin(), v.end(), [k](int x) { return x > k; });
```

## What happens if you insert a duplicate key in std::set or std::map? How do you detect insertion success?
@difficulty: medium
@tags: stl, set, map
@frequency: medium

Nothing is inserted: the existing element stays and isn't changed. `insert` returns a `pair<iterator, bool>`: the iterator points to the element with that key, and the bool says whether insertion happened.

```cpp
map<string, int> m;
auto [it, ok] = m.insert({"a", 1});   // ok = true
auto res = m.insert({"a", 99});       // res.second = false, m["a"] is still 1
```

Note that `m["a"] = 99` **does** overwrite. To keep duplicates, use `multiset` or `multimap`.

## Can a function template throw exceptions?
@difficulty: medium
@tags: templates, exceptions
@frequency: low

Yes. A function template is just a recipe for functions, and the functions made from it can throw like any other function. The type used can also affect it: copying a `T` inside the template may throw if `T`'s copy constructor throws.

```cpp
template <typename T>
T safeDiv(T a, T b) {
    if (b == T{}) throw invalid_argument("divide by zero");
    return a / b;
}
```

You can mark it `noexcept` (or conditionally `noexcept(...)`) if it promises not to throw.

## What is an Overflow Error?
@difficulty: easy
@tags: basics, overflow
@frequency: low

It happens when a result is too big (or too small) for the type holding it.

- **Signed integer overflow** is undefined behaviour in C++: `INT_MAX + 1` can wrap or misbehave.
- **Unsigned overflow** is well-defined and wraps around modulo 2^n.
- **Floating point** overflow gives `inf`.
- **Stack overflow** is a different thing: too-deep recursion uses up the stack.

Avoid it by using wider types (`long long`), checking before you calculate, or the classic `mid = lo + (hi - lo) / 2`.

# Expert

## What is the difference between an error and an exception?
@difficulty: easy
@tags: exceptions
@frequency: low

- An **error** is a problem the program usually can't or shouldn't recover from: compile errors, running out of memory, stack overflow, hardware faults or logic bugs.
- An **exception** is an unusual condition at run time that the program can catch and handle with `try` / `catch`: a file not found, bad input, division by zero checked in code.

In C++ both can show up as `std::exception` subclasses (like `bad_alloc`), but the idea is that exceptions are meant to be handled.

## What is an exception in C++?
@difficulty: easy
@tags: exceptions
@frequency: medium

An object that is thrown to signal that something went wrong at run time. Control leaves the normal flow and jumps to the nearest matching `catch` block.

```cpp
try {
    if (age < 0) throw invalid_argument("age can't be negative");
} catch (const invalid_argument& e) {
    cout << e.what();
}
```

Standard ones derive from `std::exception`: `runtime_error`, `logic_error`, `out_of_range`, `bad_alloc`.

## What is the difference between throw, try, and catch in C++?
@difficulty: easy
@tags: exceptions
@frequency: medium

- **`try`** wraps code that might throw.
- **`throw`** raises an exception object.
- **`catch`** handles exceptions of a matching type after a `try`. `catch (...)` catches anything.

```cpp
try { riskyWork(); }
catch (const out_of_range& e) { /* specific */ }
catch (const exception& e)    { /* general */ }
catch (...)                   { /* anything else */ }
```

Catch by `const&` to avoid copies and slicing, and put the more specific handlers first.

## What is exception propagation in C++?
@difficulty: medium
@tags: exceptions
@frequency: low

If a function throws and doesn't catch the exception itself, it travels up the call stack to the caller, then to the caller's caller, until some function has a matching `catch`. Each function it leaves is exited early, with its local objects destroyed. If nothing catches it, `std::terminate` ends the program.

```cpp
void c() { throw runtime_error("boom"); }
void b() { c(); }               // doesn't catch, passes it up
int main() { try { b(); } catch (exception& e) { cout << e.what(); } }
```

## What is stack unwinding in exception handling? Explain its role.
@difficulty: medium
@tags: exceptions, raii
@frequency: medium

When an exception propagates, the runtime leaves each stack frame between the `throw` and the `catch`, and calls the **destructors of all local objects** in those frames. That is stack unwinding.

Its role: it is why **RAII** works. Smart pointers, `lock_guard` and file streams release their resources even when an exception jumps out. Raw `new` without a matching `delete` would leak, which is one more reason to use smart pointers. Never let a destructor throw during unwinding: that calls `terminate`.

## What is the difference between throw and throws?
@difficulty: easy
@tags: exceptions, java-vs-cpp
@frequency: low

C++ has only `throw`, which raises an exception. `throws` is a **Java** keyword written in a method signature to declare which checked exceptions it may throw.

Old C++ had dynamic exception specifications, `void f() throw(int)`, which were deprecated and later removed. Modern C++ uses `noexcept` instead to say a function won't throw.

## What is the use of noexcept in C++ exception handling?
@difficulty: medium
@tags: exceptions, modern-cpp
@frequency: medium

`noexcept` promises that a function won't throw. If it throws anyway, `std::terminate` is called.

Why it matters:

- The compiler can generate faster code.
- `std::vector` uses an element's **move** constructor when growing only if that constructor is `noexcept`; otherwise it copies to stay safe. So mark move constructors `noexcept`.
- Destructors are `noexcept` by default.
- `noexcept(expr)` can also be used as an operator to check at compile time whether an expression can throw.

## How do you create a custom exception in C++? Give an example.
@difficulty: medium
@tags: exceptions
@frequency: low

Derive from `std::exception` (or something more specific like `runtime_error`) and override `what()`, or just pass a message to the base constructor.

```cpp
class InsufficientFunds : public std::runtime_error {
public:
    explicit InsufficientFunds(double need)
        : runtime_error("need " + to_string(need) + " more") {}
};

try { throw InsufficientFunds(250); }
catch (const InsufficientFunds& e) { cout << e.what(); }
```

## What are nested exceptions in C++, and how can they be implemented?
@difficulty: hard
@tags: exceptions
@frequency: low

A nested exception keeps the original exception inside a new, higher-level one, so you don't lose the root cause. C++11 has `std::throw_with_nested` and `std::rethrow_if_nested`.

```cpp
void load() {
    try { openFile(); }
    catch (...) { throw_with_nested(runtime_error("load failed")); }
}

void print(const exception& e) {
    cout << e.what() << '\n';
    try { rethrow_if_nested(e); } catch (const exception& inner) { print(inner); }
}
```

## What is multithreading in C++?
@difficulty: medium
@tags: concurrency, threads
@frequency: medium

Running several threads of execution at once inside one process. They share the same memory, which makes them fast to communicate but needs synchronization. Since C++11 the standard library supports it:

- `std::thread` to start threads
- `std::mutex`, `lock_guard`, `unique_lock` for mutual exclusion
- `std::condition_variable` for waiting on a condition
- `std::atomic` for lock-free shared variables
- `std::async` and `std::future` for tasks that return results

## What is the difference between a process and a thread?
@difficulty: easy
@tags: concurrency, os
@frequency: high
@important: true

| Process | Thread |
|---|---|
| A running program with its own address space | A path of execution inside a process |
| Memory is not shared with other processes | Shares the process's heap, code and globals; has its own stack and registers |
| Heavy to create and switch | Light to create and switch |
| Talks to others through IPC (pipes, sockets) | Talks through shared memory |
| A crash usually affects only that process | A crash can bring down the whole process |

## How do you create and join a thread in C++?
@difficulty: medium
@tags: concurrency, threads
@frequency: low

```cpp
#include <thread>
void work(int id) { cout << "thread " << id << '\n'; }

int main() {
    std::thread t1(work, 1);
    std::thread t2([] { cout << "lambda thread\n"; });
    t1.join();   // wait for t1 to finish
    t2.join();
}
```

Each thread must be either `join()`ed (wait for it) or `detach()`ed (let it run on its own) before its `std::thread` object is destroyed, or the program calls `terminate`. C++20 `std::jthread` joins automatically.

## What is a race condition, and how can it be prevented?
@difficulty: medium
@tags: concurrency
@frequency: medium

When two or more threads use shared data at the same time and at least one writes, the result depends on timing. Example: two threads each doing `count++` 1000 times can end with less than 2000, because read-modify-write steps interleave.

Prevent it with:

- `std::mutex` with `lock_guard` around the critical section
- `std::atomic<int>` for simple counters
- avoiding shared mutable state: give each thread its own data and combine at the end

```cpp
std::mutex m; int count = 0;
void inc() { std::lock_guard<std::mutex> g(m); ++count; }
```

## What is the difference between a mutex and a semaphore?
@difficulty: medium
@tags: concurrency, os
@frequency: high
@important: true

| Mutex | Semaphore |
|---|---|
| A lock: one thread at a time | A counter: up to N threads at a time |
| Has an owner: only the thread that locked it should unlock it | No owner: any thread can signal it |
| For mutual exclusion around a critical section | For limiting access to a pool of resources, or for signalling between threads |

A binary semaphore (count 1) looks like a mutex but has no ownership. C++20 has `std::counting_semaphore` and `std::binary_semaphore`.

## What is a condition variable, and when should it be used?
@difficulty: hard
@tags: concurrency
@frequency: low

A `std::condition_variable` lets a thread sleep until another thread says that some condition might now be true, instead of busy-waiting. It is always used with a mutex and a condition to check.

```cpp
std::mutex m; std::condition_variable cv; bool ready = false;

// waiting thread
std::unique_lock<std::mutex> lk(m);
cv.wait(lk, [] { return ready; });   // handles spurious wakeups

// notifying thread
{ std::lock_guard<std::mutex> g(m); ready = true; }
cv.notify_one();
```

Use it for producer-consumer queues, thread pools and "wait until the job is done".

## What is a deadlock, and how can it be avoided?
@difficulty: medium
@tags: concurrency, os
@frequency: high
@important: true

Two or more threads each wait for a lock the other holds, so none can continue. Example: thread 1 holds A and wants B; thread 2 holds B and wants A.

It needs all four conditions: mutual exclusion, hold and wait, no preemption, and circular wait.

Avoid it by:

- always taking locks in the same global order
- locking several mutexes together with `std::lock(a, b)` or `std::scoped_lock`
- using `try_lock` with timeouts
- holding locks for as little time as possible and not calling unknown code while holding one

## What are atomic variables, and how do they differ from mutexes?
@difficulty: hard
@tags: concurrency, atomic
@frequency: medium

`std::atomic<T>` makes single operations (load, store, `++`, compare-and-swap) indivisible, usually with one CPU instruction and no lock.

| atomic | mutex |
|---|---|
| Protects one variable and one operation | Protects any block of code over many variables |
| Lock-free for small types, very fast | Can block and put the thread to sleep |
| Can't make several steps atomic together | Can |

Use `atomic` for counters and flags; use a mutex when several values must change together.

## What is false sharing, and how does it affect multithreaded performance?
@difficulty: hard
@tags: concurrency, performance
@frequency: low

CPU caches work in lines, usually 64 bytes. If two threads keep writing **different** variables that happen to be in the **same** cache line, each write invalidates the line in the other core's cache. The line bounces between cores and the program slows down a lot, even though no data is actually shared.

Fix: pad or align the variables onto separate lines, for example `alignas(64)` or `std::hardware_destructive_interference_size`, or give each thread its own local copy and combine at the end.

## What is the producer-consumer problem, and how is it solved in C++?
@difficulty: hard
@tags: concurrency
@frequency: medium

Producers put items into a shared buffer and consumers take them out. Consumers must wait when it's empty, producers must wait when it's full (if it's bounded), and the buffer must not be corrupted.

C++ solution: a queue protected by a mutex, plus condition variables.

```cpp
std::queue<int> q; std::mutex m; std::condition_variable cv;

void produce(int x) {
    { std::lock_guard<std::mutex> g(m); q.push(x); }
    cv.notify_one();
}
int consume() {
    std::unique_lock<std::mutex> lk(m);
    cv.wait(lk, [] { return !q.empty(); });
    int x = q.front(); q.pop();
    return x;
}
```

For a bounded buffer, add a second condition variable for "not full", or use semaphores.

## What is the main use of the keyword "Volatile"?
@difficulty: medium
@tags: volatile
@frequency: low

`volatile` tells the compiler that a variable can change in ways it can't see, so every read and write must really happen and must not be cached in a register or optimized away. Typical uses are hardware registers mapped to memory, variables changed by signal handlers, and `setjmp` / `longjmp`.

It is **not** for thread synchronization in C++: it gives no atomicity or ordering. Use `std::atomic` for that.

## What is the difference between rethrowing an exception and throwing a new exception?
@difficulty: medium
@tags: exceptions
@frequency: low

- **Rethrowing** with a bare `throw;` inside a `catch` sends the **same** exception object onward, keeping its exact type even if you caught it by a base class reference.
- **Throwing a new one**, like `throw e;` or `throw runtime_error(...)`, creates a new object. `throw e;` copies `e` as the caught type, so a derived exception gets **sliced** into the base type.

```cpp
catch (const exception& e) {
    log(e.what());
    throw;                      // rethrow: original type kept
    // throw e;                 // copies and slices to std::exception
}
```

Throw a new exception when you want to change it into a higher-level error, ideally nesting the original.

## What is the try-with-resources statement, and what are its advantages?
@difficulty: medium
@tags: exceptions, raii, java-vs-cpp
@frequency: low

`try-with-resources` is a **Java** feature: resources opened in `try (...)` are closed automatically when the block ends, even if an exception happens.

C++ doesn't need it: **RAII** does the same job. A resource is wrapped in an object whose destructor releases it, and destructors always run when the scope ends.

```cpp
{
    std::ifstream f("data.txt");               // opened
    std::lock_guard<std::mutex> g(m);          // locked
    process(f);
}                                              // closed and unlocked automatically
```

Advantages either way: no leaked files or locks, no `finally` boilerplate, and correct cleanup on every exit path.

# Extra

## How do virtual functions work internally?
@difficulty: medium
@tags: oops, polymorphism, vtable
@frequency: high
@important: true

Each class with virtual functions gets a **vtable**: a table of function pointers. Each object of that class carries a hidden **vptr** pointing to its class's vtable. A call through a base pointer/reference looks up the vtable at runtime → **dynamic dispatch**.

```cpp
struct Base { virtual void hi() { cout << "Base"; } virtual ~Base() = default; };
struct Derived : Base { void hi() override { cout << "Derived"; } };

Base* b = new Derived();
b->hi();   // prints "Derived"
```

## Explain `unique_ptr`, `shared_ptr` and `weak_ptr`.
@difficulty: medium
@tags: smart-pointers, memory, modern-cpp
@frequency: medium

| | Ownership | Copyable | Notes |
|---|---|---|---|
| `unique_ptr` | Single owner | (move only) | Zero overhead; default choice |
| `shared_ptr` | Shared, ref-counted | | Freed when count hits 0 |
| `weak_ptr` | Non-owning | | Observes a `shared_ptr`; breaks reference cycles; use `.lock()` |

Prefer `make_unique` / `make_shared`.

## Difference between `vector`, `list` and `deque`?
@difficulty: easy
@tags: stl
@frequency: medium

- **vector**: contiguous dynamic array; O(1) random access, amortised O(1) push_back, O(n) insert in middle.
- **list**: doubly linked list; O(1) insert/erase anywhere with an iterator, no random access.
- **deque**: chunked array; O(1) push/pop at **both** ends plus random access.

## What is the difference between `map` and `unordered_map`?
@difficulty: easy
@tags: stl
@frequency: high
@important: true

| `map` | `unordered_map` |
|---|---|
| Red-black tree | Hash table |
| Keys sorted | No order |
| O(log n) operations | O(1) average, O(n) worst |
| Needs `operator<` | Needs hash + `operator==` |
