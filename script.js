let displayVar;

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
                    let out = evaluate(displayVar);
                    displayVar = out.toString();       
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

function evaluate(displayVar) {
    let stack = displayVar.split('');
    let op2 = +stack.pop();
    let operator = stack.pop();
    let op1 = +stack.pop();
    return getOutput(op1, op2, operator);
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