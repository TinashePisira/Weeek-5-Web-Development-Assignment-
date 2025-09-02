// ====================
// Part 1: JavaScript Basics
// ====================

function checkAge() {
    // Get user input from the DOM
    const ageInput = document.getElementById('ageInput');
    const age = parseInt(ageInput.value);
    const ageResult = document.getElementById('ageResult');

    // Conditional logic (if/else statement)
    if (age >= 18) {
        ageResult.textContent = 'You are an adult.';
        ageResult.style.color = 'green';
    } else if (age > 0 && age < 18) {
        ageResult.textContent = 'You are a minor.';
        ageResult.style.color = 'orange';
    } else {
        ageResult.textContent = 'Please enter a valid age.';
        ageResult.style.color = 'red';
    }
}

// ====================
// Part 2: JavaScript Functions
// ====================

// Custom function 1: Takes no input, displays a message
function displayGreeting() {
    const greetingMessage = document.getElementById('greetingMessage');
    greetingMessage.textContent = 'Hello, and welcome to the JavaScript world!';
}

// Custom function 2: Takes inputs, returns a value, and displays it
function calculateRectangleArea(width, height) {
    return width * height;
}

function showArea() {
    const widthInput = document.getElementById('widthInput').value;
    const heightInput = document.getElementById('heightInput').value;
    const areaResult = document.getElementById('areaResult');

    // Type conversion: convert string inputs to numbers
    const area = calculateRectangleArea(parseFloat(widthInput), parseFloat(heightInput));

    if (!isNaN(area) && area > 0) {
        areaResult.textContent = `The area is: ${area} square units.`;
    } else {
        areaResult.textContent = 'Please enter valid numbers for width and height.';
    }
}

// ====================
// Part 3: JavaScript Loops
// ====================

// Loop Example 1: `forEach` loop to iterate through an array
const items = ['HTML', 'CSS', 'JavaScript', 'DOM'];
const itemList = document.getElementById('item-list');

items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    itemList.appendChild(li);
});

// Loop Example 2: `for` loop for a countdown
function startCountdown() {
    let count = 5;
    const countdownElement = document.getElementById('countdown');
    countdownElement.textContent = `Starting in ${count}...`;

    const timer = setInterval(() => {
        count--;
        if (count > 0) {
            countdownElement.textContent = `Counting down... ${count}`;
        } else {
            countdownElement.textContent = 'Blast off!';
            clearInterval(timer); // Stop the loop
        }
    }, 1000); // Repeat every 1 second
}

// ====================
// Part 4: Mastering the DOM
// ====================

// DOM Interaction 1: Select an element and change its text
const changeTextBtn = document.getElementById('changeTextBtn');
const domText = document.getElementById('domText');

changeTextBtn.addEventListener('click', () => {
    domText.textContent = 'The text has been changed by a button click!';
});

// DOM Interaction 2: Toggle a class to change styling
const toggleClassBtn = document.getElementById('toggleClassBtn');

toggleClassBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// DOM Interaction 3: Create a new element and add it to the page
const addElementBtn = document.getElementById('addElementBtn');
const dynamicList = document.getElementById('dynamic-list');
let counter = 1;

addElementBtn.addEventListener('click', () => {
    const newItem = document.createElement('li');
    newItem.textContent = `Dynamically added item #${counter}`;
    dynamicList.appendChild(newItem);
    counter++;
});