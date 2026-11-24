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

inputCell.textContent = INITIAL_VALUE;

for (const operand of operands) {
    operand.addEventListener('click', () => {
        if (inputCell.textContent.length >= 9) return;

        inputCell.textContent =
            inputCell.textContent === INITIAL_VALUE
                ? operand.value
                : inputCell.textContent + operand.value;
        firstOperand = Number(inputCell.textContent);
    });
}

// ! --------------------------------------------------------------

acButton.addEventListener('click', () => {
    inputCell.textContent = INITIAL_VALUE;
    bufferCell.textContent = '';
    actionCell.textContent = '';
    firstOperand = null;
});

ceButton.addEventListener('click', () => {
    inputCell.textContent = inputCell.textContent.slice(0, -1);

    if (inputCell.textContent === '') {
        inputCell.textContent = INITIAL_VALUE;
    }
});

// if (bufferCell.textContent.length >= 20) {
//     const message = 'Error! Too big Number';
//     bufferCell.textContent = message;
// }