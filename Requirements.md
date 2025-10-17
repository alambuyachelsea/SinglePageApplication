# A3 SPA

This assignment focus on building a single page application (SPA) that works like a desktop environment in the browser where you can run a few applications in the window like environment a "Personal Web Desktop" (PWD).

## Expectations

Implement the following applications, within their own "windows".

* A Memory game using mouse and keyboard events
* Chat using WebSockets API
* An application of you own choice and implementation, for example the quiz application (Wordle game - self implmented)

The backend (server-side code) of the chat will be given and your job is to write the client-side code.

## Requirements List

### F1: Functional Requirements

1. The PWD application should be a single page application.
2. The user shall be able to open multiple windows (not browser windows/tabs but custom windows created using the DOM) within the application.
3. The user shall be able to drag and move the windows inside the PWD.
4. The user shall be able to open new windows of the desired application by clicking or double clicking an icon at the desktop.
5. The icon used to close the window should be represented in the upper bar of the window.
6. Windows should get focus when clicked/dragged.
7. The window with focus shall be on top of all other windows.
8. The following three window applications should at least be included in the desktop application:

    * A memory game.
    * A chat connected to a central chat channel using websockets.
    * One, by you, designed and decided application (perhaps the quiz or another application).

### F2: Non-Functional Requirements

1. The application shall be visually appealing.
2. The README.md should contain a short description on the application with a representative image. It should also explain how the user can start the application.
3. A complete git commit history should be present for assessment. For this assignment somewhere between 30 and 200 commits is normal.
4. The code shall be organized in appropriate ES modules.
5. All exported functions, modules and classes should be commented using JSDoc.
6. The code standard standard should be followed.
7. The linters (html, css, javascript) should pass without notices when running npm run lint.
8. Build the distribution code and verify that it works. The distribution code should be saved in dist/.

### F3: Memory game window application

Read for a description of the memory game application [memory game application](https://github.com/CS-LNU-Learning-Objects/exercise-memory-game)

These are the requirements for the Memory application that should exists as a window application in the PWD.

* The user should be able to open and play multiple memory games simultaneously.
* The user should be able to play the game using only the keyboard (accessability).
* One, by you decided, extended feature for the game (diff grid sizes, card themes (chess, animals, food,)).

### F4: Chat window application

Read the description of the [chat application](https://gitlab.lnu.se/1dv528/templates/a3-spa/-/blob/main/README_chat.md).

The chat application should exists as a window application in the PWD. The chat application shall be connected to other students chat clients via the web socket-server.

* The user should be able to have several chat applications running at the same time.
* When the user opens the application for the first time, they should be asked to write their username.
* The username should remain the same the next time the user starts a chat application or the PWD is restarted.
* The user should be able to send chat messages using a textarea.
* The user should be able to see at least the 20 latest messages since the chat application was opened.
* One extended feature (decided by you - Reactions, diff chat themes backgrounds).

#### F6: An enhanced chat application (OPTIONAL)

This is an optional feature that might help you to a higher grade.

Fulfill some (at least four) requirements to enhance your chat application. Here are suggestions and feel free to add your own enhancements.

* Ability to choose which channel to listen to.
* Caching message history.*
* Added support for emojis.*
* Added support for writing code.* XXXXX
* Ability to change username.*
* Encrypted messages on a special channel to allow secret communication.
* Added functionality to the "chat protocol" (discuss with others in the course and agree upon added functionality to include in sent messages).
* Use the messages to play memory against an opponent (preferably using a separate channel).
* Define your own enhancement.

### F5: An additional window application

You should add one additional window application to your PWD. It should be developed by yourself and it can for example be the Quiz application or another application you choose to develop. The worlde game

### F7: Additional enhancements (OPTIONAL)

This is an optional feature that might help you to a higher grade. You need to have implemented F6 to be able to solve this requirement.

You may implement and document additional enhancements to your PDW and the applications to make it more personal, flexible and usable. You may define these requirements on your, document them and explain how they works.

Write and explain how you improved the following parts.

* The PWD itself.
* The Memory application.
* The extra application Wordle.
* Maximize and normalize window size.
* Resize windows.
* Keep track of open windows and allow minimizing them.

You may also add an extra extra application, developed by yourself.

### F8: Documentation on code structure (OPTIONAL)

This is an optional feature that might help you to a higher grade. You need to have implemented F7 to be able to solve this requirement.

Write a documentation of your code, explaining in your own words how the code is structured, what classes/modules you have and how they relate to each other. Write 15-30 sentences.

Add at least one picture showing the code modules and how they relate to each other.

Write this in the README.md file or direct in the issue.
