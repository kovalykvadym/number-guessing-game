#!/usr/bin/env node

const createInput = require("./io/input");
const { log, clear } = require("./io/output");
const constants = require("./config/constants");
const {
	MIN_NUMBER,
	MAX_NUMBER,
	PROMPT_PLAY_AGAIN,
} = require("./config/constants");
const setupDifficulty = require("./game/difficulty");
const GameState = require("./game/gameState");
const getRandomInt = require("./utils/random");
const playGame = require("./game/gameEngine");

async function app() {
	const input = await createInput();
	log(constants.MSG_WELCOME);

	while (true) {
		log(constants.MSG_GUESS_RANGE(MIN_NUMBER, MAX_NUMBER));
		const levelConfig = await setupDifficulty(input);
		const secretNumber = getRandomInt(
			constants.MIN_NUMBER,
			constants.MAX_NUMBER,
		);
		const state = new GameState(secretNumber, levelConfig.value.attempts);

		await playGame(input, state);

		const again = await input.ask(PROMPT_PLAY_AGAIN);

		if (again.trim().toLowerCase() === "n") {
			break;
		}
		clear();
	}
	input.close();
	log(constants.MSG_FAREWELL);
}

app();
