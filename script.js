// TO-DO
// 1. -ve sign ins't always for subtraction, it could be treated before a number in specifc situations
// 2. Keyboard support
// 3. Error handling for multiple decimal points, last point in top 

let displayVar = '';
let op1 = null;
let op2 = null;
let operator;
let prevEqual= null;

const display = document.querySelector('#display');

const rows = document.querySelectorAll('#row');
rows.forEach((row) => {
    row.addEventListener('click', (e) => {
        if (e.target.id != 'row') {
            let buttonPressed = e.target.textContent;
            if (isValid(displayVar, buttonPressed)) {
                if (buttonPressed === 'AC') {
                    displayVar = '';
                    op1 = null;
                    op1 = null;
                    operator = null;
                }
                else if (buttonPressed === 'del') {
                    if (['+','-','*','/'].includes(displayVar[displayVar.length-1])) {
                        operator = null;
                    }
                    displayVar = displayVar.slice(0, -1);
                    
                }
                else if (buttonPressed === '=') {
                    let temp = displayVar.split(operator);
                    op2 = +temp[1];
                    prevEqual = getOutput(op1, op2, operator).toString();
                    displayVar = '';
                    // refresh states after evaluating expression
                    op1 = null;
                    op2 = null;
                }
                else if (['+','-','*','/'].includes(buttonPressed)) {
                    // if op1 and op2 are already non-null; 
                    // 1. evaluate them, 
                    // 2. store result in op1,
                    // 3. store the user pressed op in operator
                    if (op1 != null && operator != null) {
                        let temp = displayVar.split(operator);
                        op2 = +temp[1];
                        displayVar = getOutput(op1, op2, operator);
                        if (displayVar === '') {
                            op1 = null;
                        }
                        else {
                            op1 = +displayVar;
                            displayVar.toString();
                            operator = buttonPressed;
                            displayVar += buttonPressed;
                        }
                    }
                    else {
                        op1 = +displayVar;
                        operator = buttonPressed;
                        displayVar += buttonPressed;
                    }
                }
                else {
                    if (displayVar === undefined) {
                        displayVar = buttonPressed;
                    }
                    else {
                        displayVar += buttonPressed;
                    }
                }
                (prevEqual != null) ? showDisplay(prevEqual) : showDisplay(displayVar);
                prevEqual = null;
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

// Error handling
function isValid(displayVar, buttonPressed) {
    if (displayVar === '') {
        if (['+','/','*','=','del','AC'].includes(buttonPressed)) {
            alert('You need to enter a number first');
            return false;
        }
        return true;
    }
    let previousEle = displayVar[displayVar.length-1];
    if (['+','-','*','/'].includes(buttonPressed) && ['+','-','*','/'].includes(previousEle)) {
        alert(`ERROR! You pressed ${buttonPressed} after ${previousEle}. A number must follow an operator.`);
        return false;
    }
    if (buttonPressed === '=' && operator === undefined) {
        alert(`Invalid expression '${displayVar}='`);
        return false;
    }
    return true;
}

function showError(displayVar, buttonPressed) {

}

function getOutput(operand1, operand2, operator) {
    let out = 0;
    switch(operator) {
        case '+': 
            out = operand1 + operand2;
            break;
        case '-':
            out = operand1 - operand2;
            break;
        case '*':
            out = operand1 * operand2;
            break;
        case '/':
            if (operand2 === 0) {
                alert('I see what you tried to do there :)');
                return '';
            }
            out = operand1 / operand2;
            break;
    }
    return out.toPrecision(5)*1;
}