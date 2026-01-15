
let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let choice = Math.floor((Math.random() * 3));
    switch(choice){
        case 0:
            return "paper";
            break;
        case 1:
            return "scissor";
            break;
        case 2:
            return "rock";
            break;
        default:
            prompt("Computer Choice Failed");
    }
}

function getHumanChoice(){
    let choice = parseInt(prompt("Enter (0) for paper, (1) for scissors, (2) for rock"));
    switch(choice){
        case 0:
            return "paper";
            break;
        case 1:
            return "scissor";
            break;
        case 2:
            return "rock";
            break;
        default:
            prompt("Computer Choice Failed");
    }
}

function playRound(humanChoice, computerChoice){
    let human = humanChoice.toLowerCase();
    let computer = computerChoice.toLowerCase();

    if(human === computer){
        console.log("TIE!");
        return ["TIE!", ""]
    }
    else if(human === "paper" && computer ==="scissor"){
        console.log("You Lose! Scissor beats Paper!");
        ++computerScore;
        return ["You Lose!",  " Scissor beats Paper!"];
    }
    else if(human === "paper" && computer ==="rock"){
        console.log("You win! Paper beats Rock!");
        ++humanScore;
        return ["You win!", " Paper beats Rock!"];
    }
    else if(human === "scissor" && computer ==="paper"){
        console.log("You win! Scissor beats paper!");
        ++humanScore;
        return ["You win!", " Scissor beats paper!"];
    }
    else if(human === "scissor" && computer === "rock"){
        console.log("You lose! Rock beats Paper!");
        ++computerScore;
        return ["You lose!", " Rock beats Paper!"];
    }
    else if(human === "rock" && computer ==="paper"){
        console.log("You lose! Rock beats Paper!");
        ++computerScore;
        return ["You lose!", " Rock beats Paper!"];
    }
    else if(human === "rock" && computer === "scissor"){
        console.log("You win! Rock beats Scissor!");
        ++humanScore;
        return ["You win!", " Rock beats Scissor!"];
    }
    else{
        console.log("Error");
        return "Error";
    }
}

function playGame(){
    let human = "";
    let computer = "";
    /*for(let i = 0; i < 5; i++){
        human = getHumanChoice();
        computer = getComputerChoice();
        playRound(human, computer);
    }
    */
   
}

let count = 0;
const rock = document.querySelector(".rock");
const paper = document.querySelector(".paper");
const scissors = document.querySelector(".scissors");
const div = document.querySelector(".scoreDisplay");
const ul = document.querySelector(".scores");
const h1 = document.querySelector("h1");

function runBtnDom(result){
    const li = document.createElement("li");
    li.textContent = result.join("");
    ul.appendChild(li);
    ++count;
}

function displayScore(){
    h1.textContent = "" ;
    h1.textContent = "Your Score: " + humanScore + " | Computer Score: " + computerScore;
}

function checkEndGame(result){
     if(count === 5){
        if(humanScore > computerScore){
            alert("You win!" + result[1]);
        }
        else if(humanScore < computerScore){
            alert("You Lose!" + result[1]);
        }
        else{
            alert("You tied! ");
        }
        h1.textContent = "Your Score: 0 | Computer Score: 0";
        ul.textContent = "";
        count = 0
        humanScore = 0;
        computerScore = 0;
    }
}

rock.addEventListener("click", (e) => {
    const result = playRound("rock", getComputerChoice());
    runBtnDom(result);
    displayScore();
    checkEndGame(result);
});

paper.addEventListener("click", (e) => {
    const result = playRound("paper", getComputerChoice());
    runBtnDom(result);
    displayScore();
    checkEndGame(result);

});

scissors.addEventListener("click", (e) => {
    const result = playRound("scissor", getComputerChoice());
    runBtnDom(result);
    displayScore();
    checkEndGame(result);
});

