// ====== Creating Variables with Objects ======
console.log("===== OBJECTS =====");

// Object 1: Student Information
const student = {
    name: "John Doe",
    age: 20,
    grade: "A",
    course: "Computer Science"
};

// Display object using keys
console.log("Student Object:");
console.log("Name: " + student.name);
console.log("Age: " + student.age);
console.log("Grade: " + student.grade);
console.log("Course: " + student.course);
console.log("");

// Object 2: Car Information
const car = {
    brand: "Toyota",
    model: "Camry",
    year: 2023,
    color: "Blue"
};

// Display object using keys (dot notation)
console.log("Car Object:");
console.log("Brand: " + car.brand);
console.log("Model: " + car.model);
console.log("Year: " + car.year);
console.log("Color: " + car.color);
console.log("");

// ====== Creating Variables with Arrays ======
console.log("===== ARRAYS =====");

// Array 1: Fruits
const fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

console.log("Fruits Array:");
console.log("Array: " + fruits);
console.log("");

// Display array using index values
console.log("Accessing by Index:");
console.log("Index 0: " + fruits[0]);
console.log("Index 1: " + fruits[1]);
console.log("Index 2: " + fruits[2]);
console.log("Index 3: " + fruits[3]);
console.log("Index 4: " + fruits[4]);
console.log("");

// Array 2: Numbers
const numbers = [10, 20, 30, 40, 50];

console.log("Numbers Array:");
console.log("Array: " + numbers);
console.log("Index 0: " + numbers[0]);
console.log("Index 2: " + numbers[2]);
console.log("Index 4: " + numbers[4]);
console.log("");

// ====== Using JOIN Function ======
console.log("===== USING JOIN FUNCTION =====");

console.log("Fruits joined with comma: " + fruits.join(", "));
console.log("Fruits joined with dash: " + fruits.join(" - "));
console.log("Fruits joined with space: " + fruits.join(" "));
console.log("Numbers joined: " + numbers.join(" | "));
console.log("");

// Array of Colors
const colors = ["Red", "Green", "Blue", "Yellow"];
console.log("Colors array joined: " + colors.join(" & "));
console.log("");

// ====== Using POP Function ======
console.log("===== USING POP FUNCTION =====");

// Create a copy of fruits array for pop demonstration
const fruitsCopy = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

console.log("Original Fruits Array: " + fruitsCopy);
console.log("Array before pop: " + fruitsCopy.join(", "));

// Pop the last element
const poppedFruit = fruitsCopy.pop();
console.log("Popped element: " + poppedFruit);
console.log("Array after first pop: " + fruitsCopy.join(", "));

// Pop another element
const poppedFruit2 = fruitsCopy.pop();
console.log("Popped element: " + poppedFruit2);
console.log("Array after second pop: " + fruitsCopy.join(", "));
console.log("");

// Create a copy of numbers array for pop demonstration
const numbersCopy = [10, 20, 30, 40, 50];

console.log("Numbers Array before pop: " + numbersCopy.join(", "));
const poppedNumber = numbersCopy.pop();
console.log("Popped number: " + poppedNumber);
console.log("Numbers Array after pop: " + numbersCopy.join(", "));
console.log("");

// ====== Summary ======
console.log("===== SUMMARY =====");
console.log("Objects are used to store key-value pairs of related data");
console.log("Arrays are used to store multiple values in a single variable");
console.log("JOIN function combines array elements into a string with a separator");
console.log("POP function removes and returns the last element from an array");
