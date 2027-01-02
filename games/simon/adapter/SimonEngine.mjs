/** Simon memory game state machine adapted from the pinned Phaser 2 original. */
export class SimonEngine {
  constructor({ random = Math.random, onChange = () => {} } = {}) {
    this.random = random;
    this.onChange = onChange;
    this.reset(false);
  }

  reset(notify = true) {
    this.score = 0;
    this.lastScore = 0;
    this.compDelay = 900;
    this.status = 'ready'; // ready | computer | player | gameover
    this.sequence = [this._randomBox()];
    this.inputIndex = 0;
    this.litBox = -1;
    this.soundEnabled = true;
    this._emit(notify);
  }

  _randomBox() { return Math.floor(this.random() * 4); }
  _emit(notify = true) { if (notify) this.onChange(this.snapshot()); }

  start() {
    if (this.status !== 'ready' && this.status !== 'gameover') return false;
    if (this.status === 'gameover') this.reset(false);
    this.status = 'computer';
    this.inputIndex = 0;
    this.litBox = -1;
    this._emit();
    return this.getComputerSchedule();
  }

  getComputerSchedule() {
    if (this.status !== 'computer') return [];
    return this.sequence.map((box, index) => ({ box, at: this.compDelay * (index + 1), duration: 400 }));
  }

  getComputerFinishDelay() {
    return this.status === 'computer' ? this.compDelay * (this.sequence.length + 1) : 0;
  }

  flash(box) {
    if (this.status !== 'computer' || !Number.isInteger(box) || box < 0 || box > 3) return false;
    this.litBox = box;
    this._emit();
    return true;
  }

  finishComputerTurn() {
    if (this.status !== 'computer') return false;
    this.litBox = -1;
    this.inputIndex = 0;
    this.status = 'player';
    this._emit();
    return true;
  }

  choose(box) {
    if (this.status !== 'player' || !Number.isInteger(box) || box < 0 || box > 3) return { accepted: false, next: [] };
    this.litBox = box;
    const correct = this.sequence[this.inputIndex] === box;
    if (!correct) {
      this.lastScore = this.score;
      this.status = 'gameover';
      this.litBox = -1;
      this._emit();
      return { accepted: true, correct: false, next: [] };
    }
    this.inputIndex += 1;
    if (this.inputIndex < this.sequence.length) {
      this._emit();
      return { accepted: true, correct: true, complete: false, next: [] };
    }
    this.score += 1;
    this.sequence.push(this._randomBox());
    this.compDelay = Math.max(500, this.compDelay - 50);
    this.status = 'computer';
    this.inputIndex = 0;
    this.litBox = -1;
    this._emit();
    return { accepted: true, correct: true, complete: true, next: this.getComputerSchedule() };
  }

  releaseBox() {
    if (this.litBox === -1) return false;
    this.litBox = -1;
    this._emit();
    return true;
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    this._emit();
    return this.soundEnabled;
  }

  snapshot() {
    return { score: this.score, lastScore: this.lastScore, compDelay: this.compDelay, status: this.status, sequenceLength: this.sequence.length, inputIndex: this.inputIndex, litBox: this.litBox, soundEnabled: this.soundEnabled };
  }
}
