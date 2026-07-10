// String

let name = "Lance";

// Number

let age = 19;

// Boolean

let isStudent = true;

// Array

let favoriteColors = ["blue", "green", "red"];

// Date

let currentDate = new Date();

// Display the values 

console.log("Name:", name);
console.log("Age:", age);
console.log("Is Student:", isStudent);
console.log("Favorite Colors:", favoriteColors);
console.log("Current Date:", currentDate);

// Display the data types

console.log("Type of name:", typeof name);
console.log("Type of age:", typeof age);
console.log("Type of isStudent:", typeof isStudent);
console.log("Type of favoriteColors:", typeof favoriteColors);
console.log("Type of currentDate:", typeof currentDate);



// Operators

let num1 = 10;
let num2 = 5;

console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);
console.log("Modulus:", num1 % num2);



// Normal Function

function greet() {
    console.log("Hello Lance!");  
}

greet();

// Function with Parameters

function addNumbers(num1, num2) {
    console.log("Answer:", num1 + num2);   
}

addNumbers(20, 10);

// Arrow Function

const sayWelcome = () => {
    console.log("Welcome to  JavaScript Assignment!");  
};

sayWelcome();


let marks = 75
 
if (marks >= 90) {
    console.log("Grade: A");
}else if (marks >= 80) {
    console.log("Grade: B");
}else if (marks >= 70) {
    console.log("Grade: C");
}else if (marks >= 60) {
    console.log("Grade: D");
}else {
    console.log("Grade: F");
}   


// Interactive Calculator

function calculate(operator) {
    let firstNumber = Number(document.getElementById("num1").value);
    let secondNumber = Number(document.getElementById("num2").value);

    let answer;

    if (operator === "+") {
        answer = firstNumber + secondNumber;
    } else if (operator === "-") {
        answer = firstNumber - secondNumber;
    } else if (operator === "*") {
        answer = firstNumber * secondNumber;
    } else if (operator === "/") {
        answer = firstNumber / secondNumber;
    }

    document.getElementById("result").textContent = "Answer: " + answer;
}


// Arrays

let fruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];

console.log("Fruits:");
console.log(fruits);

console.log("First Fruit:", fruits[0]);
console.log("second Fruit:", fruits[1]);


// Add a new fruit to the array

fruits.push("Fig");

console.log("Updated Fruits:");
console.log(fruits);
  

// Looping through the array

for (let i = 0; i < fruits.length; i++) {
    console.log("Fruit " + (i + 1) + ": " + fruits[i]);
}

// Objects

let student = {
    name: "Lance",
    age: 19,
    course: "Software Engineering",
    isStudent: true
};

// Display the whole object
console.log(student);

// Display individual properties
console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Course:", student.course);
console.log("Student:", student.isStudent);

// Student Grade Tracker



let students = [
    {
        name: "Lance",
        grade: 85
    },
    {
        name: "Brian",
        grade: 72
    },
    {
        name: "Sarah",
        grade: 91
    }
];

console.log("Student Grades");

for (let i = 0; i < students.length; i++) {
    console.log(students[i].name + ": " + students[i].grade);
}

console.log("Results");

for (let i = 0; i < students.length; i++) {

    if (students[i].grade >= 50) {
        console.log(students[i].name + " - Pass");
    } else {
        console.log(students[i].name + " - Fail");
    }

}

let highest = students[0];

for (let i = 1; i < students.length; i++) {

    if (students[i].grade > highest.grade) {
        highest = students[i];
    }

}

console.log("Top Student:", highest.name);
console.log("Highest Grade:", highest.grade);