import { Score } from "./Score.js";

export class ScoresCollection {
  constructor(initial = []) {
    this._scores = [];
    initial.forEach(i => this.add(i));
  }

  get scores() {
    return this._scores;
  }

  add(scoreCard) {
    const s = scoreCard instanceof Score ? scoreCard : Score.fromCard(scoreCard);
    this._scores.push(s);
  }

  removeAt(index) {
    if (index >= 0 && index < this._scores.length) {
      this._scores.splice(index, 1);
    }
  }

  replaceAt(index, scoreCard) {
    if (index >= 0 && index < this._scores.length) {
      const s = scoreCard instanceof Score ? scoreCard : Score.fromCard(scoreCard);
      this._scores.splice(index, 1, s);
    }
  }
}
