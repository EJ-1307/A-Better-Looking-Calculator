
let display = document.querySelector('.display');

function acc(input){
    display.value=input;
}


function ad(input){
    display.value +=input;
}

function ed(){
    display.value= eval(display.value);
}

function dd(){
    display.value=display.value.toString().slice(0,-1);
}