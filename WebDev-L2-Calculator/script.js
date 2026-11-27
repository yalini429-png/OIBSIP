const display = document.getElementById("display");
const previousDisplay = document.getElementById("previous-display");
const errorMessage = document.getElementById("error-message");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");

let currentInput = "";
let previousInput = "";
let operator = null;
let resetDisplay = false;


// -----------------------------
// NUMBER BUTTONS
// -----------------------------

numberButtons.forEach(button => {
    button.addEventListener("click", () => {

        const number = button.dataset.number;

        if (resetDisplay) {
            currentInput = "";
            resetDisplay = false;
        }

        // Prevent multiple decimal points
        if (number === "." && currentInput.includes(".")) {
            return;
        }

        // Prevent multiple leading zeros
        if (currentInput === "0" && number !== ".") {
            currentInput = number;
        } else {
            currentInput += number;
        }

        updateDisplay();
    });
});


// -----------------------------
// OPERATOR BUTTONS
// -----------------------------

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {

        const selectedOperator = button.dataset.operator;

        if (selectedOperator === "%") {

            if (currentInput === "") {
                showError("Enter a number first");
                return;
            }

            currentInput = String(parseFloat(currentInput) / 100);
            updateDisplay();

            return;
        }

        if (currentInput === "" && previousInput === "") {
            showError("Enter a number first");
            return;
        }

        if (currentInput !== "" && previousInput !== "" && operator !== null) {
            calculateResult();
        }

        if (currentInput !== "") {
            previousInput = currentInput;
            currentInput = "";
        }

        operator = selectedOperator;

        previousDisplay.textContent =
            `${previousInput} ${displayOperator(operator)}`;

        clearError();
    });
});


// -----------------------------
// ACTION BUTTONS
// -----------------------------

actionButtons.forEach(button => {
    button.addEventListener("click", () => {

        const action = button.dataset.action;

        if (action === "clear") {
            clearCalculator();
        }

        if (action === "backspace") {
            backspace();
        }

        if (action === "calculate") {
            calculateResult();
        }
    });
});


// -----------------------------
// CALCULATE RESULT
// -----------------------------

function calculateResult() {

    if (previousInput === "" || currentInput === "" || operator === null) {
        showError("Complete the calculation");
        return;
    }

    const firstNumber = parseFloat(previousInput);
    const secondNumber = parseFloat(currentInput);

    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":

            if (secondNumber === 0) {
                showError("Cannot divide by zero");
                return;
            }

            result = firstNumber / secondNumber;
            break;

        default:
            return;
    }

    previousDisplay.textContent =
        `${previousInput} ${displayOperator(operator)} ${currentInput} =`;

    currentInput = formatResult(result);

    previousInput = "";
    operator = null;
    resetDisplay = true;

    updateDisplay();
    clearError();
}


// -----------------------------
// CLEAR
// -----------------------------

function clearCalculator() {

    currentInput = "";
    previousInput = "";
    operator = null;
    resetDisplay = false;

    display.textContent = "0";
    previousDisplay.textContent = "";

    clearError();
}


// -----------------------------
// BACKSPACE
// -----------------------------

function backspace() {

    if (resetDisplay) {
        return;
    }

    currentInput = currentInput.slice(0, -1);

    updateDisplay();

    clearError();
}


// -----------------------------
// UPDATE DISPLAY
// -----------------------------

function updateDisplay() {

    if (currentInput === "") {
        display.textContent = "0";
    } else {
        display.textContent = currentInput;
    }
}


// -----------------------------
// OPERATOR SYMBOL
// -----------------------------

function displayOperator(op) {

    if (op === "*") {
        return "×";
    }

    if (op === "/") {
        return "÷";
    }

    if (op === "-") {
        return "−";
    }

    return op;
}


// -----------------------------
// FORMAT RESULT
// -----------------------------

function formatResult(result) {

    if (!Number.isFinite(result)) {
        return "Error";
    }

    return Number(result.toFixed(10)).toString();
}


// -----------------------------
// ERROR MESSAGE
// -----------------------------

function showError(message) {
    errorMessage.textContent = message;
}


// -----------------------------
// CLEAR ERROR
// -----------------------------

function clearError() {
    errorMessage.textContent = "";
}