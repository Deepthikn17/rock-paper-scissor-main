// Computer choice (random)
function getComputerChoice() {
  let random = Math.floor(Math.random() * 3);

  if (random === 0) return "rock";
  if (random === 1) return "paper";
  return "scissors";
}

// Human choice (input)
function getHumanChoice() {
  let choice = prompt("Enter rock, paper or scissors:");
  return choice.toLowerCase();
}

// Scores
let humanScore = 0;
let computerScore = 0;

// One round
function playRound(humanChoice, computerChoice) {

  console.log("You:", humanChoice);
  console.log("Computer:", computerChoice);

  if (humanChoice === computerChoice) {
    console.log("Draw!");
  } 
  else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log("You win this round!");
    humanScore++;
  } 
  else {
    console.log("You lose this round!");
    computerScore++;
  }

  console.log("Score:", humanScore, "-", computerScore);
  console.log("----------------------");
}

// Play 5 rounds
function playGame() {
  for (let i = 1; i <= 5; i++) {
    console.log("Round", i);

    let human = getHumanChoice();
    let computer = getComputerChoice();

    playRound(human, computer);
  }

  console.log("FINAL RESULT");

  if (humanScore > computerScore) {
    console.log("You WON the game!");
  } else if (computerScore > humanScore) {
    console.log("Computer WON the game!");
  } else {
    console.log("It's a DRAW!");
  }
}

// Start game
playGame();