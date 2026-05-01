const {
	ERR_INVALID_MENU_CHOICE,
	ERR_INVALID_NUMBER,
	ERR_OUT_OF_BOUNDS,
} = require("../config/constants");

function validDifficulty(value, difficulty) {
	if (!difficulty.has(value)) {
		return {
			isValid: false,
			value: null,
			errorMessage: ERR_INVALID_MENU_CHOICE,
		};
	}

	return {
		isValid: true,
		value: difficulty.get(value),
		errorMessage: null,
	};
}

function validGameInput(value, min, max) {
	const validationNumber = Number.parseInt(value, 10);

	if (Number.isNaN(validationNumber)) {
		return {
			isValid: false,
			value: null,
			errorMessage: ERR_INVALID_NUMBER,
		};
	}

	if (validationNumber < min || validationNumber > max) {
		return {
			isValid: false,
			value: null,
			errorMessage: ERR_OUT_OF_BOUNDS(min, max),
		};
	}

	return {
		isValid: true,
		value: validationNumber,
		errorMessage: null,
	};
}

module.exports = {
	validDifficulty,
	validGameInput,
};
