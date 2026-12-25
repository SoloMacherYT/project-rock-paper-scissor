
let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let x = Math.floor(Math.random()*3);
    if(x==0){
        return "rock";
    }else if(x==1){
        return "paper";
    }else{
        return "scissor"
    }
}

function getHumanChoice(){
    let value = Number(prompt("Enter Value: \n 1 for Rock, \n 2 for Paper, \n 3 for Scissor."));
    let y = value==1? "rock": value==2? "paper": "scissor";
    return y;
}