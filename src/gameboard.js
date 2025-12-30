import Ship from './Ship.js'

export default class Gameboard{
    constructor(){
        this.ships = [];
        this.missedShots = [];
    }

    placeShip(length,coordinates){
        const ship = new Ship(length);
        this.ships.push({ship,coordinates});
    }

    receiveAttack(coordinate){
        const target = this.ships.find( s=>
            s.coordinates.some(c => c[0] === coordinate[0] && c[1] === coordinate[1])
        );
        if (target){
            target.ship.hit();
            return 'hit';
        } else{
            this.missedShots.push(coordinate);
            return 'miss';
        }
    }

    allShipsSunk(){
        return this.ships.every(s => s.ship.isSunk())
    }
}