/**
 * Calls the create div function.
 * @param {number} count Is the number of time a div has been created.
 */
export async function handleWordleClick (count) {
  let chosenWord = ''
  let rowCounter = 0

  // Game divs
  const droppableArea = document.getElementById('dropArea')
  droppableArea.style.overflow = 'hidden'

  const appWindow = await createSkeletonApp(count)

  // Await the resolved gameDiv
  const gameDiv = await createWordleGame()
  const contentDiv = appWindow.children[1]

  contentDiv.appendChild(gameDiv)
  droppableArea.appendChild(appWindow)
  selectWord()

  /**
   * Creates Skeleton draggable app body.
   * @param {number} count Is the number of app windows created.
   * @returns {HTMLElement} The constructed app body div.
   */
  async function createSkeletonApp (count) {
    const module = await import('./appBodyDiv.js')
    return module.createAppDiv(count, 'Wordle')
  }

  /**
   * Initalizes the wordle game into a div.
   * @returns {HTMLElement} The game div containg the game.
   */
  async function createWordleGame () {
    const gameDiv = document.createElement('div')
    gameDiv.style.height = '300px'
    gameDiv.style.border = '2px solid #000'
    gameDiv.style.borderRadius = '10px'
    gameDiv.style.padding = '10px'
    gameDiv.style.backgroundColor = '#f9f9f9'

    const newButtonDiv = await NewButton() // Await the NewButton
    const gameBoard = await createGameBoard() // Await the createGameBoard
    gameBoard.id = `gameBoard${count}`

    gameDiv.append(newButtonDiv, gameBoard)
    return gameDiv
  }

  /**
   * Creates a div with the button for starting a new game.
   * @returns {HTMLElement} The constructed div.
   */
  async function NewButton () {
    const newButtonDiv = document.createElement('div')
    newButtonDiv.style.display = 'flex'
    newButtonDiv.style.flexDirection = 'row'
    newButtonDiv.style.justifyContent = 'space-around'
    newButtonDiv.style.height = '25px'
    newButtonDiv.style.margin = '10px'

    const newGameBtn = document.createElement('button')
    newGameBtn.textContent = 'New Game'
    newGameBtn.style.padding = '5px 10px'
    newGameBtn.style.borderRadius = '5px'
    newGameBtn.style.border = 'none'
    newGameBtn.style.backgroundColor = '#007bff'
    newGameBtn.style.color = '#fff'
    newGameBtn.style.cursor = 'pointer'
    newGameBtn.addEventListener('click', async () => {
      // Clear the game board
      const gameBoard = document.getElementById(`gameBoard${count}`)
      if (gameBoard) {
        gameBoard.innerHTML = '' // Clear existing content
      }

      // Reset necessary game state variables
      chosenWord = ''
      rowCounter = 0

      // Create a new game board
      const newGameBoard = await createGameBoard()
      newGameBoard.id = `gameBoard${count}`
      gameDiv.replaceChild(newGameBoard, gameBoard)

      // Generate a new word for the game
      await selectWord()
    })

    newButtonDiv.appendChild(newGameBtn)
    return newButtonDiv
  }

  /**
   * Creates the board for the game to played on.
   * @returns {HTMLElement} The game board.
   */
  async function createGameBoard () {
    const board = document.createElement('div')
    board.style.border = '0.5px solid pink'
    board.style.padding = '5px'
    board.style.height = '250px'
    board.style.display = 'flex'
    board.style.flexDirection = 'column'
    board.style.gap = '10px'
    board.style.backgroundColor = '#fff'
    board.style.borderRadius = '10px'
    board.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.1)'

    // Create 6 rows
    for (let i = 0; i < 6; i++) {
      const row = document.createElement('div')
      row.style.display = 'flex'
      row.style.gap = '5px'
      row.style.alignItems = 'center'
      row.id = `app-${count}row-${i}`

      // Create 5 input boxes in each row
      for (let j = 0; j < 5; j++) {
        const inputBox = document.createElement('input')
        inputBox.type = 'text'
        inputBox.maxLength = 1
        inputBox.style.width = '20px'
        inputBox.style.textAlign = 'center'
        inputBox.style.fontSize = '16px'
        inputBox.style.border = '1px solid #ccc'
        inputBox.style.borderRadius = '5px'
        inputBox.style.padding = '5px'
        inputBox.style.boxShadow = '0 0 5px rgba(0, 0, 0, 0.1)'
        inputBox.id = `app-${count}row-${i}input${i}`

        inputBox.addEventListener('input', (e) => {
          if (e.target.value.length === 1) {
            const nextElement = e.target.nextElementSibling
            if (nextElement && nextElement.tagName === 'INPUT') {
              nextElement.focus()
            }
          }
        })

        row.appendChild(inputBox)
      }

      const rowSubmitButton = document.createElement('button')
      rowSubmitButton.textContent = 'Submit'
      rowSubmitButton.style.marginLeft = '10px'
      rowSubmitButton.style.padding = '5px 10px'
      rowSubmitButton.style.borderRadius = '5px'
      rowSubmitButton.style.border = 'none'
      rowSubmitButton.style.backgroundColor = '#28a745'
      rowSubmitButton.style.color = '#fff'
      rowSubmitButton.style.cursor = 'pointer'

      rowSubmitButton.addEventListener('click', () => {
        let rowWord = ''
        const inputs = row.querySelectorAll('input')
        inputs.forEach((input) => {
          rowWord += input.value
        })
        // Todo: chek for valid word in v2
        console.log(`Row ${i + 1}: ${rowWord}`)

        if (validWord(rowWord.toLowerCase())) {
          checkWord(rowWord.toLowerCase(), row) // TODO: Add focus on next row
        } else {
          // Clear the row, temp message invalid word, go back to
          const warningLabel = document.createElement('label')
          warningLabel.innerHTML = 'Only write letters!'
          board.appendChild(warningLabel)

          warningLabel.style.visibility = 'visible'
          setTimeout(() => {
            warningLabel.style.visibility = 'hidden'
          }, 3000)
        }
      })
      row.appendChild(rowSubmitButton)
      board.appendChild(row)
    }
    return board
  }

  /**
   * Checke that the word only conatins letters aka 'valid'.
   * @param {string} word The word being checked.
   * @returns {boolean} If the word is 'valid'.
   */
  async function validWord (word) {
    return /^[A-Za-z]+$/.test(word)
  }

  /**
   * Compares the word the user entered with the random chosen word.
   * Changes the row backgrounf colour to grey, green or yellow.
   * @param {string} word The word the user entered.
   * @param {HTMLElement} row The row where the user entered the text.
   */
  async function checkWord (word, row) {
    // Check if letter in word is in chosen word
    let greenCounter = 0
    rowCounter++

    for (let i = 0; i < 5; i++) {
      const letter = word[i]
      let color = ''
      const inputBox = row.children[i]
      if (letter === chosenWord[i]) {
        // Turn green
        color = 'green'
        greenCounter++
      } else { // Check if letter in word
        if (chosenWord.includes(letter)) {
          // Letter in word, turn yellow
          color = 'yellow'
        } else {
          // Letter not in word, turn grey
          color = 'gray'
        }
      }
      colorTile(inputBox, color)
      if (greenCounter === 5) {
        // Win animation, end game
        const gameBoard = gameDiv.children[1]
        gameBoard.innerHTML = ''
        const winDiv = document.createElement('div')
        winDiv.classList.add('win-div')
        winDiv.style.alignItems = 'center'
        winDiv.style.justifyContent = 'center'

        // Append the div to the board
        gameBoard.appendChild(winDiv)
      }

      if (rowCounter === 6) {
        // Lose animation, end game
        const gameBoard = gameDiv.children[1]
        gameBoard.innerHTML = ''
        const loseDiv = document.createElement('div')
        loseDiv.classList.add('lose-div')
        loseDiv.style.alignItems = 'center'
        loseDiv.style.justifyContent = 'center'

        // Append the div to the board
        gameBoard.appendChild(loseDiv)
      }
    }
  }

  /**
   * Turns the tile a different colur and disables the input.
   * @param {HTMLInputElement} inputBox The box where the letter was placed.
   * @param {string} color The color to turn the tile.
   */
  async function colorTile (inputBox, color) {
    inputBox.style.backgroundColor = color
    inputBox.disabled = true
    inputBox.style.color = 'black'
  }

  /**
   * Gets a word.
   * @returns {string} The word.
   */
  async function selectWord () {
    // Parse the JSON data

    const data = getPotentialWords()
    const result = await resolveJsonPromise(data)

    // Initialize an index for the loop
    let index = Math.floor(Math.random() * 100) + 1

    // Start a while loop
    while (index < result.length) {
      const wordEntry = result[index] // Access the current dictionary
      const word = wordEntry.word // Extract the word

      // Check if the word does NOT contain a hyphen
      if (!word.includes('-')) {
        console.log(`${word} here`)
        chosenWord = word
        break
      }
      // Increment the index to move to the next word
      index = Math.floor(Math.random() * 100) + 1
    }
  }

  /**
   * Separates json data updats neccesary strings.
   * @param {Promise} rawData The question data file.
   * @returns {object} The resolved json promise file.
   */
  async function resolveJsonPromise (rawData) {
    // question json, contains id, question, alts/limits, nexturl and message
    try {
      if (rawData instanceof Promise) {
        console.log('Waiting for promise to resolve...')
        const result = await rawData
        console.log('Promise resolved:', result)
        return result
      } else {
        console.log('Raw data is already resolved:', rawData)
        return rawData
      }
    } catch (error) {
      console.error('Error processing the promise:', error)
    }
  }

  /**
   * Gets potential words from a randomaly selected dtring structure.
   * @returns {JSON} A list of 100 words matching the built string result.
   */
  async function getPotentialWords () {
    // Select a random letter, place it in a random index and request for word matching the string pattern

    const wordForm = buildString()
    const dictionaryURL = 'https://api.datamuse.com/words?sp='
    const request = `${dictionaryURL}${wordForm}&max=100`

    try {
      const response = await fetch(request)
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }
      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error fetching JSON:', error)
      throw error // Rethrow the error
    }
  }

  /**
   * Builds a string with one random letter placed in a random index.
   * @returns {string} The resulting string.
   */
  function buildString () {
    const alphabet = [
      'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
      'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T',
      'U', 'V', 'W', 'X', 'Y', 'Z'
    ]
    const letterIndexOptions = [1, 2, 3, 4, 5]

    // Select a random letter
    const randomLetter = alphabet[Math.floor(Math.random() * alphabet.length)]

    // Select a random index option
    const randomIndex = letterIndexOptions[Math.floor(Math.random() * letterIndexOptions.length)]

    // Create the result string
    const result = Array(letterIndexOptions.length).fill('?')
    result[randomIndex - 1] = randomLetter

    return result.join('')
  }
}
