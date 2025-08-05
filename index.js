//alert('Welcome, Player!');

let userScore = 0;
let computerScore = 0;
/*Rock function*/
function playGame(userChoice) {
    const choice = ['rock', 'paper','scissors'];
    const computerChoice = choice[Math.floor(Math.random()*3)];
    let result = '';

    if (userChoice === computerChoice){
        result = ':' + `Its a draw, You both chose ${userChoice}`;
    } else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ){
        result = ':' + `You Win! You picked ${userChoice}, computer picked ${computerChoice}`;
        userScore++
    } else{
        result = ':' + `You lose! You picked ${userChoice}, computer picked ${computerChoice}`;
        computerScore++
    }

    document.querySelector('.result').textContent = result;
    document.querySelector('.score').innerHTML = `You: ${userScore} | Computer: ${computerScore}`;
}

function reset() {
    userScore = 0;
    computerScore = 0;
    document.querySelector('.score').innerHTML = `You: 0 | Computer: 0`;
    document.querySelector('.result').textContent = 'Game Scores have been Reset';
}

function revealGame() {
    const introContainer = document.querySelector('.introContainer');
    const gameContainer = document.querySelector('.gameContainer');
    introContainer.style.animation = 'rotateGame 0.4s ease-in-out forwards';
    gameContainer.style.animation = 'rotateGame 0.4s 0.2s ease-in-out forwards reverse';
}