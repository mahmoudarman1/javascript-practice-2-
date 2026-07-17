// A1–A8: if / else / else if
// 1
let age = 16;
let status;

if (age < 13) {
  status = "child";
} else if (age <= 17) {
  status = "teen";
} else {
  status = "adult";
}

console.log(status);

// 2
let x = 0;

if (x) {
  console.log("2: truthy");
} else {
  console.log("2: falsy");
}

// 3
let num = -5;

if (num > 0) {
  console.log("3: positive");
} else if (num < 0) {
  console.log("3: negative");
} else {
  console.log("3: zero");
}

// 4
let a = "10";
let b = 10;

if (a == b) {
  console.log("4: a == b is true");
} else {
  console.log("4: a == b is false");
}

if (a === b) {
  console.log("4: a === b is true");
} else {
  console.log("4: a === b is false");
}

// 5
let score = 85;

if (score >= 90) {
  console.log("5: A");
} else if (score >= 80) {
  console.log("5: B");
} else if (score >= 70) {
  console.log("5: C");
} else if (score >= 60) {
  console.log("5: D");
} else {
  console.log("5: F");
}

// 6
let temp = 30;

if (temp > 30) {
  console.log("6: hot");
} else if (temp >= 20) {
  console.log("6: warm");
} else {
  console.log("6: cold");
}

// 7
let n = 7;

if (n % 2 === 0) {
  console.log("7: even");
} else {
  console.log("7: odd");
}

// 8
const user1 = {
  role: "editor",
  active: true,
};

if ((user1.role === "admin" || user1.role === "editor") && user1.active) {
  console.log("8: can-edit");
}

// ==========================================
// A9–A16: Loops
// ==========================================

// 9
let sum = 0;

for (let i = 1; i <= 100; i++) {
  sum += i;
}

console.log("9:", sum);

// 10
let i = 5;

while (i >= 1) {
  console.log("10:", i);
  i--;
}

// 11
let count = 0;

do {
  count++;
  console.log("11:", count);
} while (count < 3);

// 12
for (let i = 1; i <= 10; i++) {
  console.log("12:", i * 3);
}

// 13
let j = 0;

while (j < 3) {
  console.log("13:", j);
  j++;
}

// 14
let numFactorial = 5;
let factorial = 1;

for (let i = 1; i <= numFactorial; i++) {
  factorial *= i;
}

console.log("14:", factorial);

// 15
let text = "";

for (let i = 0; i < 5; i++) {
  text += "#";
}

console.log("15:", text);

// 16
let divisibleCount = 0;

for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0 && i % 5 === 0) {
    divisibleCount++;
  }
}

console.log("16:", divisibleCount);

// ==========================================
// A17–A20: switch
// ==========================================

// 17
let day = "Sat";

switch (day) {
  case "Mon":
  case "Tue":
  case "Wed":
  case "Thu":
  case "Fri":
    console.log("17: weekday");
    break;

  case "Sat":
  case "Sun":
    console.log("17: weekend");
    break;

  default:
    console.log("17: invalid");
}

// 18
let month = 4;

switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("18: Winter");
    break;

  case 3:
  case 4:
  case 5:
    console.log("18: Spring");
    break;

  case 6:
  case 7:
  case 8:
    console.log("18: Summer");
    break;

  case 9:
  case 10:
  case 11:
    console.log("18: Autumn");
    break;

  default:
    console.log("18: Invalid month");
}

// 19
const color = "green";

switch (color) {
  case "red":
    console.log("19: stop");
    break;

  case "yellow":
    console.log("19: slow");
    break;

  default:
    console.log("19: go");
}

// 20
function start() {
  console.log("Start");
}

function stop() {
  console.log("Stop");
}

function pause() {
  console.log("Pause");
}

let command = "start";

switch (command) {
  case "start":
    start();
    break;

  case "stop":
    stop();
    break;

  case "pause":
    pause();
    break;

  default:
    console.log("20: unknown");
}

// ==========================================
// B1–B5: Functions
// ==========================================

// 21
function add(a, b) {
  return a + b;
}

console.log("21:", add(5, 3));

// 22
const greet = function (name) {
  return `Hello, ${name}`;
};

console.log("22:", greet("Mahmoud"));

// 23
setTimeout(function () {
  console.log("23: done");
}, 500);

// 24
console.log("24:", declared());

function declared() {
  return "A";
}

const expressed = function () {
  return "B";
};

// Calling expressed() before this line would cause a ReferenceError.
console.log("24:", expressed());

// 25
function isEven(num) {
  return num % 2 === 0;
}

if (isEven(8)) {
  console.log("25: even");
} else {
  console.log("25: odd");
}

// ==========================================
// B6–B10
// ==========================================

// 26
function pow(base, exp = 2) {
  return base ** exp;
}

console.log("26:", pow(5));
console.log("26:", pow(2, 3));

// 27
function formatName(first, last = "") {
  return `${first} ${last}`.trim();
}

console.log("27:", formatName("John", "Smith"));
console.log("27:", formatName("John"));

// 28
function safeDivide(a, b = 1) {
  if (b === 0) {
    return "∞";
  }
  return a / b;
}

console.log("28:", safeDivide(10, 2));
console.log("28:", safeDivide(10, 0));

// 29
function applyDiscount(price, percent = 10) {
  return price - (price * percent) / 100;
}

console.log("29:", applyDiscount(100));
console.log("29:", applyDiscount(100, 20));

// 30
function repeatText(text, times = 1) {
  return text.repeat(times);
}

console.log("30:", repeatText("Hi", 3));

// ==========================================
// C1–C5: Objects
// ==========================================

// 31
const book = {
  title: "JavaScript Basics",
  author: "John Doe",
  year: 2024,
};

console.log("31:", book.title);

// 32
book.pages = 350;
console.log("32 (after add):", book);

delete book.year;
console.log("32 (after delete):", book);

// 33
function fullName(user) {
  return `${user.first} ${user.last}`;
}

const user2 = {
  first: "Nader",
  last: "Hantash",
};

console.log("33:", fullName(user2));

// 34
const person = {
  name: "Lina",
  age: 25,
};

console.log("34 (before):", person);

person.age = 26;

console.log("34 (after):", person);

// 35
const settings = {
  theme: "light",
  lang: "en",
};

if (settings.theme === "light") {
  settings.theme = "dark";
}

console.log("35:", settings);

// ==========================================
// C6–C10: Arrays
// ==========================================

// 36
let nums = [5, 2, 9, 1];

nums.push(10);
nums.shift();

console.log("36:", nums);
console.log("36 length:", nums.length);

// 37
let letters = ["b", "a", "c"];

letters.sort();

console.log("37:", letters);

// 38
let scores = [40, 100, 1, 5, 25, 10];

scores.sort(function (a, b) {
  return a - b;
});

console.log("38:", scores);

// 39
let colors = ["red", "green"];

colors.splice(1, 0, "blue");

console.log("39:", colors);

// 40
let cities = ["Cairo", "Dubai", "Amman", "Doha", "Riyadh"];

cities.splice(1, 2);

console.log("40:", cities);
