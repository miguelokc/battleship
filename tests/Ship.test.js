import Ship from '../src/Ship.js';

test('ship stores its length', () => {
  const ship = new Ship(3);
  expect(ship.length).toBe(3);
});

test('hit() increases hits', ()=>{
    const ship = new Ship(3);
    ship.hit();
    ship.hit();
    expect(ship.hits).toBe(2);
});

test ('isSunk() returns true when hits equal length', ()=> {
    const ship = new Ship(2);
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
});

test ('isSunk() returns false if not sunk' , ()=>{
    const ship = new Ship(3);
    ship.hit();
    expect(ship.isSunk()).toBe(false);
});