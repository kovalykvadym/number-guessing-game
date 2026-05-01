class GameState {
	constructor(number, attempts) {
		this.number = number;
		this.attempts = attempts;
		this.numbers = [];
	}

	getNumber() {
		return this.number;
	}

	getAttempts() {
		return this.attempts;
	}

	decreaseAttempts() {
		this.attempts -= 1;
	}

	appendNumber(value) {
		this.numbers.push(value);
	}

	existNumber(value) {
		return this.numbers.includes(value);
	}
}

module.exports = GameState;
