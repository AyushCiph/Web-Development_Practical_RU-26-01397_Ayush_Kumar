
// Function to get input values
function getNumbers() {
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);

    return [a, b];
}

// Function to display result
function showResult(value) {
    document.getElementById("result").innerHTML = value;
}

// Addition function
function addition() {
    let [a, b] = getNumbers();

    if (isNaN(a) || isNaN(b)) {
        showResult("Please enter both numbers");
    } else {
        showResult(a + b);
    }
}

// Subtraction function
function subtraction() {
    let [a, b] = getNumbers();

    if (isNaN(a) || isNaN(b)) {
        showResult("Please enter both numbers");
    } else {
        showResult(a - b);
    }
}

// Multiplication function
function multiplication() {
    let [a, b] = getNumbers();

    if (isNaN(a) || isNaN(b)) {
        showResult("Please enter both numbers");
    } else {
        showResult(a * b);
    }
}

// Division function
function division() {
    let [a, b] = getNumbers();

    if (isNaN(a) || isNaN(b)) {
        showResult("Please enter both numbers");
    } else if (b === 0) {
        showResult("Cannot divide by zero");
    } else {
        showResult(a / b);
    }
}

// Event listeners for buttons
document.getElementById("add").addEventListener("click", addition);

document.getElementById("subtract").addEventListener("click", subtraction);

document.getElementById("multiply").addEventListener("click", multiplication);

document.getElementById("divide").addEventListener("click", division);
