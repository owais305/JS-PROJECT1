// ARITHMATIC OPERATOR

// Q1

let r = 7

let area = 3.14 * r * r

console.log("The area of circle is", area)

//  Q2

let a = 10
let b = 20
let c = 5

let result = (a * b) / c + (b - a)

console.log(result)

// ASSINGMENT OPERATOR

// Q3

let x = 5
let y = 10

console.log(x += 2)
console.log(y *= x)

// Q4

let num = 10

num += 15
console.log("After Add 15", num)

num -= 5
console.log("After sub 5", num)

num *= 3
console.log("After Multi 3", num)

num /= 2
console.log("After divide 2", num)

// Comparison Operators

// Q5

let score1 = 85
let score2 = 90

let result1 = 80 > score1 || 80 > score2

console.log(result1)

// Q6

let str1 = "apple";
let str2 = "banana";

let result3 = str1 < str2;

console.log("Is 'apple' less than 'banana'? ", result3);

// Logical Operator

// Q7

let age = 25
let hasDrivingLicense = true
let result4 = 18 < age
console.log(result4)

//  Q8

let rendom_number = 11
let gusse = 10 <= rendom_number && 50 >= rendom_number
let result6 = rendom_number * 5
console.log(gusse)
console.log(result6)


// Type Conversion

// Q9

let str3 = "123.45"
let num1 = console.log(Number(str3)+10)

// 10

let boolValue = true;
let result7 = String(boolValue) + " is the value";
console.log(result7);