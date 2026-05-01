const { log, error, clear } = require("../io/output");
const constants = require("../config/constants");
const { validDifficulty } = require("../utils/validator");

async function setupDifficulty(input) {
	while (true) {
		log(constants.MSG_DIFFICULTY_MENU);
		const choice = await input.ask(constants.PROMPT_DIFFICULTY_CHOICE);
		const difficulty = validDifficulty(choice, constants.difficulty);
		if (difficulty.isValid) {
			clear();
			log(constants.MSG_DIFFICULTY_CONFIRMED(difficulty.value.nameLevel));
			log(constants.MSG_CHANCES(difficulty.value.attempts));
			return difficulty;
		}
		clear();
		error(difficulty.errorMessage);
	}
}

module.exports = setupDifficulty;
