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

// set computerChoice and humanChoice to store the values from getComputerChoice and getHumanChoice respectively 
computerChoice = getComputerChoice();
humanChoice = getHumanChoice();

function playRound (computerChoice, humanChoice) {
    console.log(`Computer: ${computerChoice}`);
    console.log(`Human: ${humanChoice}`);

    if (computerChoice == humanChoice) {
        return "Oops! It is a draw";
    }
    else if (computerChoice == "SCISSORS" && humanChoice == "PAPER") {
        computerScore += 1;
        return "You lose! Scissors beats Paper";
    }
    else if (computerChoice == "ROCK" && humanChoice == "SCISSORS") {
        computerScore += 1;
        return "You lose! Rock beats Scissors";
    }
    else if (computerChoice == "PAPER" && humanChoice == "ROCK") {
        computerScore += 1;
        return "You lose! Paper beats Scissors";
    }
    else {
        humanScore += 1;
        return "Yayyy! You win"
    }
}

