let playerName = prompt('Welcome to Bear Hunter Ninja. Please enter your name to get started:');
alert(`Hello ${playerName} Welcome to Bear Ninja Hunter.`);

let playerChoice = prompt('Who are you: Bear, Ninja, or Hunter?');

let computerChoice = "Bear";

let playerResult = `${playerName}, You picked ${playerChoice}!`;
let computerResult = `The computer picked ${computerChoice}!`;

document.getElementById('gameResult').innerHTML = playerResult + '<br>' + computerResult;
console.log(playerResult);
console.log(computerResult);
