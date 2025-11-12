//  <!-- Q13 -->

let number = 10;

if (number > 0) {
    console.log("The number is positive.");
} else {
    console.log("The number is not positive.");
}

// Q14
let temperature = 30;

if (temperature > 25) {
    console.log("It's a hot day");
}
else {
    console.log("It's Normal day")
}

// Q15

let number2 = 0;

if (number2 > 0) {
    console.log("The Number is positive")
}
else if (number2 === 0) {
    console.log("The Number Is zero")
}
else if (number2 < 0) {
    console.log("The Number Is Negative")
}

//  Q16

let score = 75;

if (score >= 100) {
    console.log("Invalid Mark")
}
else if (score >= 90) {
    console.log("Grade: A");
}
else if (score >= 80) {
    console.log("Grade: B");
}
else if (score >= 70) {
    console.log("Grade: C");
}
else {
    console.log("Grade: D");
}

// Q17

let sev = 12
let result9 = (sev % 2 == 0) && (sev > 10)
console.log("number is both even and greater than 10.", result9)

//  Q19

let num1 = 8;
let num2 = 3;

num1++;

if (num1 % num2 === 0) {
    console.log(num1, " is a multiple of ", num2);
} else {
    console.log(num1, " is not a multiple of ", num2);
}

// Q20

let age1 = 18;

if (age1 >= 18 && age1 <= 60) {
    console.log("Eligible")
}
else {
    console.log("Not Eligible")
}