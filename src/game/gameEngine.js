const { log, error, clear } = require("../io/output");
const constants = require("../config/constants");
const { validGameInput } = require("../utils/validator");

async function playGame(input, gameState) {
	log(constants.MSG_GAME_START);

	while (gameState.getAttempts() > 0) {
		const value = await input.ask(constants.PROMPT_USER_GUESS);
		const validValue = validGameInput(
			value,
			constants.MIN_NUMBER,
			constants.MAX_NUMBER,
		);

		if (!validValue.isValid) {
			clear();
			error(validValue.errorMessage);
			continue;
		}

		const number = validValue.value;

		if (gameState.existNumber(number)) {
			clear();
			error(constants.ERR_DUPLICATE_GUESS);
			continue;
		}

		gameState.appendNumber(number);
		if (gameState.getNumber() === number) {
			clear();
			log(constants.MSG_WIN(gameState.numbers.length));
			return true;
		}

		gameState.decreaseAttempts();

		if (gameState.getAttempts() === 0) {
			clear();
			log(constants.MSG_GAME_OVER(gameState.getNumber()));
			return false;
		}

		if (number > gameState.getNumber()) {
			clear();
			log(constants.HINT_LESS(number));
		} else {
			clear();
			log(constants.HINT_GREATER(number));
		}

		log(constants.MSG_CHANCES(gameState.getAttempts()));
	}
}

module.exports = playGame;
