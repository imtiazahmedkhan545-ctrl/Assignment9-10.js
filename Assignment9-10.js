//Question 1
let city = prompt("Enter your city name:")
if(city === "karachi" ) {
alert ("Welcome to the city of light");
}
//Question 2
let gender = prompt("Enter your gender:");

if (gender === "male") {
    alert("Good Morning Sir");
} else if (gender === "female") {
    alert("Good Morning Ma'am");
}
//Question 3 
let signal = prompt("Enter signal color:");
if (signal === "red") {
  alert("Must stop");
 } else if (signal === "yellow") {
  alert("Ready to move");
 } else if (signal === "green") {
   
 }
   alert("Move now");
  //Question4
  let fuel = +prompt("Enter remaining fuel in liters:");
  if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
  }
 //Question 5 
 var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}
var c = 12;

if (c++ === 13) {
    alert("condition 1 is true");
}

if (c === 13) {
    alert("condition 2 is true");
}

if (++c < 14) {
    alert("condition 3 is true");
}

if (c === 14) {
    alert("condition 4 is true");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equal");
}
if (true) {
  alert("True");
}
if (false) {
  alert(false);
}
if("car" < "cat") {
  alert("car is smaller than cat");
}

//Question 6 
let sub1 = +prompt("Enter your marks of subject of 1:");
let sub2 = +prompt("Enter your marks of subject 2:");
let sub3 = +prompt("Enter your marks of subject 3:");
let totalMarks = 300;
let obtainedMarks = sub1 + sub2 + sub3;
let percentage = (obtainedMarks/totalMarks)*100;
let grade , remarks;
if (percentage >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (percentage >= 70) {
  grade = "A";
  remarks = "Good";
} else if ( percentage >= 60) {
  grade = "B";
  remarks = "you need to improve";
} else {
  grade = "fail";
  remarks = "sorry";
console.log("Marksheet");
console.log("Total Marks :" + totalMarks);
console.log("Marks obtained: " + obtainedMarks);
console.log("Percentage : " + percentage.toFixed(0) + "%" );
console.log("Grade : " + grade);
console.log("Remarks: " + remarks);
}

