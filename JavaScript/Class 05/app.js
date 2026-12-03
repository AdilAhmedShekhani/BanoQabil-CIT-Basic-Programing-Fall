alert("Hello");

// Function Create 
function greet(name) {
    console.log("Hello" + name)
}

greet("Adil");
greet("Mohsin")

// Function with Return

// function add(a, b) {
//     return a + b;
// }

// let result = add(10, 20);

// Multiply
// console.log(result);
// function add(a, b) {
//     return a + b;
// }

// let result = add(10, 20);
// console.log(result);

// Loops and Its Type

// For Loop (When we know the ending point)

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// while loop (always start if condition are true)

// let i = 1;

// while (i <= 5) {
//     console.log(i);
//     i++;
// }

// do..while loop (First execute then check condition)

// let i = 1;

// do {
//     console.log(i);
//     i++;
// }
// while (i <= 5);

// For of Loop (Loop in Array)

// let fruits = ["Apple", "Mango", "Banana"];
// for (let fruit of fruits) {
//     console.log(fruit);
// }

// For.. in Loop (Uses in Objects)

let student = {
    name: "Ali",
    age: 20,
    city: "karachi"
};

for (let key in student) {
    console.log(key, student[key]);
}
