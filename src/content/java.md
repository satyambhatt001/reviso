# Java

<!-- Imported from my DSA folder: Java/javaQs.cpp -->

## Is Java Platform Independent?
@tags: java, freshers
@frequency: high
@important: true

Yes. Unlike many programming languages, `javac` compiles the program  
to form a bytecode (`.class` file) which is independent of the software or hardware running it.  
 It only needs a preinstalled JVM (Java Virtual Machine) for execution. While the JVM is platform-dependent,
 the bytecode can execute on any system, making Java platform-independent.

## What are the top Java Features?
@tags: java, freshers
@frequency: medium

* **Simple:** Easy to understand syntax.
* **Platform Independent:** Write once, run anywhere.
* **Interpreted:** Both compiled and interpreted.
* **Robust:** Features like Garbage Collection and Exception Handling.
* **Object-Oriented:** Supports classes, objects, and OOPS pillars.
* **Secured:** Direct application sharing without actual programs makes it secure.
* **High Performance:** Faster than traditional interpreted languages.
* **Dynamic:** Supports dynamic loading of classes and interfaces.
* **Distributed:** Can access files by calling methods from any connected machine.
* **Multithreaded:** Deals with multiple tasks at once.
* **Architecture Neutral:** Not dependent on specific architecture.

## What is JVM?
@tags: java, freshers
@frequency: high
@important: true

JVM (Java Virtual Machine) is a Java interpreter responsible for loading,
verifying, and executing Java bytecode.  
The JVM software is platform-dependent but enables Java's platform independence.

## What is JIT?
@tags: java, freshers
@frequency: medium

JIT (Just-in-Time) compiler is a part of JRE used for better runtime performance.

1. Source code compiles with `javac` to bytecode.
2. Bytecode passes to JVM.
3. JIT compiles bytecode into native machine code at runtime. JVM directly calls
this compiled code instead of interpreting it, increasing execution speed.

## What are Memory storages available with JVM?
@tags: java, freshers
@frequency: medium

* **Class(Method) Area:** Stores class-level data (runtime constant pool, field, method data).
* **Heap:** Allocates memory to objects during runtime.
* **Stack:** Stores data/partial results needed while returning values and dynamic linking.
* **Program Counter Register:** Stores the address of the current JVM instruction.
* **Native Method Stack:** Stores all native methods used in the application.

## What is a classloader?
@tags: java, freshers
@frequency: medium

A part of JRE responsible for dynamically loading Java classes and interfaces to the JVM during bytecode execution.  
It abstracts file systems from the Java runtime.

## Difference between JVM, JRE, and JDK
@tags: java, freshers
@frequency: high
@important: true

* **JVM:** Interprets bytecode into machine-readable code.
* **JRE (Java Runtime Environment):** Installation package providing the environment to run Java programs (contains JVM).
* **JDK (Java Development Kit):** Package providing the environment to develop and execute Java programs (contains JRE and Development Tools).

## What are the differences between Java and C++?
@tags: java, freshers
@frequency: medium

| Feature      |       C++          |      Java |

| **Platform** | Platform Dependent | Platform Independent |  
| **Application** | System Programming | Application Programming |  
| **Hardware** | Nearer to hardware | Less interactive with hardware |  
| **Global Scope** | Supports global/namespace scope | Doesn't support global scope |
| **Exclusive Functionality** | goto, Pointers, Call by reference, Structures/Unions, Multiple Inheritance | thread support, documentation comments, unsigned right shift (`>>>`) |
| **OOPS & Inheritance** | Not a single root hierarchy. Creates new inheritance trees. | Single root hierarchy (`java.lang.Object`). Single inheritance tree. |

## Explain `public static void main(String args[])` in Java
@tags: java, freshers
@frequency: high
@important: true

* **public:** Access modifier making the main function globally available so the JVM can invoke it from outside the class.
* **static:** Allows the main method to be invoked without instantiating the class, avoiding unnecessary memory allocation.
* **void:** Specifies that the method does not return anything.
* **main:** Represents the entry point for the JVM.
* **String args[]:** Array of `java.lang.String` storing Java command-line arguments.

## What is Java String Pool?
@tags: java, freshers
@frequency: high
@important: true

A place in heap memory where all defined strings are stored. The stack stores the variable holding the string.  
When a new string object is created, the JVM checks the String pool. If it exists, the same reference is shared;  
otherwise, a new object is created.

## What will happen if we don't declare the main as static?
@tags: java, freshers
@frequency: high
@important: true

The code will compile without errors, but the main method will not be treated as the entry point to the application.

## What are Packages in Java?
@tags: java, freshers
@frequency: low

Packages are groupings of related types of classes and interfaces providing access protection and namespace management.

## Why Packages are used?
@tags: java, freshers
@frequency: low

To prevent naming conflicts, control access, and make searching, locating, and using classes/interfaces easier.

## What are the advantages of Packages in Java?
@tags: java, freshers
@frequency: low

* Avoid name clashes.
* Provide easier access control.
* Allow hidden classes used internally by the package.
* Make it easier to locate related classes.

## How many types of packages are there in Java?
@tags: java, freshers
@frequency: low

Two types: User-defined packages(custom packages like package com.gfg.dsa) and
 Built-in packages(they come with JDK like java.lang java.io java.util).

## Explain different data types in Java.
@tags: java, freshers
@frequency: medium

* **Primitive Data Types:** Single values with no special capabilities (8 types: `boolean`, `byte`, `char`, `short`, `int`, `long`, `float`, `double`).
* **Non-Primitive (Reference) Data Types:** Contain memory addresses rather than direct values (`Strings`, `Array`, `Class`, `Object`, `Interface`).

## When a byte datatype is used?
@tags: java, freshers
@frequency: low

An 8-bit signed integer (range -128 to 127). Used to save memory when the required number limit is within this range.

## Can we declare Pointer in Java?
@tags: java, freshers
@frequency: medium

No. Java requires higher security, and pointers compromise memory safety.

## What is the default value of byte datatype in Java?
@tags: java, freshers
@frequency: low

`0`

## What is the default value of float and double datatype in Java?
@tags: java, freshers
@frequency: low

Float: `0.0f` | Double: `0.0d`

## What is the Wrapper class in Java?
@tags: java, freshers
@frequency: medium

An object class that encapsulates primitive data types (e.g., Integer for int).  
Java has 8 wrapper classes: `Boolean`, `Byte`, `Short`, `Integer`, `Character`, `Long`, `Float`, and `Double`.  
BBSICLFD

## Why do we need wrapper classes?
@tags: java, freshers
@frequency: medium

* They are final and immutable.
* Provide utility methods like `valueOf()`, `parseInt()`, etc.
* Enable autoboxing and unboxing.

## Differentiate between instance and local variables.
@tags: java, freshers
@frequency: medium

| Feature | Instance Variable | Local Variable |  
| --- | --- | --- |  
| **Declaration** | Outside the method, invoked by object/method. | Within the method. |
| **Default Value** | Has a default value. | No default value. |  
| **Scope** | Throughout the class. | Limited to the method. |

## Default values assigned to variables/instances
@tags: java, freshers
@frequency: low

* Numeric (`byte`, `short`, `int`, `long`, `float`, `double`): `0` or `0.0`
* `boolean`: `false`
* Object types (classes, interfaces, arrays): `null`
* `char`: `\u0000`

## What is a Class Variable?
@tags: java, freshers
@frequency: low

A variable declared within a class but outside methods/blocks using the `static` keyword.  
It is shared by all instances of the class.

## Default value stored in Local Variables?
@tags: java, freshers
@frequency: low

No default value is stored.

## Difference between instance and class variable.
@tags: java, freshers
@frequency: low

* **Instance Variable:** Unique to each object. Not shared. Declared without `static`.
* **Class Variable:** Declared with `static`. A single copy exists and is shared by all instances.

## What is a static variable?
@tags: java, freshers
@frequency: medium

A variable shared at the class level. Once declared, a single copy is created and shared among all objects.

## Difference between System.out, System.err, and System.in?
@tags: java, freshers
@frequency: low

* **System.out:** A `PrintStream` used for writing standard output to the console.
* **System.err:** A `PrintStream` used to display standard error messages (often formatted in red by IDEs).
* **System.in:** An `InputStream` used to read standard input from the terminal (often used with the `Scanner` class).

## What do you understand by an IO stream?
@tags: java, freshers
@frequency: low

Streams in Java (`java.io`) handle all input-output operations. They support reading/writing objects, data types, characters, and files.

## Difference between Reader/Writer and InputStream/OutputStream class hierarchies?
@tags: java, freshers
@frequency: low

* **InputStream/OutputStream:** Handle byte stream data (binary data like pictures, audio). Methods accept byte arrays.
* **Reader/Writer:** Handle character streams. Methods accept character arrays. They are more efficient for text, handle Unicode, and are useful for internalization.

## Super classes for streams?
@tags: java, freshers
@frequency: low

* Byte Streams: `java.io.InputStream` and `java.io.OutputStream`
* Character Streams: `java.io.Reader` and `java.io.Writer`

## What are FileInputStream and FileOutputStream?
@tags: java, freshers
@frequency: low

* `FileInputStream`: Reads data from a file as a stream of bytes (ideal for binary data).
* `FileOutputStream`: Writes data byte-by-byte into a given file.

## Purpose of BufferedInputStream and BufferedOutputStream?
@tags: java, freshers
@frequency: low

They increase I/O performance by buffering data in memory before writing to a file or reading from a stream, reducing the number of times the OS interacts with the disk/network.

## What are FilterStreams?
@tags: java, freshers
@frequency: low

Streams that return elements matching a given predicate. They create a new stream that, when traversed, contains the filtered elements.

## What is an I/O filter?
@tags: java, freshers
@frequency: low

An object that reads from one stream, filters data, and writes to input/output sources using the `java.io` package.

## How many ways can you take input from the console?
@tags: java, freshers
@frequency: low

1. Command line arguments
2. `BufferedReader` Class
3. `Console` Class
4. `Scanner` Class

## Difference in print, println, and printf.
@tags: java, freshers
@frequency: medium

* **print:** Prints elements;  
cursor remains on the same line.
* **println:** Prints elements;  
cursor shifts to the next line.
* **printf:** Prints formatted text using format identifiers.

## What are operators?
@tags: java, freshers
@frequency: low

Special symbols used to perform operations over variables and values.

## Types of operators in Java?
@tags: java, freshers
@frequency: low

Arithmetic, Unary, Assignment, Relational, Logical, Ternary, Bitwise, Shift, and `instanceof`. Postfix operators have the highest precedence.

## Explain the difference between >> and >>> operators.
@tags: java, freshers
@frequency: medium

* `>>` : Arithmetic right shift. Shifts bits while preserving the sign bit.* `>>>` : Logical right shift. Shifts out bits and fills the leftmost bits with zeros regardless of the sign.

## Which Java operator is right associative?
@tags: java, freshers
@frequency: low

The assignment operator(`=`).

## What is dot operator?
@tags: java, freshers
@frequency: low

Used to access instance variables, methods of class objects, classes, and sub-packages.

## What is covariant return type?
@tags: java, freshers
@frequency: medium

Allows an overriding method in a child class to have a different return type, provided it is a subtype of the parent’s return type. It avoids confusing type casts and prevents runtime `ClassCastExceptions`.

## What is the transient keyword?
@tags: java, freshers
@frequency: medium

Used during serialization. Variables marked `transient` are ignored; their original value is not saved, and JVM saves their default data type value instead.

## Difference between sleep() and wait()?
@tags: java, freshers
@frequency: high
@important: true

| Feature | `sleep()` | `wait()` |  
| --- | --- | --- |  
| **Class** | Belongs to `Thread` class. | Belongs to `Object` class. |
| **Locks** | Does not release the lock. | Releases the lock for other threads. |
| **Method Type** | Static method. | Non-static method. |  
| **Use Case** | Pauses a thread for a specific duration. | Pauses until notified by another thread. |

## String vs StringBuffer?
@tags: java, freshers
@frequency: high
@important: true

* **String:** Immutable, thread-unsafe.
* **StringBuffer:** Mutable (can be modified), thread-safe (synchronized).

## StringBuffer vs StringBuilder?
@tags: java, freshers
@frequency: high
@important: true

* **StringBuffer:** Thread-safe, synchronized, comparatively slower.
* **StringBuilder:** Not thread-safe, non-synchronized, faster.

## Which to prefer for many updates?
@tags: java, freshers
@frequency: low

If thread safety is needed, use `StringBuffer`. For a single-threaded context with performance priorities, use `StringBuilder`.

## Why is StringBuffer called mutable?
@tags: java, freshers
@frequency: low

Because you can alter its contents without creating a new object every time, unlike the immutable `String` class.

## String using `new()` vs literal?
@tags: java, freshers
@frequency: medium

* Literal (`String x = "ABC"`): Stored in the String Pool.
* `new()` (`String x = new String("ABC")`): Allocates dynamic memory in the Heap, creating a new object even if the content already exists.

## What is an array in Java?
@tags: java, freshers
@frequency: low

A data structure storing a fixed-size sequence of elements of the same type, accessed by a zero-based index.

## On which memory arrays are created?
@tags: java, freshers
@frequency: low

Heap memory. They are managed by the JVM's garbage collector. Sizes are determined at runtime dynamically but cannot be changed post-creation.

## Types of arrays?
@tags: java, freshers
@frequency: low

Single-Dimensional Arrays and Multi-Dimensional Arrays.

## Why does the Java array index start with 0?
@tags: java, freshers
@frequency: medium

The index signifies the distance (offset)  
from the base address.The first element is at 0 distance from the start.

## `int array[]` vs `int[] array`?
@tags: java, freshers
@frequency: low

No functional difference. `int array[]` is C-style syntax. `int[] array` is Java-style syntax and is generally recommended.

## How to copy an array in Java?
@tags: java, freshers
@frequency: low

1. `clone()` (Shallow copy)
2. `System.arraycopy()` (Deep copy)
3. `Arrays.copyOf()`
4. `Arrays.copyOfRange()`

## What is a jagged array?
@tags: java, freshers
@frequency: low

A 2D array where each row can have a different length.

## Is it possible to make an array volatile?
@tags: java, freshers
@frequency: low

No. The `volatile` keyword applies only to individual variables, not to the elements within arrays or collections.

## Advantages and disadvantages of arrays?
@tags: java, freshers
@frequency: low

- **Advantages:** O(1) retrieval time, efficient memory storage(contiguous), simple implementation.
- **Disadvantages:** Fixed size(requires expensive resizing), potential wasted memory, rigid data types.

## What is an object-oriented paradigm?
@tags: java, freshers
@frequency: low

A programming method where objects are the base entities, applying concepts like encapsulation, inheritance, and polymorphism to structure code.

## Main concepts of OOPs in Java?
@tags: java, freshers
@frequency: high
@important: true

Inheritance, Polymorphism, Abstraction, Encapsulation.

## Object-oriented vs Object-based language?
@tags: java, freshers
@frequency: low

- Object-Oriented(Java): Supports inheritance, polymorphism, and all OOP concepts.Object-Based(JavaScript,
- VB): Limited to object usage and encapsulation; no built-in inheritance / polymorphism.

## `new` vs `newInstance()` operator?
@tags: java, freshers
@frequency: low

`new` creates an object with a known type at compile-time. `newInstance()` is used via Reflection to create objects dynamically at runtime when the class type is unknown.

## What are Classes in Java?
@tags: java, freshers
@frequency: medium

Blueprints or templates from which objects are created. They represent a collection of objects sharing similar attributes.

## Static method vs Instance method?
@tags: java, freshers
@frequency: medium

- **Static:** Associated with the class. Called without an instance. Cannot use `this`. Resolved at compile time(cannot be overridden).
- **Instance:** Associated with the object. Requires an object reference. Can use `this`. Resolved at runtime(can be overridden).

## What is `this` keyword?
@tags: java, freshers
@frequency: high
@important: true

A reference variable that points to the current object.

## Access Specifiers?
@tags: java, freshers
@frequency: high
@important: true

Restrict the scope of classes, variables, or methods : `Public`, `Private`, `Protected`, `Default`.

## Initial value of an object reference instance variable?
@tags: java, freshers
@frequency: low

`null`.

## What is an object?
@tags: java, freshers
@frequency: medium

A real-life entity with state(properties) and behavior(methods). It is an instance of a class.

## Different ways to create objects?
@tags: java, freshers
@frequency: medium

1. `new` keyword 2. `newInstance()` method 3. `clone()` method 4. Deserialization

## Advantages and disadvantages of object cloning?
@tags: java, freshers
@frequency: low

- **Advantages:** Replicates objects efficiently without executing constructors; reduces code repetition compared to manual copying.
- **Disadvantages:** Requires implementing the `Cloneable` interface; `clone()` is protected and does a shallow copy by default, which is problematic for complex objects.

## Advantages of passing `this` instead of the object itself?
@tags: java, freshers
@frequency: low

`this` is a final variable representing the current instance, meaning it cannot be reassigned, and it can be safely used in synchronized blocks.

## What is a constructor?
@tags: java, freshers
@frequency: high
@important: true

A special method with the exact same name as the class used to initialize objects when they are created.

## What if you don't provide a constructor?
@tags: java, freshers
@frequency: low

The Java compiler automatically generates a no-argument default constructor.

## Types of constructors?
@tags: java, freshers
@frequency: medium

* **Default Constructor:** Accepts no parameters.
* **Parameterized Constructor:** Accepts parameters to initialize object variables.

## Purpose of a default constructor?
@tags: java, freshers
@frequency: low

To create an object instance and assign default values to object properties.

## Copy constructor in Java?
@tags: java, freshers
@frequency: medium

A constructor that takes another object of the same class as a parameter to copy its state into the newly created object.

## Private constructor use case?
@tags: java, freshers
@frequency: medium

Used to restrict instantiation from outside the class (e.g., implementing the Singleton pattern).

## Constructors vs Methods?
@tags: java, freshers
@frequency: medium

* Constructors initialize state; methods define behavior.
* Constructors have no return type; methods do.
* Constructors are invoked implicitly at object creation; methods are invoked explicitly.

## What is an Interface?
@tags: java, freshers
@frequency: high
@important: true

A collection of abstract methods and static final variables representing a contract that implementing classes must fulfill.

## Features of an Interface
@tags: java, freshers
@frequency: low

* Achieves total abstraction.
* Enables multiple inheritance in Java.
* Promotes loose coupling.

## What is a marker interface?
@tags: java, freshers
@frequency: medium

An empty interface with no fields or methods(e.g., `Serializable`, `Cloneable`) used to signal a property to the JVM.

## Abstract class vs Interface?
@tags: java, freshers
@frequency: high
@important: true

- **Abstract Class:** Can have both abstract and concrete methods. Can have state(instance variables). Supports single inheritance via `extends`.
- **Interface:** Only abstract methods(until Java 8 default methods). Variables are `static final`. Supports multiple inheritance via `implements`.

## Data Encapsulation?
@tags: java, freshers
@frequency: high
@important: true

Bundling data(variables) and methods that operate on that data into a single unit(class), usually hiding the state via `private` access modifiers.

## Advantages of Encapsulation?
@tags: java, freshers
@frequency: low

Data hiding, increased flexibility(read-only / write-only), better reusability, and easier unit testing.

## Primary benefit of Encapsulation?
@tags: java, freshers
@frequency: low

Protecting the internal state of an object from external, unauthorized modification.

## What is aggregation?
@tags: java, freshers
@frequency: low

A specialized "has-a" unidirectional relationship where one class owns a reference to another, but they can exist independently.

## 'IS-A' relationship?
@tags: java, freshers
@frequency: low

Represents Inheritance in Java(e.g., A Dog IS-A Animal).

## Define Inheritance.
@tags: java, freshers
@frequency: high
@important: true

A mechanism where a child class(subclass) acquires properties and behaviors from a parent class(superclass), enabling code reusability.

## Types of inheritance in Java?
@tags: java, freshers
@frequency: low

Single, Multilevel, Hierarchical.(Multiple inheritance is supported via interfaces, not classes).

## What is multiple inheritance ? Is it supported by Java?
@tags: java, freshers
@frequency: high
@important: true

Inheriting from more than one parent class. Java does * not *support it for classes to avoid the Diamond Problem(ambiguity in overridden methods), but it supports it for interfaces.

## Inheritance in C++ vs Java?
@tags: java, freshers
@frequency: low

C++ supports multiple class inheritance; Java does not. C++ classes don't inherently inherit from a universal base object; Java classes all inherit from `Object`.

## Limitations of Inheritance?
@tags: java, freshers
@frequency: low

Subclasses can become heavily clustered with unused inherited methods, increasing tight coupling and potential runtime errors.

## Composition over Inheritance?
@tags: java, freshers
@frequency: medium

Composition("has-a") is often preferred over Inheritance("is-a") because inheritance creates tight coupling, the fragile base class problem, and forces the subclass to inherit unneeded behavior.

## What is an association?
@tags: java, freshers
@frequency: low

A relationship established between two classes through their objects(Has-A).

## Aggregation?
@tags: java, freshers
@frequency: low

A "has-a" relationship where the contained object can exist independently of the container(e.g., Professor and Department).

## Composition?
@tags: java, freshers
@frequency: low

A strong "has-a" relationship where the child object * cannot * exist independently of the parent(e.g., Human and Heart).

## Aggregation vs Composition
@tags: java, freshers
@frequency: medium

- **Aggregation:** Empty diamond(UML), independent lifecycles.
- **Composition:** Filled diamond(UML), dependent lifecycles(part-of).

## Can the constructor be inherited?
@tags: java, freshers
@frequency: medium

No.

## What is Polymorphism?
@tags: java, freshers
@frequency: high
@important: true

The ability to take multiple forms : Compile-time(Method Overloading) and Runtime(Method Overriding).

## Runtime polymorphism / dynamic method dispatch?
@tags: java, freshers
@frequency: medium

The mechanism where a call to an overridden method is resolved at runtime based on the actual object type rather than the reference type.

## Method overriding?
@tags: java, freshers
@frequency: high
@important: true

When a child class provides a specific implementation for a method defined in its parent class(same name, parameters, and return type).

## Method overloading?
@tags: java, freshers
@frequency: high
@important: true

When multiple methods in the same class share the same name but have different parameter signatures(type / count). Resolved at compile-time.

## Can we override static methods?
@tags: java, freshers
@frequency: high
@important: true

No. Static methods belong to the class, not the object. Calling them resolves via reference type, not object type.

## Can we override overloaded methods?
@tags: java, freshers
@frequency: low

Yes. Overloaded methods are distinct methods to the compiler, and each can be overridden independently.

## Can we overload the `main()` method?
@tags: java, freshers
@frequency: high
@important: true

Yes, but the JVM will only auto-invoke the standard `public static void main(String[] args)`.

## Method Overloading vs Overriding?
@tags: java, freshers
@frequency: high
@important: true

- **Overloading:** Same class, different parameters. Compile-time polymorphism.
- **Overriding:** Superclass and Subclass, identical parameters. Run-time polymorphism.

## Can we override private methods?
@tags: java, freshers
@frequency: medium

No. They are not visible to subclasses.

## Can we change the scope of overridden methods?
@tags: java, freshers
@frequency: low

Yes, but only to make it * wider * or the same(e.g., protected->public), never more restrictive.

## Can we modify the `throws` clause while overriding?
@tags: java, freshers
@frequency: low

Yes, but the subclass method cannot declare broader(parent) checked exceptions than the superclass method. It can throw narrower ones, unchecked exceptions, or none.

## Virtual functions in Java?
@tags: java, freshers
@frequency: medium

All non-static, non-final methods in Java are virtual by default(capable of being overridden).

## Abstraction?
@tags: java, freshers
@frequency: high
@important: true

Representing essential features while hiding complex background implementation details.

## Abstract class?
@tags: java, freshers
@frequency: medium

A class declared with the `abstract` keyword. It cannot be instantiated and may contain abstract methods.

## When to use abstract methods?
@tags: java, freshers
@frequency: low

When a parent class knows a behavior should exist, but the specific implementation must be provided by child classes.

## Avoid serialization in child class?
@tags: java, freshers
@frequency: low

Override the `writeObject()` method and throw a `NotSerializableException`.

## Collection Framework?
@tags: java, freshers
@frequency: high
@important: true

A set of interfaces and classes(`List`, `Set`, `Queue`, `Map`) used to store and manipulate groups of objects.

## Collection Interfaces
@tags: java, freshers
@frequency: medium

`Collection`, `List`, `Set`, `Queue`, `Deque`.(`Map` is part of the framework but does not inherit from `Collection`).

## How to synchronize an ArrayList?
@tags: java, freshers
@frequency: low

1. `Collections.synchronizedList(list)`
2. `CopyOnWriteArrayList`

## Why synchronized ArrayList over Vectors?
@tags: java, freshers
@frequency: low

ArrayList is generally faster, standard, and Vector is considered an outdated legacy class.

## Why can’t we create a generic array?
@tags: java, freshers
@frequency: low

Arrays maintain type information at runtime. Generics use Type Erasure(wiped at compile-time), which would break the runtime `ArrayStoreException` safety checks.

## Memory storage : Arrays vs ArrayLists?
@tags: java, freshers
@frequency: low

Both store elements in contiguous memory. ArrayLists create a new, larger contiguous array internally when capacity is exceeded and copy elements over.

## Array to ArrayList / ArrayList to Array?
@tags: java, freshers
@frequency: low

- **Array to List:** `Arrays.asList(array)`
- **List to Array:** `list.toArray(new String[list.size()])`

## ArrayList dynamic growth?
@tags: java, freshers
@frequency: medium

Default capacity is 10. When full, a new array(usually 1.5x larger) is created, and old elements are copied over(resizing).

## Vector?
@tags: java, freshers
@frequency: medium

A synchronized, dynamic array. Slower than ArrayList due to thread-safety overhead.

## Read-Only ArrayList?
@tags: java, freshers
@frequency: low

`Collections.unmodifiableList(list)`

## Priority Queue?
@tags: java, freshers
@frequency: medium

A queue where elements are ordered by natural ordering or a custom comparator, based on a priority heap.

## LinkedList class?
@tags: java, freshers
@frequency: low

Uses a doubly-linked list. Non-synchronized, maintains insertion order, implements List and Deque.

## Stack class?
@tags: java, freshers
@frequency: low

LIFO structure extending Vector. Methods : `push()`, `pop()`, `peek()`, `empty()`, `search()`.

## Set implementations?
@tags: java, freshers
@frequency: medium

- **HashSet:** Fast lookups, unordered.
- **LinkedHashSet:** Maintains insertion order.
- **TreeSet:** Sorted based on natural ordering / comparator.

## HashSet storage mechanism?
@tags: java, freshers
@frequency: medium

Uses a hash table internally(maps elements to array indices using a hash function), offering O(1) basic operations.

## LinkedHashSet?
@tags: java, freshers
@frequency: low

Maintains iteration order using a doubly-linked list across its elements.

## Map interface?
@tags: java, freshers
@frequency: medium

Stores data in key-value pairs with unique keys. Implementations : `HashMap`, `TreeMap`, `LinkedHashMap`.

## TreeMap?
@tags: java, freshers
@frequency: medium

Key-value storage using a Red-Black tree. Sorted, unique keys, no null keys, non-synchronized.

## EnumSet?
@tags: java, freshers
@frequency: low

Specialized set for Enums. Very fast, uses a bit-vector internally, prohibits null objects.

## BlockingQueue?
@tags: java, freshers
@frequency: low

A queue that waits to become non-empty when retrieving, and waits for space when adding elements.

## ConcurrentHashMap?
@tags: java, freshers
@frequency: high
@important: true

A thread-safe map that uses lock striping(segmentation) for high concurrency without fully synchronizing the whole map.

## Any class as a Map key?
@tags: java, freshers
@frequency: medium

Yes, provided it properly overrides both `equals()` and `hashCode()`.

## Iterator?
@tags: java, freshers
@frequency: medium

Interface to traverse collections safely, allowing element removal during iteration. Replaces legacy `Enumeration`.

## Enumeration?
@tags: java, freshers
@frequency: low

A legacy user-defined data type for assigning names to integral constants(or iterating legacy collections like Vector).

## Collection vs Collections?
@tags: java, freshers
@frequency: medium

`Collection` is an interface representing data structures. `Collections` is a utility class full of static methods(sort, reverse) for operating on collections.

## Array vs ArrayList?
@tags: java, freshers
@frequency: high
@important: true

Arrays are fixed size and can hold primitives directly. ArrayLists are dynamic, hold only objects(boxing needed for primitives), and have built-in manipulation methods. *(Remaining comparative questions—143 to 150—similarly compare fixed / dynamic sizing, interfaces vs implementations, and ordering logic, following standard Java conventions).* ##Java Intermediate Interview Questions

## FailFast vs FailSafe Iterator?
@tags: java, freshers
@frequency: high
@important: true

FailFast(e.g.,

- ArrayList): Throws `ConcurrentModificationException` if the collection is altered during iteration. FailSafe(e.g.,
- ConcurrentHashMap): Iterates over a clone / snapshot; ignores structural modifications without throwing exceptions.

## Exception Handling?
@tags: java, freshers
@frequency: high
@important: true

A mechanism to handle runtime anomalies(e.g., network loss, invalid input) to maintain normal program flow.

## Types of Exceptions?
@tags: java, freshers
@frequency: medium

* **Built-in:** (`IOException`, `NullPointerException`). Checked(compile-time) and Unchecked(run-time).
* **User-Defined:** Custom classes extending standard Exception classes.

## Error vs Exception?
@tags: java, freshers
@frequency: medium

- **Error:** Irrecoverable environment issues(e.g., `OutOfMemoryError`). Always unchecked.
- **Exception:** Application-level issues that can be caught and handled.

## Hierarchy of Exception classes?
@tags: java, freshers
@frequency: medium

Root is `Throwable`, extending into `Error` (JVM issues) and `Exception` (Application issues). `RuntimeException` is a subclass of `Exception`.

## Runtime Exceptions?
@tags: java, freshers
@frequency: low

Unchecked exceptions occurring during execution(e.g., `NullPointerException`, `ArithmeticException`). Not required to be declared in `throws`.

## NullPointerException?
@tags: java, freshers
@frequency: medium

Thrown when code attempts to use an object reference pointing to `null`.

## ArrayStoreException?
@tags: java, freshers
@frequency: low

Thrown when inserting an object of an incompatible type into an array.

## Checked vs Unchecked Exception?
@tags: java, freshers
@frequency: high
@important: true

- **Checked:** Verified by the compiler; must be caught or declared(e.g., `IOException`).
- **Unchecked:** Not checked by the compiler; subclasses of `RuntimeException` and `Error`.

## Base class for Error and Exception?
@tags: java, freshers
@frequency: low

`java.lang.Throwable`

## Must `try` have a `catch`?
@tags: java, freshers
@frequency: medium

No, a `try` block can be followed exclusively by a `finally` block instead.

## Exception propagation?
@tags: java, freshers
@frequency: medium

When an exception is thrown, it drops down the call stack until it is caught by a method or crashes the thread.

## System.exit(0) in try/catch — does `finally` run?
@tags: java, freshers
@frequency: medium

No. `System.exit(0)` terminates the JVM instantly, bypassing `finally` (unless a `SecurityException` stops the exit).

## Object Cloning?
@tags: java, freshers
@frequency: medium

Implementing the `Cloneable` interface and overriding `Object.clone()` to create exact object copies.

## Unhandled exceptions?
@tags: java, freshers
@frequency: low

Abruptly terminate the thread, skipping any subsequent code execution.

## `final` keyword?
@tags: java, freshers
@frequency: high
@important: true

Prevents variable reassignment, method overriding, and class inheritance.

## Final vs finally vs finalize?
@tags: java, freshers
@frequency: high
@important: true

* **final:** Modifier restricting entity modifications.
* **finally:** Block executing regardless of exceptions.
* **finalize:** Method invoked by Garbage Collector before destroying an object.

## `this()` vs `super()`?
@tags: java, freshers
@frequency: medium

* `this()`: Calls constructor of current class.
* `super()`: Calls constructor of parent class.

## Multitasking?
@tags: java, freshers
@frequency: medium

Running multiple tasks/threads concurrently for CPU efficiency.

## Multithreaded program?
@tags: java, freshers
@frequency: low

Programs using multiple threads executing concurrently, maximizing throughput.

## Advantages of multithreading?
@tags: java, freshers
@frequency: low

High responsiveness, resource sharing, scalability, and optimal CPU utilization.

## Two ways to create a Thread?
@tags: java, freshers
@frequency: high
@important: true

1. Extend `java.lang.Thread`
2. Implement `java.lang.Runnable`

## What is a thread?
@tags: java, freshers
@frequency: medium

The smallest lightweight unit of execution within a process, sharing the parent's memory space.

## Process vs Thread?
@tags: java, freshers
@frequency: high
@important: true

Processes are heavy, isolated, and have dedicated memory. Threads are lightweight and share memory within a process.

## Thread Life Cycle?
@tags: java, freshers
@frequency: high
@important: true

New -> Runnable -> Blocked/Waiting -> Terminated.

## `sleep()` method?
@tags: java, freshers
@frequency: medium

Pauses the current thread without releasing locks.

## Main thread?
@tags: java, freshers
@frequency: low

The default thread spawned by the JVM to execute the `main()` method.

## Daemon thread?
@tags: java, freshers
@frequency: medium

A low-priority background thread (like Garbage Collection) that terminates when all user threads finish.

## Entering waiting state?
@tags: java, freshers
@frequency: low

Calling `sleep()`, `wait()`, `join()`, blocking I/O, or awaiting synchronization locks.

## Multithreading on a single CPU?
@tags: java, freshers
@frequency: low

Uses time-sharing (context switching), rapidly rotating CPU access to give the illusion of parallel execution.

## Thread Priorities?
@tags: java, experienced
@frequency: medium

Ranging 1 (MIN) to 10 (MAX). Default is 5 (NORM_PRIORITY).

## Why Garbage Collection?
@tags: java, experienced
@frequency: high
@important: true

Prevents memory leaks automatically by reclaiming unreachable heap memory, letting developers focus on logic.

## Drawbacks of Garbage Collection?
@tags: java, experienced
@frequency: low

Causes application pauses ("Stop the world"), unpredictable execution times, and overhead on CPU.

## Minor, Major, Full GC?
@tags: java, experienced
@frequency: low

* **Minor:** Cleans Young generation (short-lived objects).
* **Major:** Cleans Old generation.
* **Full GC:** Cleans entire heap (both generations).

## Identifying GCs in logs?
@tags: java, experienced
@frequency: low

Minor prints `[GC]`, Full/Major prints `[Full GC]`.

## Memory Leak in Java?
@tags: java, experienced
@frequency: medium

When objects are unused but still hold active references (e.g., unclosed streams, static collections growing indefinitely), preventing GC from reclaiming them.

## Regex package classes?
@tags: java, experienced
@frequency: low

`Pattern`, `Matcher`, `PatternSyntaxException`.

## Password validation regex?
@tags: java, experienced
@frequency: low

`^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&-+=()])(?=\\S+$).{8, 20}$`

## JDBC?
@tags: java, experienced
@frequency: medium

Java Database Connectivity API connecting Java apps to relational databases.

## JDBC Driver?
@tags: java, experienced
@frequency: low

Software component enabling communication with specific DBMS. (Bridge, Native, Network, Thin).

## JDBC connection steps?
@tags: java, experienced
@frequency: medium

Import packages -> Load drivers -> Register via DriverManager -> Open Connection -> Create Statement -> Execute -> Close.

## JDBC API components?
@tags: java, experienced
@frequency: low

Found in `java.sql.*` package (Connection, Statement, ResultSet).

## Connection Interface?
@tags: java, experienced
@frequency: low

Maintains the session with the database.

## ResultSet?
@tags: java, experienced
@frequency: low

Stores database data retrieved from executed queries.

## RowSet?
@tags: java, experienced
@frequency: low

Advanced tabular data wrapper extending ResultSet (`JdbcRowSet`, `CachedRowSet`, etc.).

## DriverManager role?
@tags: java, experienced
@frequency: low

Keeps track of available drivers and establishes database connections.

## Iterable vs Iterator
@tags: java, differences
@frequency: medium

`Iterable` provides a way to get an iterator (`iterator()`). `Iterator` performs the actual sequential traversal (`hasNext()`, `next()`).

## List vs Set
@tags: java, differences
@frequency: high
@important: true

List is ordered and allows duplicates. Set is unordered and strictly prevents duplicates.

## List vs Map
@tags: java, differences
@frequency: medium

List holds single elements via index. Map holds distinct Key-Value pairs.

## Queue vs Stack
@tags: java, differences
@frequency: medium

Queue is FIFO (First-In-First-Out). Stack is LIFO (Last-In-First-Out).

## PriorityQueue vs TreeSet
@tags: java, differences
@frequency: low

Both order elements, but PriorityQueue allows duplicates while TreeSet forbids duplicates.

## Singly vs Doubly Linked List
@tags: java, differences
@frequency: low

Singly tracks only the next node. Doubly tracks previous and next nodes (uses more memory but allows two-way traversal).

## Failfast vs Failsafe
@tags: java, differences
@frequency: low

FailFast throws exceptions on concurrent modifications. FailSafe clones the collection to iterate safely.

## HashMap vs TreeMap
@tags: java, differences
@frequency: high
@important: true

HashMap relies on hash tables (O(1), unsorted). TreeMap relies on Red-Black Trees (O(log n), sorted by key).

## Queue vs Deque
@tags: java, differences
@frequency: medium

Queue inserts only at the rear. Deque allows insertion and deletion from both ends.

## HashSet vs TreeSet
@tags: java, differences
@frequency: medium

HashSet uses hashing (unordered, allows one null). TreeSet uses tree sorting (natural ordering, no nulls).

## Why is `String` immutable in Java?
@difficulty: medium
@tags: java, strings
@frequency: high
@important: true

- **String pool**: literals can be shared safely.
- **Security**: class names, file paths, URLs can't be changed after validation.
- **Thread safety**: immutable objects need no synchronisation.
- **Hashcode caching**: makes strings great `HashMap` keys.

Use `StringBuilder` (not thread-safe, fast) or `StringBuffer` (synchronised) for mutation.

## How does `HashMap` work internally?
@difficulty: medium
@tags: java, collections, hashing
@frequency: high
@important: true

- Array of buckets (default capacity 16, load factor 0.75).
- `hashCode()` → spread → index. Collisions are stored as a linked list in that bucket; since **Java 8** a bucket becomes a **red-black tree** once it has more than 8 entries (if the table capacity ≥ 64).
- On `put`, `equals()` checks if the key already exists.
- When `size > capacity × loadFactor`, the table **resizes** to double and rehashes.

## Difference between `==` and `.equals()`?
@difficulty: easy
@tags: java, basics
@frequency: high
@important: true

`==` compares **references** (or primitive values). `.equals()` compares **content** as defined by the class. If you override `equals()`, also override `hashCode()`.
