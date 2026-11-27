const bufferCell = document.querySelector('.buffer');
const actionCell = document.querySelector('.action');
const inputCell = document.querySelector('.input');

const operands = document.querySelectorAll(`[data-value='number']`);
const operators = document.querySelectorAll(`[data-action='operator']`);

const acButton = document.querySelector(`[data-action='ac']`);
const ceButton = document.querySelector(`[data-action='ce']`);
const equalButton = document.querySelector(`[data-action='equal']`);

// ! --------------------------------------------------------------

const INITIAL_VALUE = '0';
let firstOperand = 0;
let secondOperand = 0;
let actionOperator = null;
let shouldResetDisplay = false;

inputCell.textContent = INITIAL_VALUE;

for (const operand of operands) {
    operand.addEventListener('click', () => {
        if (shouldResetDisplay) {
            firstOperand = Number(inputCell.textContent);
            shouldResetDisplay = false;
            return;
        }

        if (inputCell.textContent.length >= 9) return;

        inputCell.textContent =
            inputCell.textContent === INITIAL_VALUE
                ? operand.value
                : inputCell.textContent + operand.value;
    });
}

for (const operator of operators) {
    operator.addEventListener('click', () => {
        actionOperator = operator.value;
        if (inputCell.textContent !== '') {
            firstOperand = Number(inputCell.textContent);
        }

        bufferCell.textContent = firstOperand;
        actionCell.textContent = actionOperator;

        inputCell.textContent = '';
    });
}

// ! --------------------------------------------------------------

equalButton.addEventListener('click', () => {
    secondOperand = Number(inputCell.textContent || INITIAL_VALUE);

    let result = 0;
    switch (actionOperator) {
        case '+':
            result = firstOperand + secondOperand;
            break;
        case '-':
            result = firstOperand - secondOperand;
            break;
        case '*':
            result = firstOperand * secondOperand;
            break;
        case '/':
            if (secondOperand === 0) {
                bufferCell.textContent = 'Error!';
                inputCell.textContent = '';
                actionCell.textContent = '';

                firstOperand = 0;
                secondOperand = 0;
                actionOperator = null;
                return;
            }
            result = firstOperand / secondOperand;
            break;
        case '%':
            result = (secondOperand * firstOperand) / 100;
            break;

        default:
            break;
    }
    inputCell.textContent = result.toString().slice(0, 9);

    firstOperand = result;
    secondOperand = 0;
    actionOperator = null;

    bufferCell.textContent = '';
    actionCell.textContent = '';

    // shouldResetDisplay = true;
});

// ! --------------------------------------------------------------

acButton.addEventListener('click', () => {
    inputCell.textContent = INITIAL_VALUE;
    bufferCell.textContent = '';
    actionCell.textContent = '';

    firstOperand = 0;
    secondOperand = 0;
    actionOperator = null;
    shouldResetDisplay = false;
});

ceButton.addEventListener('click', () => {
    if (shouldResetDisplay) {
        inputCell.textContent = INITIAL_VALUE;
        shouldResetDisplay = false;
        return;
    }

    inputCell.textContent = inputCell.textContent.slice(0, -1);

    if (inputCell.textContent === '') {
        inputCell.textContent = INITIAL_VALUE;
    }
});
