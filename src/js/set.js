export default class Team {
    constructor() {
        this.members = new Set();
    }
    add(hero) {
        if (this.members.has(hero)) {
            throw new Error('error: this hero is added')
        } else {
            this.members.add(hero);
        }
    }
    addAll([...heroes]) {
        for (let hero of heroes) {
            this.members.add(hero);
        }            
    }
    toArray() {
        return Array.from(this.members);
    }
 }