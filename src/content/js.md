# JavaScript

## What is a closure?
@difficulty: easy
@tags: closures, scope
@frequency: high
@important: true

A function that **remembers the variables of the scope it was created in**, even after that outer function has returned.

```js
function counter() {
  let count = 0
  return () => ++count
}
const next = counter()
next() // 1
next() // 2
```

Used for data privacy, function factories, memoisation, and callbacks.

## Explain the event loop.
@difficulty: medium
@tags: event-loop, async
@frequency: high
@important: true

JS is single-threaded. The event loop:

1. Runs everything on the **call stack**.
2. When the stack is empty, drains the entire **microtask queue** (Promise callbacks, `queueMicrotask`).
3. Takes **one macrotask** (`setTimeout`, I/O, events), runs it, then repeats.

```js
console.log(1)
setTimeout(() => console.log(2))
Promise.resolve().then(() => console.log(3))
console.log(4)
// 1 4 3 2
```

## `var` vs `let` vs `const`?
@difficulty: easy
@tags: scope, hoisting
@frequency: high
@important: true

| | Scope | Hoisting | Re-assign | Re-declare |
|---|---|---|---|---|
| `var` | Function | Hoisted, initialised `undefined` | | |
| `let` | Block | Hoisted, in **TDZ** until declared | | |
| `const` | Block | Hoisted, in **TDZ** | | |

`const` objects can still be mutated: only the binding is constant.

## How does `this` work?
@difficulty: medium
@tags: this
@frequency: medium

Decided by **how a function is called**:

- `obj.fn()` → `obj`
- plain `fn()` → `undefined` in strict mode (global object otherwise)
- `new Fn()` → the new object
- `fn.call/apply/bind(x)` → `x`
- **Arrow functions** don't have their own `this`: they use the enclosing scope's.

## `==` vs `===`?
@difficulty: easy
@tags: basics
@frequency: high
@important: true

`===` checks value **and** type with no conversion. `==` performs type coercion first (`'1' == 1` is `true`, `null == undefined` is `true`). Prefer `===`.
