import console from 'node:console';
import Player from './player.js';

const player = new Player('Human');
const computer = new Player('Computer');

player.gameboard.placeShip(2,[[0,0],[0,1]]);
player.gameboard.placeShip(3,[[1,0],[1,1],[1,2]]);

computer.gameboard.placeShip(2,[[0,0],[0,1]]);
computer.gameboard.placeShip(3,[[1,0],[1,1],[1,2]]);

let currentPlayer = player;

function playTurn(coordinate){
    let opponent = currentPlayer === player ? computer : player;
    const result = currentPlayer.attack(opponent,coordinate);

    console.log(`${currentPlayer.name} attack ${coordinate} : ${result}`);

    if (opponent.gameboard.allShipsSunk()){
        console.log(`${currentPlayer.name} wins!`);
        return;
    }

    currentPlayer = opponent;

    if (currentPlayer === computer){
        const randomResult = computer.randomAttack(player);
        console.log(`Computer attacks randomly: ${randomResult}`);

        if (player.gameboard.allShipsSunk()){
            console.log('Computer wins!');
        }
        currentPlayer = player;
    }
}

playTurn([0,0]);
playTurn([1,0]);