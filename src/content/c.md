<!--
C interview questions, following the GeeksforGeeks "C Interview Questions" list
(https://www.geeksforgeeks.org/c-interview-questions/) for which questions to cover.
Answers are my own notes.
-->

# Freshers

## Why is C called a mid-level programming language?
@difficulty: easy
@tags: basics
@frequency: medium

It sits between low-level and high-level languages.

- **Low-level side:** pointers, direct memory access, bitwise operations and inline assembly let you write OS kernels, drivers and embedded code.
- **High-level side:** functions, loops, structs and portable source code that compiles on almost any machine.

## What are the features of the C programming language?
@difficulty: easy
@tags: basics
@frequency: medium

- **Procedural and structured:** programs are built from functions.
- **Fast and efficient:** compiles to native machine code with very little runtime overhead.
- **Portable:** the same source compiles on many platforms.
- **Low-level access:** pointers and bit manipulation.
- **Small core plus a rich standard library** (`stdio.h`, `string.h`, `stdlib.h`, …).
- **Dynamic memory management** with `malloc`/`free`.
- **Extensible:** you can add your own libraries and functions.

## What are the basic data types in C?
@difficulty: easy
@tags: basics, data-types
@frequency: medium

| Type | Typical size | Holds |
|---|---|---|
| `char` | 1 byte | a character / small integer |
| `int` | 4 bytes | integers |
| `float` | 4 bytes | single-precision decimals |
| `double` | 8 bytes | double-precision decimals |
| `void` | – | "no value" (functions, generic pointers) |

Modifiers (`short`, `long`, `signed`, `unsigned`) change the range. Sizes depend on the platform; only `sizeof(char) == 1` is guaranteed.

## What are tokens in C?
@difficulty: easy
@tags: basics
@frequency: medium

The smallest meaningful units the compiler reads:

- **Keywords:** `int`, `return`, `while`…
- **Identifiers:** names of variables and functions
- **Constants:** `10`, `3.14`, `'a'`
- **String literals:** `"hello"`
- **Operators:** `+`, `==`, `&&`…
- **Special symbols / punctuators:** `;`, `{}`, `()`, `[]`

## What is the scope of a variable?
@difficulty: easy
@tags: basics, scope
@frequency: medium

Scope is the part of the program where a name can be used.

- **Block scope:** declared inside `{ }`, visible only inside that block.
- **Function scope:** only labels (for `goto`).
- **File scope:** declared outside all functions, visible from that point to the end of the file (and to other files via `extern`, unless it's `static`).
- **Function prototype scope:** parameter names in a prototype.

Scope (where a name is visible) is different from **lifetime** (how long the variable exists).

## What are preprocessor directives in C?
@difficulty: easy
@tags: basics, preprocessor
@frequency: high
@important: true

Lines starting with `#` that run **before compilation**, doing text substitution:

- `#include <stdio.h>`: paste a header's contents in.
- `#define PI 3.14`: macros.
- `#ifdef`, `#ifndef`, `#if`, `#endif`: conditional compilation (e.g. include guards).
- `#undef`, `#pragma`, `#error`.

## What is the use of static variables in C?
@difficulty: easy
@tags: storage-classes
@frequency: high
@important: true

- **Inside a function:** the variable keeps its value between calls, because it lives for the whole program but is still only visible inside the function. It's initialised once (to 0 by default).
- **At file level (or on a function):** limits visibility to that file (internal linkage), which hides helpers from other files.

```c
int counter(void) {
    static int count = 0;   // initialised once
    return ++count;         // 1, 2, 3, ... on each call
}
```

## What is the difference between malloc() and calloc()?
@difficulty: easy
@tags: memory
@frequency: high
@important: true

| `malloc(size)` | `calloc(n, size)` |
|---|---|
| One argument: total bytes | Two arguments: number of elements and size of each |
| Memory is **not initialised** (garbage) | Memory is **zero-initialised** |
| Slightly faster | Slightly slower because of zeroing |

Both return `void*` (or `NULL` on failure) and are released with `free()`.

## What are dangling pointers, and how are they different from memory leaks?
@difficulty: medium
@tags: pointers, memory
@frequency: high
@important: true

- **Dangling pointer:** a pointer to memory that is no longer valid, e.g. after `free(p)` or pointing to a local variable whose function has returned. Using it is undefined behaviour.
- **Memory leak:** memory that is still allocated but no pointer refers to it any more, so it can never be freed.

They're opposites: a dangling pointer still exists but its memory is gone; a leak has memory that still exists but no pointer to it.

```c
int *p = malloc(sizeof(int));
free(p);      // p is now dangling
p = NULL;     // fix: reset after free

int *q = malloc(100);
q = NULL;     // leak: the 100 bytes can never be freed
```

## Convert a number to a string using sprintf()
@difficulty: easy
@tags: strings, program
@frequency: low

`sprintf` works like `printf`, but writes into a character array instead of the screen.

```c
#include <stdio.h>

int main(void) {
    int n = 12345;
    char str[20];
    sprintf(str, "%d", n);           // prefer snprintf(str, sizeof str, ...) to avoid overflow
    printf("String: %s\n", str);
    return 0;
}
```

## What is recursion in C?
@difficulty: easy
@tags: functions, recursion
@frequency: medium

A function that calls itself. It needs:

1. A **base case** that stops the recursion.
2. A **recursive case** that moves towards the base case.

Each call gets its own stack frame, so very deep recursion can overflow the stack.

```c
int factorial(int n) {
    if (n <= 1) return 1;        // base case
    return n * factorial(n - 1); // recursive case
}
```

## What is the difference between local and global variables?
@difficulty: easy
@tags: basics, scope
@frequency: medium

| Local | Global |
|---|---|
| Declared inside a function/block | Declared outside all functions |
| Visible only in that block | Visible to all functions after it (other files with `extern`) |
| Lives on the stack while the block runs | Lives for the whole program |
| Uninitialised value is garbage | Default-initialised to 0 |

If a local has the same name as a global, the local hides it inside that block.

## What are pointers and their uses?
@difficulty: easy
@tags: pointers
@frequency: high
@important: true

A pointer is a variable that stores the **address** of another variable.

```c
int x = 10;
int *p = &x;   // p holds x's address
*p = 20;       // dereference: x is now 20
```

Uses:
- Passing arguments by reference (changing the caller's variables).
- Dynamic memory allocation.
- Arrays and strings (array names decay to pointers).
- Building linked lists, trees and graphs.
- Function pointers for callbacks.

## What is typedef in C?
@difficulty: easy
@tags: basics
@frequency: medium

`typedef` creates an alias for an existing type. It makes complex types easier to read; it doesn't create a new type.

```c
typedef unsigned long ulong;
typedef struct Node {
    int data;
    struct Node *next;
} Node;               // now you can write "Node" instead of "struct Node"
```

## What are loops, and how do you write an infinite loop?
@difficulty: easy
@tags: control-flow
@frequency: low

Loops repeat a block while a condition holds: `for`, `while` and `do-while`.

Infinite loops (useful for servers, embedded main loops, game loops):

```c
for (;;) { }
while (1) { }
do { } while (1);
```

Exit them with `break`, `return` or `exit()`.

## What is the difference between type casting and type conversion?
@difficulty: easy
@tags: data-types
@frequency: medium

- **Type conversion (implicit):** the compiler converts automatically, usually to the wider type, e.g. `int + double → double`.
- **Type casting (explicit):** the programmer forces it with `(type)`, e.g. `(float)a / b` to avoid integer division.

Casting can lose data (`(int)3.9` is 3).

## What are header files and their uses?
@difficulty: easy
@tags: basics, preprocessor
@frequency: medium

Files ending in `.h` containing **declarations**: function prototypes, macros, types and `extern` variables. `#include` pastes them in so the compiler knows what exists before it's used.

- System headers: `#include <stdio.h>` (searched in system paths).
- Your own: `#include "myutils.h"` (searched in the current directory first).

Use **include guards** (`#ifndef X_H / #define X_H / #endif`) to avoid double inclusion.

## What are functions and their types?
@difficulty: easy
@tags: functions
@frequency: low

A function is a named block of code that does one task and can be reused.

- **Library functions:** `printf`, `strlen`, `sqrt`…
- **User-defined functions:** written by you.

By arguments and return value: no args/no return, args/no return, no args/return, args/return.

## What is the difference between a macro and a function?
@difficulty: medium
@tags: preprocessor, functions
@frequency: high
@important: true

| Macro | Function |
|---|---|
| Text substitution by the preprocessor | Compiled code that's called at runtime |
| No call overhead (can be faster) | Call overhead (unless inlined) |
| No type checking | Arguments are type-checked |
| Code grows at each use | One copy of the code |
| Arguments can be evaluated more than once | Each argument evaluated once |

```c
#define SQUARE(x) ((x) * (x))
SQUARE(i++)   // expands to ((i++) * (i++)): undefined behaviour
```

## What is the difference between declaration and definition?
@difficulty: easy
@tags: basics
@frequency: high
@important: true

- **Declaration** tells the compiler a name and its type exist: `extern int x;`, `int add(int, int);`. No memory is allocated.
- **Definition** actually creates it: `int x = 5;`, or a function with a body. Memory is allocated.

Something can be declared many times but defined only once.

## Compile-time errors vs runtime errors vs logical errors
@difficulty: easy
@tags: basics
@frequency: medium

- **Compile-time:** caught by the compiler, e.g. syntax errors, missing semicolons, type mismatches. The program doesn't build.
- **Runtime:** happen while running, e.g. division by zero, segmentation fault, null pointer dereference.
- **Logical:** the program runs but gives wrong results, e.g. `<` instead of `<=`. Only testing finds them.

## What is the difference between printf() and scanf()?
@difficulty: easy
@tags: io
@frequency: low

- `printf()` **writes** formatted output to the screen: `printf("%d", x);`
- `scanf()` **reads** formatted input from the keyboard and needs **addresses**: `scanf("%d", &x);`

Both use format specifiers (`%d`, `%f`, `%c`, `%s`). `printf` returns the number of characters printed; `scanf` returns the number of items read.

## What is the difference between = and ==?
@difficulty: easy
@tags: operators
@frequency: medium

- `=` is **assignment**: `x = 5` stores 5 in x.
- `==` is **comparison**: `x == 5` is 1 if equal, else 0.

Classic bug: `if (x = 5)` assigns and is always true. Writing `if (5 == x)` turns that typo into a compile error.

## What is the purpose of the sizeof operator?
@difficulty: easy
@tags: operators, data-types
@frequency: medium

`sizeof` gives the size in bytes of a type or variable, computed at **compile time** (except for variable-length arrays). It returns `size_t`.

```c
int arr[10];
size_t n = sizeof(arr) / sizeof(arr[0]);   // 10 elements
```

Careful: inside a function, an array parameter is a pointer, so `sizeof` gives the pointer size.

## What is a character array, and how is it different from a string?
@difficulty: easy
@tags: strings, arrays
@frequency: medium

A character array is any array of `char`. A **string** is a character array that ends with the null character `'\0'`.

```c
char a[3] = {'a', 'b', 'c'};   // char array, NOT a string (no '\0')
char s[] = "abc";              // string: 4 bytes including '\0'
```

String functions like `strlen` and `printf("%s")` read until `'\0'`, so passing a plain char array to them is undefined behaviour.

## What is the difference between while and do-while loops?
@difficulty: easy
@tags: control-flow
@frequency: medium

- `while` checks the condition **first**, so the body may run 0 times.
- `do-while` checks **after** the body, so it always runs at least once (handy for menus and input validation).

```c
do {
    printf("Enter a positive number: ");
    scanf("%d", &n);
} while (n <= 0);
```

## What are escape sequences? Give some examples.
@difficulty: easy
@tags: basics, strings
@frequency: low

Character combinations starting with `\` that represent special characters:

| Sequence | Meaning |
|---|---|
| `\n` | new line |
| `\t` | tab |
| `\\` | backslash |
| `\'` / `\"` | quote |
| `\0` | null character |
| `\r` | carriage return |
| `\a` | alert (bell) |

## How are arrays initialised in C?
@difficulty: easy
@tags: arrays
@frequency: low

```c
int a[5] = {1, 2, 3, 4, 5};   // full list
int b[5] = {1, 2};            // rest become 0 → {1, 2, 0, 0, 0}
int c[] = {1, 2, 3};          // size inferred as 3
int d[5] = {0};               // all zeros
int e[5] = {[2] = 7};         // designated initialiser (C99)
char s[] = "hi";              // {'h', 'i', '\0'}
int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
```

A local array with no initialiser contains garbage.

## What is the difference between ++i and i++?
@difficulty: easy
@tags: operators
@frequency: high
@important: true

- `++i` (**pre-increment**) increments first, then gives the new value.
- `i++` (**post-increment**) gives the old value, then increments.

```c
int i = 5;
int a = ++i;   // i = 6, a = 6
int b = i++;   // b = 6, i = 7
```

On their own as a statement (e.g. in a `for` loop) they do the same thing. Never use both on the same variable in one expression, like `i = i++`, which is undefined behaviour.

# Intermediate

## What is the difference between malloc(), calloc(), realloc() and free()?
@difficulty: medium
@tags: memory
@frequency: high
@important: true

All are in `<stdlib.h>` and work on heap memory:

- `malloc(bytes)`: allocates, **uninitialised**.
- `calloc(n, size)`: allocates `n × size` bytes, **zeroed**.
- `realloc(ptr, newSize)`: resizes a block. It may move it, so always use the returned pointer; the old contents are kept up to the smaller size.
- `free(ptr)`: releases the block. `free(NULL)` is safe; freeing twice is not.

```c
int *a = malloc(5 * sizeof *a);
int *tmp = realloc(a, 10 * sizeof *a);
if (tmp) a = tmp;     // don't write a = realloc(a, ...) or you leak on failure
free(a);
a = NULL;
```

## What is pointer arithmetic?
@difficulty: medium
@tags: pointers
@frequency: high
@important: true

Adding or subtracting an integer from a pointer moves it by that many **elements**, not bytes: `p + 1` moves by `sizeof(*p)` bytes.

```c
int arr[] = {10, 20, 30};
int *p = arr;
printf("%d\n", *(p + 2));   // 30 (address moved by 2 × 4 bytes)
p++;                        // now points to arr[1]
ptrdiff_t d = &arr[2] - p;  // 1 element apart
```

Allowed: pointer ± integer, pointer − pointer (same array), comparisons. Not allowed: adding two pointers, multiplying or dividing pointers.

## What is a double pointer?
@difficulty: medium
@tags: pointers
@frequency: medium

A pointer to a pointer (`int **pp`). It stores the address of another pointer.

Uses:
- Changing a pointer inside a function (e.g. inserting at the head of a linked list).
- Dynamic 2D arrays.
- `char **argv` in `main`.

```c
void allocate(int **p) {
    *p = malloc(sizeof(int));   // changes the caller's pointer
}
int *ptr = NULL;
allocate(&ptr);
```

## What is a void pointer?
@difficulty: medium
@tags: pointers
@frequency: high
@important: true

A generic pointer (`void *`) that can hold the address of any data type. You must cast it to a real type before dereferencing, and standard C doesn't allow arithmetic on it.

`malloc` returns `void *`, and `qsort`/`memcpy` take `void *` to work with any type.

```c
int x = 5;
void *vp = &x;
printf("%d\n", *(int *)vp);
```

## What are NULL, wild, dangling and void pointers?
@difficulty: medium
@tags: pointers
@frequency: high
@important: true

- **NULL pointer:** points to nothing on purpose (`int *p = NULL;`). Check before dereferencing.
- **Wild pointer:** declared but never initialised, so it holds a random address: `int *p;`
- **Dangling pointer:** pointed to memory that was freed or went out of scope.
- **Void pointer:** a generic `void *` that can point to any type.

Good habit: initialise pointers to `NULL` and reset them to `NULL` after `free`.

## What is the difference between an array and a pointer?
@difficulty: medium
@tags: pointers, arrays
@frequency: high
@important: true

| Array | Pointer |
|---|---|
| A block of elements; its name is not a variable you can reassign | A variable holding an address; it can be reassigned |
| `sizeof(arr)` = whole array size | `sizeof(p)` = pointer size (4 or 8) |
| Memory allocated where it's declared | Points to memory allocated elsewhere |
| `&arr` has type "pointer to array" | `&p` has type "pointer to pointer" |

In most expressions (and as function parameters) an array name **decays** to a pointer to its first element, which is why `arr[i]` and `*(arr + i)` are the same.

## What is the difference between strcpy() and strncpy()?
@difficulty: medium
@tags: strings
@frequency: medium

- `strcpy(dest, src)` copies until `'\0'`. It can overflow `dest` if `src` is too long.
- `strncpy(dest, src, n)` copies at most `n` characters. If `src` is longer, **dest is not null-terminated**; if shorter, the rest is padded with `'\0'`.

```c
strncpy(dest, src, sizeof dest - 1);
dest[sizeof dest - 1] = '\0';   // always terminate yourself
```

## What is the difference between strcmp() and strncmp()?
@difficulty: easy
@tags: strings
@frequency: low

- `strcmp(a, b)` compares whole strings.
- `strncmp(a, b, n)` compares at most the first `n` characters.

Both return 0 if equal, a negative value if `a < b`, a positive value if `a > b` (by character code). Don't compare strings with `==`, which compares addresses.

## What is the difference between stack memory and heap memory?
@difficulty: medium
@tags: memory
@frequency: high
@important: true

| Stack | Heap |
|---|---|
| Local variables and function call frames | `malloc`/`calloc`/`realloc` memory |
| Managed automatically, freed when the function returns | Managed by you: must `free()` |
| Very fast (moving the stack pointer) | Slower (allocator bookkeeping) |
| Small and fixed (a few MB) → stack overflow | Large, limited by system memory |
| Size must be known at compile time (except VLAs) | Size can be decided at runtime |

## How do you convert a string to a number in C?
@difficulty: easy
@tags: strings
@frequency: low

- `atoi("123")` → `int`, `atol`, `atof` → `double`. Simple, but there's no way to detect errors.
- `strtol(s, &end, 10)` / `strtod`: better, because they report where parsing stopped and set `errno` on overflow.
- `sscanf(s, "%d", &n)`: returns how many values it read.

```c
char *end;
long n = strtol("42abc", &end, 10);   // n = 42, end points to "abc"
```

## What are reserved keywords?
@difficulty: easy
@tags: basics
@frequency: low

Words with a fixed meaning that can't be used as identifiers. C89 has 32: `auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while`. Later standards added more (`inline`, `restrict`, `_Bool`, `_Atomic`…).

## What is a structure?
@difficulty: easy
@tags: struct
@frequency: high
@important: true

A user-defined type that groups variables of **different types** under one name.

```c
struct Student {
    int roll;
    char name[50];
    float marks;
};
struct Student s1 = {1, "Asha", 91.5};
printf("%s\n", s1.name);   // use -> with a pointer: sp->name
```

Its size is at least the sum of its members, and often more because of **padding** for alignment.

## What is a union?
@difficulty: medium
@tags: struct, union
@frequency: high
@important: true

Like a struct, but **all members share the same memory**. Its size is that of the largest member, and only one member holds a meaningful value at a time.

```c
union Data { int i; float f; char c; };   // sizeof = 4
union Data d;
d.i = 10;
d.f = 2.5f;   // overwrites i
```

Used to save memory, for type punning, and for variant types (often a struct with a "tag" plus a union).

**Struct vs union:** a struct gives each member its own memory (size ≈ sum); a union shares one block (size = largest).

## What are l-values and r-values?
@difficulty: medium
@tags: basics, operators
@frequency: medium

- **l-value:** refers to a memory location and can appear on the **left** of `=`: variables, `arr[i]`, `*p`.
- **r-value:** a temporary value that can only appear on the right: `5`, `a + b`, a function's return value.

`10 = x;` and `(a + b) = 5;` are errors because the left side isn't an l-value.

## What is the difference between call by value and call by reference?
@difficulty: easy
@tags: functions, pointers
@frequency: high
@important: true

- **Call by value:** the function gets a **copy**, so changes don't affect the caller. C always passes arguments this way.
- **Call by reference:** the function works on the caller's variable. In C you get this by passing a **pointer** (the address is copied, but through it you change the original).

```c
void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }
swap(&x, &y);   // x and y really swap
```

## What is the sleep() function?
@difficulty: easy
@tags: library
@frequency: low

It pauses the program for a time. It isn't standard C:

- On Linux/macOS: `sleep(seconds)` and `usleep(microseconds)` from `<unistd.h>`.
- On Windows: `Sleep(milliseconds)` from `<windows.h>`.

## What are enumerations?
@difficulty: easy
@tags: data-types
@frequency: medium

`enum` defines a set of named integer constants, making code more readable than magic numbers. Values start at 0 and go up by 1 unless you set them.

```c
enum Color { RED, GREEN = 5, BLUE };   // 0, 5, 6
enum Color c = BLUE;
```

## What is the volatile keyword?
@difficulty: medium
@tags: keywords
@frequency: high
@important: true

`volatile` tells the compiler the variable can change **outside the program's control**, so it must re-read it from memory every time and not optimise those reads away.

Used for hardware registers, variables changed by interrupt handlers or signal handlers, and memory shared with other hardware.

```c
volatile int flag = 0;   // set by an interrupt
while (!flag) { }        // without volatile this could become an infinite loop
```

It does **not** make access thread-safe or atomic.

## Print the Fibonacci series with and without recursion
@difficulty: easy
@tags: program, recursion
@frequency: high
@important: true

```c
// Without recursion: O(n) time, O(1) space
void fibIterative(int n) {
    int a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        printf("%d ", a);
        int next = a + b;
        a = b;
        b = next;
    }
}

// With recursion: O(2^n) time, because subproblems are recomputed
int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
void fibRecursive(int n) {
    for (int i = 0; i < n; i++) printf("%d ", fib(i));
}
```

## Check whether a number is prime
@difficulty: easy
@tags: program, math
@frequency: medium

Only check divisors up to √n.

```c
#include <stdbool.h>

bool isPrime(int n) {
    if (n < 2) return false;
    if (n % 2 == 0) return n == 2;
    for (int i = 3; (long long)i * i <= n; i += 2)
        if (n % i == 0) return false;
    return true;
}
```

O(√n) time, O(1) space.

## How is source code different from object code?
@difficulty: easy
@tags: compilation
@frequency: low

- **Source code:** the human-readable `.c` file you write.
- **Object code:** the compiler's machine-code output (`.o` / `.obj`). It isn't runnable yet; the **linker** combines object files and libraries into an executable.

Pipeline: preprocess → compile → assemble → link.

## What is static vs dynamic memory allocation?
@difficulty: easy
@tags: memory
@frequency: medium

- **Static (compile-time):** size fixed when you write the code, e.g. `int arr[100];` or global/static variables. Managed automatically.
- **Dynamic (runtime):** size decided while running, with `malloc`/`calloc`/`realloc`, on the heap. You must `free` it.

## What is pass-by-reference in functions?
@difficulty: easy
@tags: functions, pointers
@frequency: low

Passing a variable's **address** so the function can modify the original. C only has pass-by-value, so you simulate it with pointers: the function receives a copy of the address and changes the variable through `*`.

Typical uses: swapping values, returning several results, and avoiding copies of large structs.

## What is a memory leak, and how do you avoid it?
@difficulty: medium
@tags: memory
@frequency: high
@important: true

A memory leak happens when heap memory is allocated but never freed, usually because the last pointer to it was lost. Long-running programs then keep using more memory.

How to avoid it:
- Every `malloc`/`calloc` has a matching `free` on every path, including error paths.
- Don't overwrite the only pointer to a block (watch out for `p = realloc(p, …)`).
- Free nested allocations (each node of a list) before the container.
- Use tools like **Valgrind** or AddressSanitizer (`-fsanitize=address`) to find leaks.

## What are command line arguments?
@difficulty: easy
@tags: functions
@frequency: medium

Values passed to the program when it's started, received by `main`:

```c
int main(int argc, char *argv[]) {
    // ./app hello 5  →  argc = 3, argv[0] = "./app", argv[1] = "hello", argv[2] = "5"
    for (int i = 0; i < argc; i++) printf("%s\n", argv[i]);
    return 0;
}
```

Arguments are always strings, so convert them with `atoi`/`strtol`.

## What is the auto keyword?
@difficulty: easy
@tags: storage-classes, keywords
@frequency: low

`auto` is the default storage class for local variables: block scope, automatic lifetime (created on entry, destroyed on exit), garbage value if not initialised. Since it's the default, nobody writes it. (In C23 `auto` can also infer a type, like C++.)

## Print "Hello-World" without using a semicolon
@difficulty: easy
@tags: program, trick
@frequency: medium

Put the call where a condition goes, since a condition doesn't need a semicolon.

```c
#include <stdio.h>

int main(void) {
    if (printf("Hello-World")) { }
}
```

`while (!printf("Hello-World")) { }` and `switch (printf("Hello-World")) { }` work too.

## Swap two numbers without a third variable
@difficulty: easy
@tags: program, operators
@frequency: high
@important: true

```c
// Arithmetic (can overflow for large values)
a = a + b;
b = a - b;
a = a - b;

// XOR (no overflow; breaks if a and b are the same variable)
a = a ^ b;
b = a ^ b;
a = a ^ b;
```

## Check whether a string is a palindrome
@difficulty: easy
@tags: program, strings
@frequency: medium

Two pointers from both ends.

```c
#include <string.h>
#include <stdbool.h>

bool isPalindrome(const char *s) {
    int i = 0, j = (int)strlen(s) - 1;
    while (i < j) {
        if (s[i++] != s[j--]) return false;
    }
    return true;
}
```

O(n) time, O(1) space.

## Explain modifiers in C
@difficulty: easy
@tags: data-types
@frequency: low

Modifiers change the range or size of basic types:

- `signed` / `unsigned`: whether negative values are allowed. `unsigned int` doubles the positive range.
- `short` / `long` / `long long`: change the size.

Examples: `unsigned char` (0–255), `short int`, `long long int` (at least 64 bits), `long double`.

# Experienced

## Print the factorial of a number using recursion
@difficulty: easy
@tags: program, recursion
@frequency: medium

```c
unsigned long long factorial(int n) {
    if (n <= 1) return 1;            // base case: 0! = 1! = 1
    return n * factorial(n - 1);
}
```

O(n) time and O(n) stack. Even `unsigned long long` overflows after 20!.

## Check an Armstrong number
@difficulty: easy
@tags: program, math
@frequency: medium

A number equal to the sum of its digits each raised to the power of the number of digits, e.g. 153 = 1³ + 5³ + 3³.

```c
#include <stdbool.h>

bool isArmstrong(int n) {
    int digits = 0;
    for (int t = n; t > 0; t /= 10) digits++;
    long sum = 0;
    for (int t = n; t > 0; t /= 10) {
        long p = 1;
        for (int i = 0; i < digits; i++) p *= t % 10;
        sum += p;
    }
    return sum == n;
}
```

## Reverse a number
@difficulty: easy
@tags: program, math
@frequency: medium

```c
int reverse(int n) {
    int rev = 0;
    while (n != 0) {
        rev = rev * 10 + n % 10;   // append the last digit
        n /= 10;                   // drop the last digit
    }
    return rev;                    // can overflow for large n
}
```

O(number of digits) time.

## What is the use of the extern storage specifier?
@difficulty: medium
@tags: storage-classes
@frequency: high
@important: true

`extern` **declares** a variable or function that is **defined in another file**, so several files can share one global.

```c
// globals.c
int counter = 0;          // definition

// main.c
extern int counter;       // declaration: no memory allocated here
```

Functions are `extern` by default. The usual pattern is to put `extern` declarations in a header and the single definition in one `.c` file.

## printf() and scanf() and format specifiers
@difficulty: easy
@tags: io
@frequency: medium

`printf` prints formatted output; `scanf` reads formatted input into **addresses**. Format specifiers tell them the type:

| Specifier | Type |
|---|---|
| `%d` / `%i` | int |
| `%u` | unsigned int |
| `%ld`, `%lld` | long, long long |
| `%f` | float/double in printf, float in scanf (`%lf` for double) |
| `%c` | char |
| `%s` | string |
| `%x`, `%o` | hex, octal |
| `%p` | pointer |
| `%%` | a literal % |

Width and precision: `%5d` (width 5), `%.2f` (2 decimals). `scanf("%s")` stops at whitespace and can overflow, so use a width like `%49s`.

## What are near, far and huge pointers?
@difficulty: medium
@tags: pointers
@frequency: low

They're a leftover from **16-bit DOS / segmented memory** (Turbo C), not standard C:

- **near:** 16-bit, points within the current 64 KB segment.
- **far:** 32-bit (segment + offset), can point outside the segment, but arithmetic only changes the offset.
- **huge:** like far, but normalised so arithmetic and comparisons work across segments.

On modern 32/64-bit systems with flat memory, all pointers are just pointers.

## What are the file operations in C?
@difficulty: medium
@tags: files, io
@frequency: medium

Using `FILE *` from `<stdio.h>`:

- **Open/close:** `fopen(name, mode)` with modes `"r"`, `"w"`, `"a"`, `"r+"`, `"rb"`… and `fclose(fp)`.
- **Read:** `fgetc`, `fgets`, `fscanf`, `fread`.
- **Write:** `fputc`, `fputs`, `fprintf`, `fwrite`.
- **Position:** `fseek`, `ftell`, `rewind`.
- **Status:** `feof`, `ferror`.

```c
FILE *fp = fopen("data.txt", "w");
if (fp == NULL) { perror("fopen"); return 1; }
fprintf(fp, "Hello\n");
fclose(fp);
```

## Check whether a linked list is circular
@difficulty: medium
@tags: program, linked-list
@frequency: low

A list is **circular** if walking from the head comes back to the head.

```c
#include <stdbool.h>

bool isCircular(struct Node *head) {
    if (head == NULL) return true;          // empty list counts as circular by convention
    struct Node *cur = head->next;
    while (cur != NULL && cur != head) cur = cur->next;
    return cur == head;
}
```

To detect **any** cycle (not necessarily back to the head), use Floyd's slow/fast pointers.

## Merge two sorted linked lists
@difficulty: medium
@tags: program, linked-list
@frequency: medium

Use a dummy node and always attach the smaller head.

```c
struct Node *merge(struct Node *a, struct Node *b) {
    struct Node dummy = {0, NULL};
    struct Node *tail = &dummy;
    while (a && b) {
        if (a->data <= b->data) { tail->next = a; a = a->next; }
        else                    { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b;   // attach the rest
    return dummy.next;
}
```

O(m + n) time, O(1) extra space.

## What is the difference between getc(), getchar(), getch() and getche()?
@difficulty: easy
@tags: io
@frequency: low

| Function | Reads from | Waits for Enter? | Echoes? | Standard? |
|---|---|---|---|---|
| `getc(fp)` | any stream / file | yes (for stdin) | yes | yes |
| `getchar()` | stdin (= `getc(stdin)`) | yes | yes | yes |
| `getch()` | keyboard | no | no | no (`conio.h`, Windows/Turbo C) |
| `getche()` | keyboard | no | yes | no (`conio.h`) |

# Extra

## Explain the storage classes in C
@difficulty: medium
@tags: storage-classes
@frequency: high
@important: true

| Class | Scope | Lifetime | Default value |
|---|---|---|---|
| `auto` | Block | Block | Garbage |
| `register` | Block | Block | Garbage (hint to keep it in a register; you can't take `&`) |
| `static` | Block or file | Whole program | 0 |
| `extern` | Global | Whole program | 0 (defined elsewhere) |

A `static` local keeps its value between calls; a `static` global is visible only in its own file.

## What is undefined behaviour? Give examples.
@difficulty: medium
@tags: ub
@frequency: medium

Code whose behaviour the C standard doesn't define, so the compiler may do anything: crash, give odd results, or appear to work. Examples:

- Dereferencing `NULL` or a dangling pointer
- Out-of-bounds array access
- Signed integer overflow
- Modifying a variable twice without a sequence point: `i = i++ + 1;`
- Using an uninitialised local variable
- Freeing the same pointer twice
