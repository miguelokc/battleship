import Player from '../src/player.js';
import Gameboard from '../src/gameboard.js';

test('player has a name and a gameboard', ()=>{
    const player = new Player('Alice');
    expect(player.name).toBe('Alice');
    expect(player.gameboard).toBeInstanceOf(Gameboard);
});

test('player has a name and a gameboard', ()=>{
    const player1 = new Player('Alice');
    const player2 = new Player('Bob');
    player2.gameboard.placeShip(1,[[0,0]]);

    const result = player1.attack(player2, [0,0]);
    expect(result).toBe('hit');
    expect(player2.gameboard.ships[0].ship.hits).toBe(1);
});

test('computer player can make a random attack', ()=>{
    const computer = new Player();
    const player = new Player('Bob');
    player.gameboard.placeShip(1,[[0,0]]);

    const result = computer.randomAttack(player);
    expect(['hit','miss']).toContain(result);
});