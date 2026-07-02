//Question 1
let ch = prompt("Enter one character:");
let code = ch.charCodeAt(0);
if (code >= 48 && code <= 57) {
    alert("It is a number");
} else if (code >= 65 && code <= 90) {
    alert("It is an uppercase letter");
} else if (code >= 97 && code <= 122) {
    alert("It is a lowercase letter");
} else {
    alert("Invalid character");
}
//Question 2 
let num1 = +prompt("Enter first number : ");
let num2 = +prompt("enter second number: ");
if (num1 > num2 ) {
   alert(num1 + "is larger");
} else if (num2 > num1) {
   alert(num2 + "is larger");
} else {
   alert("both numbers are equal");
}
//Question 3 
let num = +prompt("Enter a number:");

if (num > 0) {
    alert("Positive number");
} else if (num < 0) {
    alert("Negative number");
} else {
    alert("Number is zero");
}
//Question 4 
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

alert(greeting);