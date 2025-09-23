let displayVar;
let op1 = null;
let op2 = null;
let operator;

const display = document.querySelector('#display');

const rows = document.querySelectorAll('#row');
rows.forEach((row) => {
    row.addEventListener('click', (e) => {
        if (e.target.id != 'row') {
            let buttonPressed = e.target.textContent;
            if (isValid(displayVar, buttonPressed)) {
                if (buttonPressed === 'AC') {
                    displayVar = '';
                }
                else if (buttonPressed === 'del') {
                    displayVar = displayVar.slice(0, -1);
                }
                else if (buttonPressed === '=') {
                    let temp = displayVar.split(operator);
                    op2 = +temp[1];
                    let out = getOutput(op1, op2, operator);
                    displayVar = out.toString();
                    // refresh states after evaluating expression
                    op1 = null;
                    op2 = null;
                }
                else if (['+','-','*','/'].includes(buttonPressed)) {
                    // if op1 and op2 are already non-null; 
                    // 1. evaluate them, 
                    // 2. store result in op1,
                    // 3. store the user pressed op in operator
                    if (op1 != null) {
                        displayVar = getOutput(op1, op2, operator);
                        op1 = +displayVar;
                        displayVar.toString();
                    }
                    else {
                        op1 = +displayVar;
                    }
                    operator = buttonPressed;
                    displayVar += buttonPressed;
                }
                else {
                    if (displayVar === undefined) {
                        displayVar = buttonPressed;
                    }
                    else {
                        displayVar += buttonPressed;
                    }
                }
                showDisplay(displayVar);
            }
            else {
                showError(displayVar, buttonPressed);
            }
        }
    })
})

function showDisplay(displayVar) {
    display.textContent = displayVar;
}

function isValid(displayVar, buttonPressed) {
    return true;
}
function showError(displayVar, buttonPressed) {

}

function getOutput(operand1, operand2, operator) {
    switch(operator) {
        case '+': 
            return operand1 + operand2;
            break;
        case '-':
            return operand1 - operand2;
            break;
        case '*':
            return operand1 * operand2;
            break;
        case '/':
            return operand1 / operand2;
            break;
    }
}