const calculator = document.querySelector('.calculator');
const keys = calculator.querySelector('.calculator-keys');
const display = calculator.querySelector('.calculator-screen');

let firstValue = null;
let operator =null;
let secondValue = false;

keys.addEventListener('click', e => {
    if(e.target.matches('button')){
        const key = e.target;
        const action = key.dataset.action;
        const keyContent = key.textContent;
        const displayedNum = display.value;
        if(!action){
            if(displayedNum === '0' || secondValue){
                display.value = keyContent;
                secondValue = false;
            } 
            else{
                display.value = displayedNum + keyContent;
            }
            if(action === 'decimal'){
                if(!displayedNum.includes('.')){
                    display.value = displayedNum + '.';
                }
            }
        }
    }
});

keys.addEventListener('click', e => {
    if(e.target.matches('button')){
        const key = e.target;
        const action = key.dataset.action;
        const keyContent = key.textContent;
        const displayedNum = display.value;
        if(!action){
            if(displayedNum === '0'){
                display.value = keyContent;
            }
            else{
                display.value= displayedNum + keyContent;
            }
        }
    }
});
