import Player from './player.js';

const board_size = 10;

let player;
let computer;
let currentPlayer;

const playerBoardEl = document.getElementById('player-board');
const computerBoardEl = document.getElementById('computer-board');
const statusEl = document.getElementById('status');

export function initGame(){
    player = new Player('Human');
    computer = new Player('Computer');
    currentPlayer = player;

    player.gameboard.placeShip(2, [[0, 0], [0, 1]]);
    player.gameboard.placeShip(3, [[1, 0], [1, 1], [1, 2]]);

    computer.gameboard.placeShip(2, [[0, 0], [0, 1]]);
    computer.gameboard.placeShip(3, [[1, 0], [1, 1], [1, 2]]);

    renderBoards();
    setStatus('Your Turn');
}

function renderBoards(){
    playerBoardEl.innerHTML= '';
    computerBoardEl.innerHTML = '';

    createBoard(playerBoardEl,false);
    createBoard(computerBoardEl,true);
}

function createBoard(boardEl, isEnemy){
    for (let x = 0; x < board_size; x++){
        for(let y = 0; y < board_size; y++){
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.x = x;
            cell.dataset.y = y;

            if(isEnemy){
                cell.addEventListener('click',handlePlayerAttack);
            }
            boardEl.appendChild(cell);
        }
    }
}

function handlePlayerAttack(e){
    if (currentPlayer !== player) return;

    const x = Number(e.target.dataset.x);
    const y = Number(e.target.dataset.y);

    const result = player.attack(computer,[x,y]);
    markCell(e.target, result);

    if (computer.gameboard.allShipsSunk()){
        setStatus('You Win!');
        return;
    }

    currentPlayer = computer;
    setStatus('Computer thinking...');
    setTimeout(computerTurn,800);
}

function computerTurn(){
    const result = computer.randomAttack(player);

    updatePlayerBoard(result.coordinate, result.result);

    if(player.gameboard.allShipsSunk()){
        setStatus('Computer Wins!');
        return;
    }

    currentPlayer = player;
    setStatus('Your turn');
}

function markCell(cell,result){
    if (result === 'hit') cell.classList.add('hit');
    if (result === 'miss') cell.classList.add('miss');
}

function updatePlayerBoard([x,y],result){
    const cell = playerBoardEl.querySelector(
        `.cell[data-x="${x}"][data-y="${y}"]`
    );

    if(!cell) return;
    markCell(cell,result);
}

function setStatus(message){
    statusEl.textContent = message;
}
