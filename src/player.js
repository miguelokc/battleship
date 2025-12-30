import Gameboard from './gameboard.js';

export default class Player {
    constructor(name = 'Computer'){
        this.name = name;
        this.gameboard = new Gameboard();
    }

    attack(opponent,coordinate){
        return opponent.gameboard.receiveAttack(coordinate);
    }

    randomAttack(opponent){
        let x, y ;
        do{
            x = Math.floor(Math.random() * 10);
            y = Math.floor(Math.random() * 10);
        } while(
            opponent.gameboard.missedShots.some(c => c[0] === x && c[1] === y) ||
            opponent.gameboard.ships.some(s => s.coordinates.some(c => c[0] === x && c[1] === y && !s.ship.isSunk()))
        );
        const result = this.attack(opponent,[x,y]);
        
        return {
        coordinate: [x, y],
        result: result
    };


    }
}