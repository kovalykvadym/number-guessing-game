# 🎮 Guess the Number (CLI Game)

An interactive console game called “Guess the Number,” developed using Node.js.

This project was created with a focus on clean architecture, modularity, and an excellent user experience (UX) in the terminal. The game challenges the user to guess a randomly generated number within a limited number of attempts, depending on the selected difficulty level.

## ✨ Features

- **Three difficulty levels:** Easy (10 attempts), Medium (5 attempts), Hard (3 attempts).
- **Clean Terminal UX:** Automatic screen clearing during transitions, clear error messages, and dynamic hints.
- **Reliable validation:** Protection against entering text instead of numbers, going outside the range, and duplicating previous answers. The player does not lose a try due to their own input error.
- **Modular Architecture:** Code is divided into logical modules (I/O, game engine, game state, utilities) using the Dependency Injection pattern.
- **Object-oriented state:** The lifecycle of each game session is reliably encapsulated in the `GameState` class.

## 📂 Project Structure

```text
.
├── src/
│   ├── config/
│   │   └── constants.js    # Game settings, difficulty map, and text constants
│   ├── game/
│   │   ├── difficulty.js   # Interactive difficulty selection module
│   │   ├── gameEngine.js   # Main game loop and business logic
│   │   └── gameState.js    # Class for managing the state of the current game (OOP)
│   ├── io/
│   │   ├── input.js        # Asynchronous communication channel (node:readline/promises)
│   │   └── output.js       # Wrappers for standard output streams (stdout/stderr)
│   ├── utils/
│   │   ├── random.js       # Random number generator
│   │   └── validator.js    # Input validation (menu and game numbers)
│   └── index.js            # Program entry point (Conductor)
└── package.json            # Project configuration and CLI command settings
└── README.md
```

## 🚀 How to run the game

### Recommended method (via global CLI command)
The best and most convenient way to interact with the game is to install it as a global command on your system. This will allow you to run the game from any directory.

1. Make sure you are in the project’s root directory (where `package.json` is located).
2. Run the command to create a global symbolic link:
   ```bash
   npm link
   ```
3. Now you can run the game from anywhere in your terminal with a simple command:
   ```bash
   guess-number
   ```

### Alternative Method (Local Execution)
You can also run the game the standard way without setting up a global command. To do this, from the project’s root directory, run:
```bash
node src/index.js
```

## 🛠 Technical Details

- **Language:** JavaScript (Node.js)
- **Input/Output:** The built-in `node:readline/promises` module is used to create an asynchronous interface for reading from `process.stdin` and writing to `process.stdout`.
- **No dependencies:** The project is built exclusively on built-in Node.js modules and does not require installing third-party packages via `npm`.

## 👤 Author
Developed by: **Vadym Kovalyk**