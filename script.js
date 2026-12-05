// set global variables
// humanScore and computerScore keeps track of their score respectively
let humanScore = 0;
let computerScore = 0;

// humanChoice and computerChoice stores theiir choices respectively
let humanChoice;
let computerChoice;

// get the computer's choice
function getComputerChoice() {
    // picks a number randomly between 1-3
    const randomChoice = Math.floor(Math.random() * 3) + 1;

    //stores the computer's choice
    let computerPick;

    // 1 = Rock 2 = Paper 3 = Scisssor
    if (randomChoice == 1) {
        computerPick = "ROCK";
    }
    else if (randomChoice == 2) {
        computerPick = "PAPER";
    }
    else {
        computerPick = "SCISSORS";
    }
    return computerPick;
}

// get the user choice
function getHumanChoice() {
    // ask and stores the user choice in Uppercase and remove extra whitespace
    let humanPick = prompt("ROCK, PAPER, SCISSORS: ").toUpperCase().trim();
    return humanPick;
}


function playRound (computerChoice, humanChoice) {
    
    // set computer and human to store the values from getComputerChoice and getHumanChoice respectively when it is call 
    let computer = computerChoice();
    let human = humanChoice();
    console.log(`Computer: ${computer}`);
    console.log(`Human: ${human}`);

    if (computer == human) {
        console.log(`Computer: ${computerScore} Human: ${humanScore}`)
        return "Oops! It is a draw";
    }
    else if (computer == "SCISSORS" && human == "PAPER") {
        computerScore += 1;
        console.log(`Computer: ${computerScore} Human: ${humanScore}`)
        return "You lose! Scissors beats Paper";
    }
    else if (computer == "ROCK" && human == "SCISSORS") {
        computerScore += 1;
        console.log(`Computer: ${computerScore} Human: ${humanScore}`)
        return "You lose! Rock beats Scissors";
    }
    else if (computer == "PAPER" && human == "ROCK") {
        computerScore += 1;
        console.log(`Computer: ${computerScore} Human: ${humanScore}`)
        return "You lose! Paper beats Scissors";
    }
    else {
        humanScore += 1;
        console.log(`Computer: ${computerScore} Human: ${humanScore}`)
        return "Yayyy! You win"
    }
}

function playGame(playRound, computerChoice, humanChoice) {
    playRound(computerChoice, humanChoice);
    playRound(computerChoice, humanChoice);
    playRound(computerChoice, humanChoice);
    playRound(computerChoice, humanChoice);
    playRound(computerChoice, humanChoice);
    
    if (humanScore == computerScore) {
        return "DRAW";
    }
    else if (humanScore > computerScore){
        return "WINNER";
    }
    else {
        return "COMPUTER WINS. TRY AGAIN";
    }
}

console.log(playGame(playRound, getComputerChoice, getHumanChoice));