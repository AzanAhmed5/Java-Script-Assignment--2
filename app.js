// 1...
var age = prompt("Enter your age:");
// age = Number(age);
if (age < 13)   {
  alert  ("Child");
}     else if (age >= 13 && age <= 19) {
  alert("Teenager");
  } else {
  alert("Adult");
}

// 2..
var  number = prompt("Enter a number for check division :");
     number =   Number(number) ;
if (number % 2 === 0 && number % 3 === 0 )  {
  alert(  " yes ! Divisible by both")  ;
} else {
  alert   (" no ! Not divisible by both");
}

// 3..
var pass = prompt("Enter your password!:");
if    (pass === "saylani123") {
  alert(" Congarts! Access Granted");
}   else {
  alert("Access Denied");
 }

// 4..
var num1 = prompt("Enter the first number:");

var num2 = prompt("Enter the second number:");

num1 = Number(num1);
   num2 = Number(num2);

if (num1 > num2) {
  alert("The larger number is: " + num1);
} else if (num2 > num1) {
  alert("The larger number is: " + num2);
} else {
  alert("Both numbers are equal.");
}


// 5.,
let color = ["Red  ", "Blue", "Green", "Yellow", "Purple"];
alert("First color: " + color[0] + "; Last color: " + color[color.length - 1]);

// 6..
var fruits = ["Apple", "Banana", "Mango"];
fruits.push("Orange");
console.log(fruits);
// 7..
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
cities.shift();
console.log(cities);

// 8...

var numbers = [10, 20, 30, 40, 50];

numbers.splice(2, 1); 
console.log(numbers);

// 9..
var nombers = [100, 200, 300, 400, 500];

var slicedNumbers = nombers.slice(1, 4);

console.log(slicedNumbers);

// 10...
var marks = [];
marks.push(Number(prompt("Enter marks for subject 1:")));
marks.push(Number(prompt("Enter marks for subject 2:")));
marks.push(Number(prompt("Enter marks for subject 3:")));

var total = marks[0] + marks[1] + marks[2];

var average = total / marks.length;

alert("Total Marks: " + total + "Average Marks: " + average);

// 11...
let month = Number(prompt("Enter the month number (1-12):"));


if (month === 12 || month === 1 || month === 2) {
  alert("Winter");
} else if (month >= 3 && month <= 5) {
  alert(   "Spring");
} else    if (month >= 6 && month <= 8) {
  alert("Summer");
} else if (month >= 9 && month <= 11) {
  alert("Autumn");
}  else {
  alert("  Please ! enter a number between 1 and 12.");}

//   12.....


for (var i = 2; i <= 20; i += 2) {
  console.log(i);
}


// 13...

var names = ['Ali', 'Sara', 'Ahmed', 'Ayesha'];

for (var i = 0; i < names.length; i++) {
  console.log(names[i]);
}

// 14.
var numb = Number(prompt("Enter a number to display its table:"));

for (var i = 1; i <= 10; i++) {
  console.log(numb + " x " + i + " = " + (numb * i));
}

// 15.....
var numbs = [2, 4, 6, 8, 10];

var sum = 0;

for (var i = 0; i < numbs.length; i++) {
  sum += numbs[i];
}

console.log("The sum is:", sum);

// 16....

var name = prompt("Enter your name:");


if (name === "Alice" || name === "Bob") {
  alert("Welcome!");
} else {
  alert("You are not authorized!");
}

// 17..
var number = (prompt("Enter a number:"));

if (number > 0) {

  if (number % 2 === 0) {
    alert("Positive Even");
  } else {
    alert("Positive Odd");
  }
} else {
  alert("Negative number");
}

// 18...
var fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

fruits.splice(2, 0, 'Mango');

console.log(fruits);
