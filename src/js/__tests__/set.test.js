import Team from '../set';
import Character from '../Character';

const hero1 = new Character('Dan');
const hero2 = new Character('Tom');
const hero3 = new Character('Cack');
const hero4 = new Character('Gap');
const hero5 = new Character('Paul');


test('testing add', () => {
  const myTeam = new Team();
  myTeam.add(hero1);

  expect(myTeam.members.has(hero1)).toBe(true);
});

test('testing addAll', () => {
  const myTeam = new Team();
  myTeam.addAll([hero2, hero3, hero4, hero5]);

  expect(myTeam.members.has(hero2) && myTeam.members.has(hero3) && myTeam.members.has(hero4) && myTeam.members.has(hero5)).toBe(true);
});

test('testing to array', () => {
  const myTeam = new Team();
  myTeam.add(hero1);
  const result = Array.isArray(myTeam.toArray());

  expect(result).toBe(true);
});

test('testing error', () => {
  expect(() => {
    const myTeam = new Team();
    myTeam.add(hero1);
    myTeam.add(hero1);
  }).toThrow();
});