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
let firstOperand = Number(INITIAL_VALUE);
let secondOperand = Number(INITIAL_VALUE);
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
        firstOperand = Number(inputCell.textContent);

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
            }
            if (bufferCell.textContent === 'Error!') {
                actionCell.textContent = '';
                return;
            }
            result = firstOperand / secondOperand;
            break;
        case '%':
            result = (secondOperand / 100) * firstOperand;
            break;

        default:
            break;
    }
    inputCell.textContent = result.toString().slice(0, 9);

    firstOperand = result;

    secondOperand = Number(INITIAL_VALUE);
    bufferCell.textContent = '';
    actionCell.textContent = '';
});

// ! --------------------------------------------------------------

acButton.addEventListener('click', () => {
    inputCell.textContent = INITIAL_VALUE;
    bufferCell.textContent = '';
    actionCell.textContent = '';

    firstOperand = Number(INITIAL_VALUE);
});

ceButton.addEventListener('click', () => {
    inputCell.textContent = inputCell.textContent.slice(0, -1);

    if (inputCell.textContent === '') {
        inputCell.textContent = INITIAL_VALUE;
    }
});
