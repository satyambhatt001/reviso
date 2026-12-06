<!--
OOPs interview questions, following the GeeksforGeeks "OOPs Interview Questions" list
(https://www.geeksforgeeks.org/interview-prep/oops-interview-questions/) for which questions to cover.
Answers are my own notes, with C++ and Java examples.
-->

# Basics

## What is the difference between Procedural Programming and OOP?
@difficulty: easy
@tags: basics
@frequency: high
@important: true

| Procedural | Object-oriented |
|---|---|
| Program is a list of functions working on shared data | Program is a set of objects that hold data and behaviour together |
| Top-down: split the task into functions | Bottom-up: model the things in the problem as classes |
| Data is usually global and easy to change from anywhere | Data is hidden behind methods (encapsulation) |
| Reuse is by calling functions | Reuse through inheritance and composition |
| Examples: C, Pascal | Examples: Java, C++, Python, C# |

Procedural is simple for small programs; OOP scales better for big systems with many interacting parts.

## What are the advantages and disadvantages of OOPs?
@difficulty: easy
@tags: basics
@frequency: medium

**Advantages**

- Models real-world things, so the design is easier to follow.
- Reuse through inheritance and composition.
- Encapsulation protects data and keeps changes local.
- Polymorphism makes code easy to extend: add a new class without touching old code.
- Easier to maintain, test and split among a team.

**Disadvantages**

- More design effort up front, and programs can get bigger.
- Can be slower and use more memory: objects, virtual calls.
- Deep inheritance trees become hard to understand.
- Not every problem fits objects well; a simple script doesn't need classes.

## What is a Class?
@difficulty: easy
@tags: basics, class
@frequency: high
@important: true

A class is a user-defined blueprint that describes what data (fields / attributes) and what behaviour (methods) its objects will have. Defining a class doesn't use memory for data; creating objects does.

```java
class Student {
    String name; int roll;
    void study() { System.out.println(name + " is studying"); }
}
```

## What is an Object?
@difficulty: easy
@tags: basics, object
@frequency: high
@important: true

An object is an instance of a class: a real thing in memory with its own state (field values), behaviour (methods) and identity (its own address).

```java
Student s1 = new Student();   // object 1
Student s2 = new Student();   // object 2, separate state
s1.name = "Asha";
```

## What are the main features of OOPs?
@difficulty: easy
@tags: basics, pillars
@frequency: high
@important: true

The four pillars:

1. **Encapsulation:** data and methods bundled in a class, with internals hidden.
2. **Abstraction:** show what an object does, hide how it does it.
3. **Inheritance:** a class reuses and extends another class.
4. **Polymorphism:** one interface, many forms (overloading and overriding).

Alongside them: classes and objects, dynamic binding and message passing.

## Is it always necessary to create objects from class?
@difficulty: easy
@tags: basics, static
@frequency: low

No. You can use a class without creating an object:

- **Static members** belong to the class: `Math.max(a, b)` in Java, `Counter::count()` in C++. `main` in Java is static for exactly this reason.
- **Abstract classes and interfaces** can't be instantiated at all; they exist to be inherited.

You only need an object when you want to use instance (non-static) data or methods.

# The four pillars

## What is Encapsulation?
@difficulty: easy
@tags: pillars, encapsulation
@frequency: high
@important: true

Keeping data and the methods that work on it inside one class, and hiding the data (`private`) so it is changed only through the class's own methods: getters, setters or business methods.

```java
class BankAccount {
    private double balance;
    public void deposit(double amt) { if (amt > 0) balance += amt; }
    public double getBalance() { return balance; }
}
```

Why: the class protects its own rules (no negative balance), and internals can change without breaking other code. Think of a capsule: the medicine is inside, you just swallow it.

## What is Abstraction?
@difficulty: easy
@tags: pillars, abstraction
@frequency: high
@important: true

Showing only the essential features and hiding the implementation details. You drive a car with a steering wheel and pedals without knowing how the engine works.

In code it comes from **abstract classes** and **interfaces**: callers use `payment.pay(500)` without knowing if it is UPI or a card.

Encapsulation vs abstraction: encapsulation hides **data** (how it's stored); abstraction hides **complexity** (how it works). Encapsulation is one way to achieve abstraction.

## What is Inheritance? What is its purpose?
@difficulty: easy
@tags: pillars, inheritance
@frequency: high
@important: true

One class (child / derived / subclass) acquires the fields and methods of another (parent / base / superclass). It models an **is-a** relationship: a `Dog` is an `Animal`.

```java
class Animal { void eat() { System.out.println("eating"); } }
class Dog extends Animal { void bark() { System.out.println("woof"); } }
// a Dog can eat() and bark()
```

Purpose:

- **Reuse:** common code lives in the parent once.
- **Extensibility:** add or change behaviour in subclasses.
- **Polymorphism:** a parent reference can point to any child object.

## What is Polymorphism? and types of Polymorphism?
@difficulty: easy
@tags: pillars, polymorphism
@frequency: high
@important: true

"Many forms": the same method name or interface behaves differently depending on the object or arguments.

1. **Compile-time (static):** method overloading, operator overloading (C++), templates / generics. Decided by the compiler.
2. **Run-time (dynamic):** method overriding through a parent reference. Decided while running (dynamic dispatch, using a vtable in C++).

```java
Shape s = new Circle();
s.draw();          // Circle's draw() runs, chosen at run time
```

## What are access specifiers? What is their significance in OOPs?
@difficulty: easy
@tags: encapsulation, access-modifiers
@frequency: high
@important: true

Keywords that control who can see a class's members. They are how encapsulation is enforced.

| | Same class | Subclass | Same package (Java) | Anywhere |
|---|---|---|---|---|
| `private` | yes | no | no | no |
| default (Java, no keyword) | yes | same package only | yes | no |
| `protected` | yes | yes | yes (Java) | no |
| `public` | yes | yes | yes | yes |

C++ has `public`, `protected` and `private` (class default private, struct default public). Significance: hide internals, expose a clean API, and stop outside code from breaking an object's state.

## What is the difference between overloading and overriding?
@difficulty: easy
@tags: polymorphism, overloading, overriding
@frequency: high
@important: true

| Overloading | Overriding |
|---|---|
| Same name, **different parameters** | Same name **and same parameters** |
| Same class (or inherited) | Child class redefines a parent method |
| Compile-time polymorphism | Run-time polymorphism |
| Return type can differ (but not on its own) | Return type same (or a subtype in Java) |
| No inheritance needed | Needs inheritance; virtual in C++ |
| Static methods can be overloaded | Static methods can't be overridden (only hidden) |

```java
int add(int a, int b) { ... }          // overloading
double add(double a, double b) { ... }

@Override void sound() { ... }          // overriding
```

## Are there any limitations on Inheritance?
@difficulty: medium
@tags: inheritance
@frequency: medium

Yes:

- **Tight coupling:** a change in the parent can break every child (the fragile base class problem).
- **Deep hierarchies** become hard to read and debug.
- **Java** doesn't allow multiple inheritance of classes, only of interfaces.
- **C++** multiple inheritance can cause the diamond problem.
- **Private members** of the parent aren't directly accessible in the child.
- `final` classes (Java) can't be inherited; `final` methods can't be overridden.
- Misused for code reuse when there's no real is-a relationship. Often **composition** (has-a) is better: "favour composition over inheritance".

## What different types of Inheritance are there?
@difficulty: easy
@tags: inheritance
@frequency: high
@important: true

1. **Single:** B extends A.
2. **Multilevel:** C extends B, B extends A.
3. **Hierarchical:** B and C both extend A.
4. **Multiple:** C extends both A and B. Allowed in C++; in Java only through interfaces.
5. **Hybrid:** a mix of the above, such as the diamond shape.

```
Single     Multilevel   Hierarchical   Multiple
  A          A              A           A   B
  |          |             / \           \ /
  B          B            B   C           C
             |
             C
```

# Interfaces and abstract classes

## What is an interface?
@difficulty: easy
@tags: abstraction, interface
@frequency: high
@important: true

A contract: a list of methods a class promises to provide, with no state. A class that `implements` it must define all of them (unless it's abstract).

```java
interface Payable { void pay(double amount); }
class Upi implements Payable { public void pay(double a) { /* ... */ } }
```

- Fields are implicitly `public static final` constants.
- Since Java 8, interfaces can have `default` and `static` methods; since Java 9, `private` methods.
- A class can implement **many** interfaces, which is how Java gets multiple inheritance of type.
- C++ has no interface keyword; an abstract class with only pure virtual functions plays that role.

## How is an abstract class different from an interface?
@difficulty: medium
@tags: abstraction, interface, abstract-class
@frequency: high
@important: true

| Abstract class | Interface |
|---|---|
| Can have abstract **and** concrete methods | Abstract methods, plus `default` / `static` since Java 8 |
| Can have instance fields (state) | Only constants |
| Can have constructors | No constructors |
| A class can extend **one** | A class can implement **many** |
| Any access modifier | Methods are public by default |
| Use for closely related classes sharing code (is-a) | Use for a capability that unrelated classes can have (can-do: `Comparable`, `Runnable`) |

## What is the virtual function and pure virtual function?
@difficulty: medium
@tags: polymorphism, virtual
@frequency: high
@important: true

These are C++ terms.

- A **virtual function** is a base class member marked `virtual`. When called through a base pointer or reference, the derived version runs (run-time polymorphism). It has a body, and overriding it is optional.
- A **pure virtual function** is declared `= 0` and has no body in the base. It makes the class abstract, and every concrete subclass must override it.

```cpp
class Shape {
public:
    virtual void describe() { cout << "a shape"; }   // virtual
    virtual double area() = 0;                        // pure virtual
    virtual ~Shape() = default;
};
```

In Java every non-static, non-final, non-private method is virtual by default, and an `abstract` method is the equivalent of a pure virtual function.

## What is an abstract class?
@difficulty: easy
@tags: abstraction, abstract-class
@frequency: high
@important: true

A class that can't be instantiated and is meant to be a base for others. It can mix abstract methods (no body, subclasses must implement) with normal methods and fields that subclasses share.

- Java: declared with `abstract`.
- C++: any class with at least one pure virtual function.

```java
abstract class Employee {
    String name;
    abstract double salary();                 // each type computes differently
    void show() { System.out.println(name + ": " + salary()); }
}
class Intern extends Employee { double salary() { return 20000; } }
```

Use one when related classes share code but each must fill in some behaviour.

# Classes, constructors and memory

## How much memory does a class occupy?
@difficulty: medium
@tags: class, memory
@frequency: medium

A class definition by itself takes **no** memory for data; it is just a blueprint. Memory is used when you create **objects**.

- An object's size is roughly the sum of its **non-static** data members, plus **padding** for alignment, plus a hidden **vptr** (usually 8 bytes) if the class has virtual functions.
- Static members are stored once, not per object. Member functions are stored once in the code segment.
- In C++ an **empty class** still has size **1 byte**, so every object has a unique address.

```cpp
class A { char c; int x; };   // sizeof is usually 8, not 5, because of padding
```

## What is the difference between a structure and a class in C++?
@difficulty: easy
@tags: class, struct, cpp
@frequency: medium

In C++ both can have methods, constructors, inheritance and access specifiers. Only the defaults differ:

| | struct | class |
|---|---|---|
| Member access | public | private |
| Inheritance | public | private |

By convention, `struct` is for simple data groups and `class` for full objects with hidden state. (In C, a struct can't have functions at all.)

## What is Constructor?
@difficulty: easy
@tags: constructor
@frequency: high
@important: true

A special method that runs automatically when an object is created, to set up its initial state.

- Same name as the class, no return type (not even `void`).
- Can be overloaded.
- If you write none, the compiler gives a default no-argument one.

```java
class Point {
    int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }
}
Point p = new Point(2, 3);
```

## What are the various types of constructors in C++?
@difficulty: medium
@tags: constructor, cpp
@frequency: high
@important: true

- **Default:** no parameters, `Point()`.
- **Parameterized:** `Point(int x, int y)`.
- **Copy:** `Point(const Point& other)`, used when an object is made from another one.
- **Move (C++11):** `Point(Point&& other)`, takes over the resources of a temporary instead of copying.
- **Delegating:** one constructor calls another, `Point() : Point(0, 0) {}`.
- **Conversion:** a single-argument constructor that allows implicit conversion; mark it `explicit` to stop that.

Java has default, parameterized and (written by hand) copy-style constructors; there's no built-in copy constructor.

## What is a destructor?
@difficulty: easy
@tags: destructor
@frequency: high
@important: true

A special member that runs automatically when an object is destroyed: when it goes out of scope or is `delete`d. It frees what the object holds: memory, files, sockets, locks.

```cpp
class File {
    FILE* f;
public:
    File(const char* name) { f = fopen(name, "r"); }
    ~File() { if (f) fclose(f); }           // destructor
};
```

- C++: `~ClassName()`, no parameters, no return type, one per class. Make it `virtual` in a base class.
- Java has no destructors: the garbage collector frees memory. Use `try-with-resources` / `close()` for other resources. (`finalize()` is deprecated.)

## Can we overload the constructor in a class?
@difficulty: easy
@tags: constructor, overloading
@frequency: high
@important: true

Yes. A class can have several constructors with different parameter lists, and the right one is chosen from the arguments.

```java
class Box {
    int w, h;
    Box() { this(1, 1); }                // calls the other constructor
    Box(int side) { this(side, side); }
    Box(int w, int h) { this.w = w; this.h = h; }
}
```

## Can we overload the destructor in a class?
@difficulty: easy
@tags: destructor
@frequency: medium

No. A destructor takes no parameters, so there is nothing to tell two versions apart, and it is called automatically with no way to choose. Each class has exactly one destructor.

## What are friend functions and friend classes?
@difficulty: medium
@tags: cpp, friend, encapsulation
@frequency: medium

C++ only. A class can name a function or another class as its `friend`, giving it access to the class's private and protected members.

```cpp
class Account {
    double balance = 100;
    friend void audit(const Account& a);   // friend function
    friend class Bank;                     // friend class
};
void audit(const Account& a) { cout << a.balance; }
```

- Friendship is given by the class, not taken.
- It is not inherited, not mutual and not transitive.
- Common use: `operator<<` for printing.
- Use sparingly, since it weakens encapsulation.

## What is the difference between shallow copy and deep copy?
@difficulty: medium
@tags: copy, memory
@frequency: high
@important: true

- **Shallow copy:** copies field values as they are. If a field is a pointer or reference, both objects share the **same** underlying data. Changing it through one affects the other, and in C++ both destructors may free it twice. The default copy constructor and Java's default `clone()` do this.
- **Deep copy:** also copies the data being pointed to, so each object has its own independent copy.

```cpp
class Arr {
    int* data; int n;
public:
    Arr(const Arr& o) : data(new int[o.n]), n(o.n) {     // deep copy
        std::copy(o.data, o.data + n, data);
    }
};
```

Use deep copy when the object owns mutable resources.

# Relationships between classes

## What is the difference between Association, Aggregation, and Composition?
@difficulty: medium
@tags: relationships, design
@frequency: high
@important: true

All three are "has-a / uses-a" relationships, from loosest to tightest:

| | Meaning | Lifetime | Example |
|---|---|---|---|
| **Association** | Two classes know about or use each other | Independent | Teacher and Student |
| **Aggregation** | Whole-part, but the part can exist alone (weak has-a) | Part outlives the whole | Department has Professors: delete the department, professors remain |
| **Composition** | Whole-part where the part can't exist without the whole (strong has-a) | Part dies with the whole | House has Rooms: delete the house, rooms are gone |

In code: aggregation usually holds a reference to an object made elsewhere; composition creates and owns the part itself.

## What is the Diamond Problem? How can it be resolved?
@difficulty: medium
@tags: inheritance, diamond
@frequency: high
@important: true

When class D inherits from B and C, and both inherit from A, D gets **two copies** of A's members. A call like `d.show()` is ambiguous: which path?

```
    A
   / \
  B   C
   \ /
    D
```

Fixes:

- **C++:** virtual inheritance, `class B : virtual public A` and `class C : virtual public A`, so D gets one shared A. Or qualify the call: `d.B::show()`.
- **Java:** avoids it by not allowing multiple class inheritance. With interfaces, if two `default` methods clash, the class must override the method and can pick one with `B.super.show()`.
