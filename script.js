// create a random no. generator for computer choice
// get input from user
// compare user input with computer choice
// display the result who won!

let computerChoice;
let value = Number(prompt("Enter value: \n 1 for Rock,\n 2 for Paper,\n 3 for Scissor!"));
let getHumanChoice = value===1? "rock": value===2? "paper": "scissor";
let result;
let humanScore =0;
let computerScore =0;

console.log(`${value} = ${humanChoice}`);


let funcComputer = function getComputerChoice(){
    computerChoice = Math.floor(Math.random()*3) + 1;
    if(computerChoice === 1){
        return "rock";
    }else if(computerChoice === 2){
        return "paper";
    }else{
        return "scissor";
    }
}
result = funcComputer();
console.log(result);
console.log(humanChoice);


function compare(){
    if(result==="rock" && getHumanChoice ==="paper"){
        humanScore+=1;
        console.log("paper beats rock, human wins this one!");
    }else if(result==="paper" && getHumanChoice ==="scissor"){
        humanScore+=1;
        console.log("scissor beats paper, human wins this one!");
    }else if(result==="scissor" && getHumanChoice ==="rock"){
        humanScore+=1;
        console.log("rock beats scissor, human wins this one!");
    }else if(result===getHumanChoice){
        console.log("its a draw");
    }else{
        computerScore+=1;
        console.log(`${result} beats ${getHumanChoice}, computer wins this one!`);
    }
}
compare()

