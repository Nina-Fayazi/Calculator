let currentInput = "";
let previousInput = "";
let operator = null;
let shouldResetScreen = false;

const display = document.getElementById("display");

function appendNumber(number) {
    if (shouldResetScreen) {
        currentInput = number;
        shouldResetScreen = false;
    } else {
        if (number === "." && currentInput.includes(".")) return;
        currentInput += number;
    }
    updateDisplay();
}

function updateDisplay() {
    display.value = currentInput || "0";
}

function clearDisplay() {
    currentInput = "";
    previousInput = "";
    operator = null;
    updateDisplay();
}

function setOperator(op) {
    if (operator !== null) {
        calculate();
    }
    
    previousInput = currentInput;
    operator = op;
    shouldResetScreen = true;
}

function calculate() {
    if (operator === null || shouldResetScreen) return;
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case "+":
            result = prev + current;
            break;
        case "-":
            result = prev - current;
            break;
        case "*":
            result = prev * current;
            break;
        case "/":
            result = current === 0 ? "Error" : prev / current;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    operator = null;
    updateDisplay();
    shouldResetScreen = true;
}