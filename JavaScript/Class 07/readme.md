# JavaScript Class – Conditions, Comparison, Logical Operators, and Truthy/Falsy Values

## Class Overview
In this class, we learned how JavaScript makes decisions using conditions.

Topics:
- `if`, `if...else`, and `else if`
- Nested `if` statements
- Comparison operators
- Logical operators: `&&`, `||`, `!`
- Truthy and falsy values
- Using `prompt()` with conditions

## 1. What Is a Condition?
A condition gives either `true` or `false`.

```javascript
if (true) {
    alert("Good");
}
```

The code inside `if` runs only when its condition is true.

## 2. The `if` Statement
Use `if` when code should run only if a condition is true.

```javascript
var city = prompt("The city of lights?");

if (city === "karachi") {
    alert("Correct");
}
```

`prompt()` asks the user for input. JavaScript checks whether the answer exactly matches `"karachi"`. JavaScript is case-sensitive, so `"Karachi"` and `"karachi"` are different.

### Another Example

```javascript
var gender = prompt("Please enter your gender");

if (gender === "Male") {
    alert("Welcome Sir");
}

if (gender === "Female") {
    alert("Welcome Ma'am");
}
```

## 3. Store a Message in a Variable

```javascript
var gender = prompt("Please enter your gender");
var message = "Please enter a correct option";

if (gender === "Male") {
    message = "Welcome Sir";
}

if (gender === "Female") {
    message = "Welcome Ma'am";
}

alert(message);
```

The variable starts with a default message. A matching condition changes it.

## 4. Comparison Operators
Comparison operators compare values. The result is `true` or `false`.

| Operator | Meaning | Example |
|---|---|---|
| `==` | Equal in value (allows type conversion) | `5 == "5"` → `true` |
| `===` | Equal in value and type | `5 === "5"` → `false` |
| `!=` | Not equal in value (allows type conversion) | `5 != "6"` → `true` |
| `!==` | Not equal in value or type | `5 !== "5"` → `true` |
| `>` | Greater than | `10 > 5` → `true` |
| `<` | Less than | `3 < 8` → `true` |
| `>=` | Greater than or equal to | `5 >= 5` → `true` |
| `<=` | Less than or equal to | `4 <= 5` → `true` |

### `==` vs `===`

```javascript
console.log(5 == "5");  // true
console.log(5 === "5"); // false
```

`==` allows type conversion. `===` checks both value and type. Usually prefer `===`.

### Age Example

```javascript
var age = 21;

if (age <= 20) {
    console.log("Eligible");
}
```

The condition is false, so no message appears.

## 5. The `if...else` Statement
Use `else` to run another block when the `if` condition is false.

```javascript
var age = 22;

if (age <= 20) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}
```

Output: `Not Eligible`

## 6. The `else if` Statement
Use `else if` to check more than one possible condition.

```javascript
var item = prompt("What should we bring?");

if (item === "Dahi") {
    console.log("Le aana");
} else if (item === "Dhoodh") {
    console.log("Acha, le aao");
} else if (item === "Bread") {
    console.log("Bhai, le aao yaar");
} else {
    console.log("Bhai, kuch bhi le aao");
}
```

JavaScript checks conditions from top to bottom. The first matching block runs. If none match, `else` runs.

## 7. Nested `if` Statements
An `if` statement inside another `if` statement is called a nested `if`. The next question is asked only if the previous condition is true.

```javascript
var language = prompt("Enter your language");

if (language === "javascript") {
    var city = prompt("Enter your city");

    if (city === "karachi") {
        var experience = prompt("Enter your experience");

        if (experience === "2 years") {
            console.log("Congratulations, you are hired");
        } else {
            console.log("You need more experience");
        }
    } else {
        console.log("Please apply from Karachi");
    }
} else {
    console.log("Learn JavaScript first");
}
```

Step by step:
1. Enter your language.
2. If it matches, enter your city.
3. If the city matches, enter your experience.
4. The hiring message appears only if all three answers match.

## 8. Logical Operators

### AND (`&&`)
AND is true only when both conditions are true.

```javascript
var age = 25;
var city = "Karachi";

if (age >= 18 && city === "Karachi") {
    console.log("Condition matched");
}
```

If the first condition is false, JavaScript does not need to check the second one. This is called short-circuit evaluation.

### OR (`||`)
OR is true when at least one condition is true.

```javascript
var city = "Lahore";

if (city === "Karachi" || city === "Lahore") {
    console.log("Welcome");
}
```

If the first condition is true, JavaScript does not need to check the second one.

### NOT (`!`)
NOT reverses a boolean value.

```javascript
var isLoggedIn = false;

console.log(!isLoggedIn); // true
```

## 9. Truthy and Falsy Values

JavaScript treats some values as false when they are used in a condition. These are the six falsy values:

| Falsy value | Meaning |
|---|---|
| `false` | Boolean false |
| `0` | Number zero |
| `""` | Empty string |
| `null` | Intentional absence of a value |
| `undefined` | A value that has not been assigned |
| `NaN` | Not a Number |

Most other values are truthy, including `"Hello"`, `"0"`, `10`, `[]`, and `{}`.

```javascript
if ("Hello") {
    console.log("This is truthy");
}

if (0) {
    console.log("This will not run");
}
```

The first message appears. The second does not.

## 10. OR (`||`) with a Default Value

OR can provide a default value when the first value is falsy.

```javascript
var userName = prompt("Enter your username") || "Not Provided";

console.log(userName);
```

- If the user enters `Adil`, `userName` becomes `"Adil"`.
- If the input is empty or the user clicks Cancel, the fallback `"Not Provided"` is used.
- `prompt()` returns text for entered input and `null` when Cancel is clicked.

## 11. AND (`&&`) with Values

AND can work with values, not only true/false conditions.

```javascript
var userName = prompt("Enter your username") || "Not Provided";

var isAvailable = userName && "yes";

console.log(isAvailable);
console.log(userName);
```

- If `userName` is truthy, `isAvailable` becomes `"yes"`.
- If `userName` is falsy, the AND expression returns that falsy value.
- In this exact example, `userName` always has a non-empty value because of the `"Not Provided"` fallback. Therefore, `isAvailable` becomes `"yes"`.

Remember:
- `||` returns the first truthy value, or the last value if none are truthy.
- `&&` returns the first falsy value, or the last value if all are truthy.

## 12. Quick Revision

| Topic | Use |
|---|---|
| `if` | Run code when a condition is true |
| `else` | Run code when `if` is false |
| `else if` | Check another condition |
| Nested `if` | Put a condition inside another condition |
| `===` | Compare value and type |
| `!==` | Check whether value or type is different |
| `>` / `<` | Greater than / less than |
| `>=` / `<=` | Greater/less than or equal to |
| `&&` | AND – both conditions must be true |
| `||` | OR – at least one condition must be true |
| `!` | NOT – reverses a boolean |

## 13. Class Practice Tasks

Create a JavaScript file. Use `prompt()` for input and `console.log()` or `alert()` for output.

1. Ask for a city. If it is `"Karachi"`, show `"Welcome to the City of Lights"`.
2. Ask for age. If age is 18 or above, show `"Eligible"`; otherwise show `"Not Eligible"`. (Remember: `prompt()` returns text, so convert the input to a number.)
3. Ask for a number. Check whether it is greater than, less than, or equal to 10.
4. Ask for a username. If it is empty, use `"Guest"` as the default.
5. Ask for city and age. Use `&&` to check whether the city is `"Karachi"` and age is 18 or above.
6. Use `||` to accept either `"javascript"` or `"JavaScript"`.
7. Check student marks using `if...else if...else`: 80 or above = Excellent, 60 or above = Good, 40 or above = Pass, below 40 = Fail.
8. Create a nested `if` program that asks for language, then city, then experience. Show a message only when all answers match your chosen values.
9. Use `!` to check whether a user is not logged in.
10. Use `console.log()` to check the truthy/falsy behaviour of `""`, `0`, `false`, `undefined`, `NaN`, `null`, `"0"`, and `[]`.

## 14. Important Instructions

- Type the examples yourself in VS Code.
- Run your file using Live Server.
- Open the browser Console to check `console.log()` results.
- Remember that JavaScript is case-sensitive.
- Use `===` for strict comparisons in most cases.
- If you compare an age or marks entered through `prompt()`, convert the input to a number using `Number()`.
- Check your opening and closing curly braces `{ }`.
- Change input values and test different conditions.

**Keep practising! Conditions help your programs make decisions.**
