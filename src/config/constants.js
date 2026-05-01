const difficulty = new Map([
	[
		"1",
		{
			attempts: 10,
			nameLevel: "Easy",
		},
	],
	[
		"2",
		{
			attempts: 5,
			nameLevel: "Medium",
		},
	],
	[
		"3",
		{
			attempts: 3,
			nameLevel: "Hard",
		},
	],
]);

const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const MSG_WELCOME = "Welcome to the Number Guessing Game!";
const MSG_GUESS_RANGE = (min, max) =>
	`I'm thinking of a number between ${min} and ${max}.\n`;
const MSG_DIFFICULTY_MENU =
	`Please select the difficulty level:\n` +
	Array.from(difficulty.values())
		.map(
			(elem, index) =>
				`${index + 1}. ${elem.nameLevel} (${elem.attempts} chances)`,
		)
		.join("\n") +
	"\n";
const PROMPT_DIFFICULTY_CHOICE = "Enter your choice: ";
const MSG_DIFFICULTY_CONFIRMED = (level) =>
	`Great! You have selected the ${level} difficulty level.`;
const MSG_CHANCES = (chances) =>
	`You have ${chances} chances to guess the correct number.`;
const MSG_GAME_START = "Let's start the game!\n";

const PROMPT_USER_GUESS = "Enter your guess: ";
const HINT_LESS = (num) => `Incorrect! The number is less than ${num}.`;
const HINT_GREATER = (num) => `Incorrect! The number is greater than ${num}.`;

const ERR_INVALID_NUMBER = "Invalid input. Please enter a valid number.";
const ERR_OUT_OF_BOUNDS = (min, max) =>
	`The number must be between ${min} and ${max}.`;
const ERR_INVALID_MENU_CHOICE =
	"Invalid choice. Please select a valid option from the menu.";
const ERR_DUPLICATE_GUESS =
	"You already guessed this number! Try a different one.";

const MSG_WIN = (attempts) =>
	`Congratulations! You guessed the correct number in ${attempts} attempts.`;
const MSG_GAME_OVER = (correctNumber) =>
	`Game Over! You've run out of chances. The correct number was ${correctNumber}.`;
const PROMPT_PLAY_AGAIN = "Do you want to play again? (y/n): ";
const MSG_FAREWELL = "Thank you for playing! Goodbye!";

module.exports = {
	difficulty,
	MIN_NUMBER,
	MAX_NUMBER,
	MSG_WELCOME,
	MSG_GUESS_RANGE,
	MSG_DIFFICULTY_MENU,
	PROMPT_DIFFICULTY_CHOICE,
	MSG_DIFFICULTY_CONFIRMED,
	MSG_CHANCES,
	MSG_GAME_START,
	PROMPT_USER_GUESS,
	HINT_LESS,
	HINT_GREATER,
	ERR_INVALID_NUMBER,
	ERR_OUT_OF_BOUNDS,
	ERR_INVALID_MENU_CHOICE,
	ERR_DUPLICATE_GUESS,
	MSG_WIN,
	MSG_GAME_OVER,
	PROMPT_PLAY_AGAIN,
	MSG_FAREWELL,
};
