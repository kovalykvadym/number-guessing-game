const readline = require("node:readline/promises");
const { stdin, stdout } = require("node:process");

async function createInput() {
	const rl = await readline.createInterface({ input: stdin, output: stdout });
	return {
		ask: async (question) => await rl.question(question),
		close: () => rl.close(),
	};
}

module.exports = createInput;
