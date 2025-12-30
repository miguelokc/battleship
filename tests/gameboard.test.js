import Gameboard from "../src/gameboard.js";
import Ship from "../src/Ship.js";

test('can place a ship on the board',()=>{
    const board = new Gameboard();
    board.placeShip(2,[[0,0],[0,1]]);
    expect(board.ships.length).toBe(1);
    expect(board.ships[0].ship.length).toBe(2);
})

test('receives an attack and hits a ship',()=>{
    const board = new Gameboard();
    board.placeShip(2,[[0,0],[0,1]]);
    const result = board.receiveAttack([0,0]);
    expect(result).toBe('hit');
    expect(board.ships[0].ship.hits).toBe(1);
})

test('receives an attack and misses',()=>{
    const board = new Gameboard();
    board.placeShip(2,[[0,0],[0,1]]);
    const result = board.receiveAttack([1,1]);
    expect(result).toBe('miss');
    expect(board.missedShots.length).toBe(1)
})

test('checks if all ships are sunk',()=>{
    const board = new Gameboard();
    board.placeShip(1,[[0,0]]);
    expect(board.allShipsSunk()).toBe(false);
    board.receiveAttack([0,0]);
    expect(board.allShipsSunk()).toBe(true);
})