# JavaScript Arrays and Array Methods

## Class Overview

In this class, we learned about **Arrays** in JavaScript and these useful array methods:

- `push()`
- `pop()`
- `shift()`
- `unshift()`
- `splice()`
- `slice()`

Let's understand each method with small steps and simple examples.

---

## 1. What Is an Array?

An array stores multiple values in one variable.

```javascript
let fruits = ["Apple", "Mango", "Banana", "Orange"];

console.log(fruits);
```

**Output:**
```text
["Apple", "Mango", "Banana", "Orange"]
```

Every item has an index number. Array indexes start from **0**.

```javascript
let fruits = ["Apple", "Mango", "Banana"];

console.log(fruits[0]); // Apple
console.log(fruits[1]); // Mango
console.log(fruits[2]); // Banana
```

---

## 2. `push()` – Add an Item at the End

`push()` adds one or more items to the end of an array.

```javascript
let fruits = ["Apple", "Mango", "Banana"];

fruits.push("Orange");

console.log(fruits);
```

**Output:**
```text
["Apple", "Mango", "Banana", "Orange"]
```

---

## 3. `pop()` – Remove an Item from the End

`pop()` removes the last item from an array.

```javascript
let fruits = ["Apple", "Mango", "Banana"];

fruits.pop();

console.log(fruits);
```

**Output:**
```text
["Apple", "Mango"]
```

You can also store the removed item in a variable:

```javascript
let fruits = ["Apple", "Mango", "Banana"];

let removedFruit = fruits.pop();

console.log(removedFruit); // Banana
console.log(fruits);       // ["Apple", "Mango"]
```

---

## 4. `shift()` – Remove an Item from the Start

`shift()` removes the first item from an array.

```javascript
let fruits = ["Apple", "Mango", "Banana"];

fruits.shift();

console.log(fruits);
```

**Output:**
```text
["Mango", "Banana"]
```

---

## 5. `unshift()` – Add an Item at the Start

`unshift()` adds one or more items to the beginning of an array.

```javascript
let fruits = ["Apple", "Mango", "Banana"];

fruits.unshift("Orange");

console.log(fruits);
```

**Output:**
```text
["Orange", "Apple", "Mango", "Banana"]
```

---

## 6. `splice()` – Add, Remove, or Replace Items

`splice()` can add, remove, or replace items in an array.

### A. Remove Items

Syntax:

```javascript
array.splice(startIndex, deleteCount);
```

Example:

```javascript
let fruits = ["Apple", "Mango", "Banana", "Orange"];

fruits.splice(1, 2);

console.log(fruits);
```

**Output:**
```text
["Apple", "Orange"]
```

**Explanation:**
- `1` is the starting index.
- `2` means remove two items.
- `"Mango"` and `"Banana"` are removed.

### B. Add an Item

Syntax:

```javascript
array.splice(startIndex, 0, item);
```

Example:

```javascript
let fruits = ["Apple", "Mango", "Banana"];

fruits.splice(1, 0, "Orange");

console.log(fruits);
```

**Output:**
```text
["Apple", "Orange", "Mango", "Banana"]
```

**Explanation:**
- `1` is the position where we want to add the item.
- `0` means do not remove any item.
- `"Orange"` is the new item.

### C. Replace an Item

Example:

```javascript
let fruits = ["Apple", "Mango", "Banana"];

fruits.splice(1, 1, "Orange");

console.log(fruits);
```

**Output:**
```text
["Apple", "Orange", "Banana"]
```

The item at index `1` (`"Mango"`) is replaced with `"Orange"`.

**Remember:** `splice()` changes the original array.

---

## 7. `slice()` – Get a Part of an Array

`slice()` returns a selected part of an array. It does not change the original array.

Syntax:

```javascript
array.slice(startIndex, endIndex);
```

The `endIndex` is not included in the result.

Example:

```javascript
let fruits = ["Apple", "Mango", "Banana", "Orange"];

let selectedFruits = fruits.slice(1, 3);

console.log(selectedFruits);
console.log(fruits);
```

**Output:**
```text
["Mango", "Banana"]
["Apple", "Mango", "Banana", "Orange"]
```

**Explanation:**
- `1` is the starting index.
- `3` is the ending index, but it is not included.
- The original array stays unchanged.

---

## 8. Quick Revision

| Method | What does it do? |
|---|---|
| `push()` | Adds item(s) at the end |
| `pop()` | Removes the last item |
| `shift()` | Removes the first item |
| `unshift()` | Adds item(s) at the start |
| `splice()` | Adds, removes, or replaces items |
| `slice()` | Returns a selected part of an array |

## 9. Class Practice Tasks

Create a JavaScript file and complete these tasks.

1. Create an array named `students` with five student names. Print it using `console.log()`.
2. Add one more student at the end using `push()`.
3. Remove the last student using `pop()`.
4. Remove the first student using `shift()`.
5. Add a new student at the beginning using `unshift()`.
6. Use `splice()` to remove two items from the array.
7. Use `splice()` to add a new student at index `2` without removing any item.
8. Use `splice()` to replace one student name with another name.
9. Use `slice()` to get the first three items into a new array.
10. Print both the original array and the new sliced array using `console.log()`.

## 10. Important Instructions

- Write each example in your own JavaScript file.
- Run your code and check the output in the browser Console.
- Try changing the values and index numbers.
- Remember that array indexes start from `0`.
- Remember that `splice()` changes the original array, but `slice()` does not.
- Practise each method step by step.

**Keep practising! The best way to learn JavaScript is by writing code yourself.**
