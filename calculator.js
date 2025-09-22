
    
    



function addNumb(){
let firstNum = document.getElementById("firstNumber").value;
let secondNum = document.getElementById("SecondNum").value;
let mathMed = document.getElementById("mathMethod").value;
let answer = null
const displayUI = document.getElementById("displayAns")


console.log(firstNum);
console.log(secondNum);
console.log(mathMed);



if(mathMed === "+"){
    answer = Number(firstNum) + Number(secondNum)
    console.log(answer);
}else if(mathMed === "-"){
     answer = Number(firstNum) - Number(secondNum)
    console.log(answer);
}else if(mathMed === "/"){
    answer = Number(firstNum) / Number(secondNum)
    console.log(answer);
}else if(mathMed === "x"){
    answer = Number(firstNum) * Number(secondNum)
    console.log(answer);
}

displayUI.innerHTML = answer
}