# A3 SPA

A single page application (SPA) that works like a desktop environment in the browser where you can run a few applications in the window like environment a "Personal Web Desktop" (PWD)
![Alt text](src/img/readMe/pwd.png)

See the [PWD presentation here](https://youtu.be/kOvKs0Zg0tU)

## Memory Game

A classic memory matching game where players flip cards to find matching pairs. The user can choose the gid size and card theme before the game starts. The user will get a points for each correct pair match and additional points for streaks of continous matches.
The Memory Game involves flipping cards to find matching pairs. The game includes the following features:

- Dropdowns to select the size and theme of the game.
- A "New Game" button to reset the game.
- Score and streak tracking.
- Keyboard navigation for accessibility.

![Alt text](src/img/readMe/memGame.png)

## Wordle

A word guessing game where players try to guess a hidden word within a 6 attempts.
![Alt text](src/img/readMe/wordle.png)

Wordle is a word guessing game where players have six attempts to guess a hidden word. The game includes the following features:

- Input boxes for entering letters.
- A "New Game" button to reset the game.
- Color-coded feedback for correct and incorrect letters.
- Win and lose animations.

## Chat

The user forst sets a user name and then public chat window is available to communicate.
![Alt text](src/img/readMe/chat.png)

The user can send messages in text and with emojis.
The user can also change their username.

This feature has been closed

![Alt text](src/img/readMe/nameChange.png)

## File Structure

- `src/js/main.js`: Handles the initialization and event listeners for the games and the initial user name setup.
- `src/js/memGame.js`: Contains the logic and styling for the Memory Game.
- `src/js/wordle.js`: Contains the logic and styling for the Wordle game.
- `src/js/chatWindow.js`: Contains the logic and styling for the chat.

## How to Run

1. Clone the repository to your local machine.
2. Run npm rum install.
3. Interact with the buttons to start the Memory Game or Wordle or use the chat.

## Dependencies

The project uses the following dependencies:

- Vanilla JavaScript

## License

This project is licensed under the MIT License.
