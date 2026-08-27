const display = document.getElementById("result");
const expression = document.getElementById("expression");
const ghost = document.querySelector(".lcd-ghost");
const numberBtn = document.querySelectorAll('[data-action="digit"]');
const operatorBtn = document.querySelectorAll('[data-action="operator"]');
const clearBtn = document.querySelector('[data-action="clear"]');
const deleteBtn = document.querySelector('[data-action="delete"]');
const percentBtn = document.querySelector('[data-action="percent"]');
const equalBtn = document.querySelector('[data-action="equals"]');
const commaBtn = document.querySelector('[data-action="decimal"]');

let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

numberBtn.forEach((button) => {
    button.addEventListener("click", () => {
        const number = button.dataset.value;
        if (waitingForSecondNumber) {
            display.textContent = number;
            waitingForSecondNumber = false;

        } else if (display.textContent.length < 11) {

            if (display.textContent === "0") {

                if (number !== "0") {
                    display.textContent = number;
                }

            } else {
                display.textContent += number;
            }
        }

        ghost.style.display = "none";
    });
});

operatorBtn.forEach((button) => {
    button.addEventListener("click", () => {

        const currentNumber = Number(display.textContent);
        const selectedOperator = button.dataset.value;

        if (operator !== null && waitingForSecondNumber) {
            operator = selectedOperator;
            expression.textContent = `${firstNumber} ${operator}`;
            return;
        }

        if (firstNumber === null) {

            firstNumber = currentNumber;

        } else if (operator !== null) {

            firstNumber = calculate(
                firstNumber,
                currentNumber,
                operator
            );

            display.textContent = format(firstNumber);
        }

        operator = selectedOperator;
        waitingForSecondNumber = true;

        expression.textContent = `${firstNumber} ${operator}`;
        ghost.style.display = "none";
    });
});

function calculate(a, b, operator) {

    if (operator === "+") return a + b;

    if (operator === "-") return a - b;

    if (operator === "*") return a * b;

    if (operator === "/") {
        if (b === 0) return a;
        return a / b;
    }

    return b;
}


function format(number) {

    let result = String(number);

    if (result.length <= 11) return result;

    result = number.toPrecision(10);

    return result.length <= 11
        ? result
        : number.toExponential(5);
}

equalBtn.addEventListener("click", () => {

    if (operator === null) return;

    const secondNumber = Number(display.textContent);

    const result = calculate(
        firstNumber,
        secondNumber,
        operator
    );

    expression.textContent =
        `${firstNumber} ${operator} ${secondNumber}`;

    display.textContent = format(result);

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = true;

    ghost.style.display = "none";
});

deleteBtn.addEventListener("click", () => {

    if (display.textContent.length === 1) {
        display.textContent = "0";
        ghost.style.display = "";
        return;
    }

    display.textContent =
        display.textContent.slice(0, -1);
});

clearBtn.addEventListener("click", () => {

    display.textContent = "0";
    expression.textContent = "";

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;

    ghost.style.display = "";
});

percentBtn.addEventListener("click", () => {

    display.textContent =
        format(Number(display.textContent) / 100);

    ghost.style.display = "none";
});


commaBtn.addEventListener("click", () => {

    if (waitingForSecondNumber) {

        display.textContent = "0.";
        waitingForSecondNumber = false;

    } else if (
        !display.textContent.includes(".") &&
        display.textContent.length < 11
    ) {
        display.textContent += ".";
    }

    ghost.style.display = "none";
});