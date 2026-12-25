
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
    let value = Number(prompt("Enter Value: \n 1 for Rock, \n 2 for Paper, \n 3 for Scissor.\n Anything else will be considered Scissor!!"));
    let y = value==1? "rock": value==2? "paper": "scissor";
    return y;
}

function playRound(humanChoice, computerChoice){
            if(humanChoice==computerChoice){
                console.log(`It's a tie`);
            }else if(humanChoice=="rock" && computerChoice=="scissor"){
                console.log(`You win! ${humanChoice} beats ${computerChoice}`);
                humanScore++;
                console.log(`Human: ${humanScore} | Computer: ${computerScore}`);
            }else if(humanChoice=="paper" && computerChoice=="rock"){
                console.log(`You win! ${humanChoice} beats ${computerChoice}`);
                humanScore++; 
                console.log(`Human: ${humanScore} | Computer: ${computerScore}`); 
            }else if(humanChoice=="scissor" && computerChoice=="paper"){
                console.log(`You win! ${humanChoice} beats ${computerChoice}`);
                humanScore++;
                console.log(`Human: ${humanScore} | Computer: ${computerScore}`);
            }else{
                console.log(`You lose ! ${computerChoice} beats ${humanChoice}`);
                computerScore++;
                console.log(`Human: ${humanScore} | Computer: ${computerScore}`);
            }
        }

function playGame(){
    while(humanScore < 5 && computerScore < 5){

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection); 
        }
    if(humanScore === 5){
        console.log("Congratulations! You Won the whole Match!!")
    }else{
        console.log("Computer Won the Match! -Refresh to Try Again.. ")
    }
}

playGame();