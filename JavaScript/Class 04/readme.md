# JavaScript Class – Increment, Decrement, and Arithmetic Operators

## Class Overview

In this class, we learned how to use **increment (`++`)** and **decrement (`--`)** operators in JavaScript. We also practised arithmetic operators and displayed the results in the browser console and on the webpage.

## 1. Increment Operator (`++`)

The increment operator increases a variable's value by **1**.

```javascript
let number = 5;

number++;
console.log(number); // 6
```

## 2. Decrement Operator (`--`)

The decrement operator decreases a variable's value by **1**.

```javascript
let number = 5;

number--;
console.log(number); // 4
```

## 3. Arithmetic Operators

| Operator | Name | Example | Result |
|---|---|---|---|
| `+` | Addition | `5 + 3` | 8 |
| `-` | Subtraction | `5 - 3` | 2 |
| `*` | Multiplication | `5 * 3` | 15 |
| `/` | Division | `6 / 3` | 2 |
| `%` | Modulus (remainder) | `5 % 2` | 1 |
| `**` | Exponentiation (power) | `2 ** 3` | 8 |

## 4. Pre-Increment and Post-Increment

### Post-Increment (`number++`)

The current value is used first. The variable is increased by 1 afterwards.

```javascript
let number = 5;

console.log(number++); // 5
console.log(number);   // 6
```

### Pre-Increment (`++number`)

The variable is increased by 1 first. The updated value is then used.

```javascript
let number = 5;

console.log(++number); // 6
console.log(number);   // 6
```

## 5. Pre-Decrement and Post-Decrement

### Post-Decrement (`number--`)

The current value is used first. The variable is decreased by 1 afterwards.

```javascript
let number = 5;

console.log(number--); // 5
console.log(number);   // 4
```

### Pre-Decrement (`--number`)

The variable is decreased by 1 first. The updated value is then used.

```javascript
let number = 5;

console.log(--number); // 4
console.log(number);   // 4
```

## 6. Displaying Results with `console.log()`

Use `console.log()` to display results in the browser's Developer Console.

```javascript
let a = 10;
let b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
```

**How to see the output:**
1. Open your HTML file in the browser using Live Server.
2. Right-click on the webpage and select **Inspect**.
3. Open the **Console** tab.
4. You will see the results printed by `console.log()`.

## 7. Displaying Results with `document.write()`

Use `document.write()` to display text and results directly on the webpage.

```javascript
let a = 10;
let b = 5;

document.write("<h2>Arithmetic Results</h2>");
document.write("Addition: " + (a + b) + "<br>");
document.write("Subtraction: " + (a - b) + "<br>");
document.write("Multiplication: " + (a * b) + "<br>");
document.write("Division: " + (a / b) + "<br>");
```

**Note:** `document.write()` is suitable for simple classroom practice. If it is called after a webpage has finished loading, it can replace the whole page. In larger projects, developers usually use other methods to update webpage content.

## 8. Class Task – Create an Arithmetic Table

Create a JavaScript program that displays an arithmetic table using the operators you learned in class.

Your task must:

1. Create two variables and assign them numeric values.
2. Perform addition, subtraction, multiplication, division, and modulus.
3. Use increment and decrement operators.
4. Display every result using `console.log()`.
5. Also display the results on the webpage using `document.write()`.
6. Organise the output like a table with clear labels.

### Example of the Expected Webpage Output

| Operation | Result |
|---|---:|
| Addition | 15 |
| Subtraction | 5 |
| Multiplication | 50 |
| Division | 2 |
| Modulus | 0 |
| Increment | 11 |
| Decrement | 9 |

*These values are only an example. Use your own numbers and calculate the correct results.*

## 9. Submission Checklist

Before submitting your work, make sure:

- [ ] Your JavaScript code runs without errors.
- [ ] You have used arithmetic operators.
- [ ] You have practised increment and decrement.
- [ ] All results appear in the browser Console.
- [ ] All results also appear on the webpage using `document.write()`.
- [ ] Your output is organised and easy to read.

## Important Instructions

- Write the code yourself and understand what each line does.
- Do not just copy the example output.
- Use meaningful variable names.
- Check your calculations before submitting.
- If you face an error, read the error message and try to fix it.

**Keep practising. The more you write JavaScript code, the more confident you will become!**
