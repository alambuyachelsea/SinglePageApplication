/**
 * Calls the create div function.
 * @param {number} count Is the number of time a div has been created.
 */
export async function handleMemGameClick (count) {
  // Game variables
  let streak = 0
  let score = 0
  let maxPairs = 0
  let revealedPairs = 0

  // TODO: Add gameover graphic and board reset
  // TODO: Fix overall design

  let size = null
  let theme = null
  let hasFlippedCard = false
  let firstCard, secondCard

  const themes = ['languages', 'food', 'animals']
  const assets = {
    languages: ['dart', 'html', 'java', 'javascript', 'python', 'kotlin', 'rust', 'swift'],
    animals: ['cat', 'cow', 'dog', 'elephant', 'fox', 'frog', 'octopus', 'whale'],
    food: ['burger', 'cheese', 'chilli', 'egg', 'pizza', 'ramen', 'rice', 'taco']
  }
  const sizes = ['1x4', '2x4', '3x4', '4x4']

  // Game divs
  const droppableArea = document.getElementById('dropArea')
  droppableArea.style.overflow = 'hidden'

  const appWindow = await createSkeletonApp(count)

  const gameDiv = createMemGame()
  const contentDiv = appWindow.children[1]

  contentDiv.appendChild(gameDiv)
  droppableArea.appendChild(appWindow)

  /**
   * Creates the drag div.
   * @param {number} count Tracks the number of divs created.
   * @returns {HTMLElement} The skeleton app body.
   */
  async function createSkeletonApp (count) {
    const module = await import('./appBodyDiv.js')
    return module.createAppDiv(count, 'Memory Game')
  }

  /**
   * Creates the div with the game.
   * @returns {HTMLElement} The skeleton app body.
   */
  function createMemGame () {
    const gameDiv = document.createElement('div')
    gameDiv.style.height = '300px'
    gameDiv.style.border = '2px solid #000'
    gameDiv.style.borderRadius = '10px'
    gameDiv.style.padding = '10px'
    gameDiv.style.backgroundColor = '#f9f9f9'

    const sizeTheme = createSizeThemeNew()
    const gameBoard = createGameBoard()
    gameBoard.id = `gameBoard${count}`
    const scoreStreak = createScoreStreak()

    gameDiv.append(sizeTheme, gameBoard, scoreStreak)

    return gameDiv
  }

  /**
   * Creates the div that has the size and themes buttons.
   * @returns {HTMLElement} The constructed div.
   */
  function createSizeThemeNew () {
    const sizeTheme = document.createElement('div')
    sizeTheme.style.display = 'flex'
    sizeTheme.style.flexDirection = 'row'
    sizeTheme.style.justifyContent = 'space-around'
    sizeTheme.style.marginBottom = '5px'
    sizeTheme.style.height = '30px'

    /**
     * Creates a dropdown selector.
     * @param {Array} options The options array.
     * @param {string} id The id of the element.
     * @param {object} callback The callback.
     * @returns {object} The selection.
     */
    function createDropdown (options, id, callback) {
      const select = document.createElement('select')
      select.id = `${id}${count}`
      select.style.padding = '5px'
      select.style.borderRadius = '5px'
      select.style.border = '1px solid #ccc'

      const defaultOption = document.createElement('option')
      defaultOption.value = ''
      defaultOption.textContent = `Select ${id}`
      defaultOption.disabled = true
      defaultOption.selected = true
      select.appendChild(defaultOption)

      options.forEach(option => {
        const opt = document.createElement('option')
        opt.value = option.toLowerCase()
        opt.textContent = option
        select.appendChild(opt)
      })

      select.addEventListener('change', () => {
        callback(select.value)
        if (size && theme) {
          startGame()
        }
      })

      return select
    }

    const sizeDropdown = createDropdown(sizes, 'Size', value => (size = value))
    const themeDropdown = createDropdown(themes, 'Theme', value => (theme = value))

    const newGameBtn = document.createElement('button')
    newGameBtn.textContent = 'New Game'
    newGameBtn.style.padding = '2px'
    newGameBtn.style.borderRadius = '5px'
    newGameBtn.style.border = 'none'
    newGameBtn.style.backgroundColor = '#007bff'
    newGameBtn.style.color = '#fff'
    newGameBtn.style.cursor = 'pointer'
    newGameBtn.addEventListener('click', () => {
      size = null
      theme = null
      score = 0
      streak = 0
      maxPairs = 0
      updateStreakScore()
      // revealedPairs = 0

      // Reset the dropdowns
      const sizeDropdown = document.getElementById(`Size${count}`)
      const themeDropdown = document.getElementById(`Theme${count}`)
      if (sizeDropdown && themeDropdown) {
        sizeDropdown.selectedIndex = 0
        themeDropdown.selectedIndex = 0
      }

      // Clear the game board
      const gameBoard = document.getElementById(`gameBoard${count}`)
      if (gameBoard) {
        gameBoard.innerHTML = '' // Clear existing content

        // Add placeholder text back
        const placeholder = document.createElement('span')
        placeholder.innerText = 'Select theme and size to start'
        placeholder.style.transform = 'rotate(-45deg)'
        gameBoard.style.display = 'flex'
        gameBoard.style.alignItems = 'center'
        gameBoard.style.justifyContent = 'center'
        gameBoard.appendChild(placeholder)
      }
    })

    sizeTheme.append(sizeDropdown, themeDropdown, newGameBtn)

    return sizeTheme
  }

  /**
   * Creates the game board.
   * @returns {HTMLElement} The game board div.
   */
  function createGameBoard () {
    const board = document.createElement('div')
    board.style.border = '0.5px solid pink'
    board.style.height = '220px'
    board.style.display = 'flex'
    board.style.alignItems = 'center'
    board.style.justifyContent = 'center'
    board.style.backgroundColor = '#fff'
    board.style.borderRadius = '10px'
    board.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.1)'

    const placeholder = document.createElement('span')
    placeholder.innerText = 'Select theme and size to start'
    placeholder.style.transform = 'rotate(-45deg)'
    placeholder.style.color = '#ccc'
    board.appendChild(placeholder)

    return board
  }

  /**
   * Creates the div that has the streak and score values.
   * @returns {HTMLElement} The constructed scoreStreak div.
   */
  function createScoreStreak () {
    const scoreStreak = document.createElement('div')
    scoreStreak.style.height = '10px'
    scoreStreak.style.border = '0.5px solid blue'
    scoreStreak.style.display = 'flex'
    scoreStreak.style.flexDirection = 'row'
    scoreStreak.style.justifyContent = 'space-around'
    scoreStreak.style.marginTop = '10px'
    scoreStreak.style.padding = '10px'
    scoreStreak.style.borderRadius = '5px'
    scoreStreak.style.backgroundColor = '#f1f1f1'

    // Score and streak divs
    const scoreDiv = document.createElement('div')
    scoreDiv.id = `scoreDiv${count}`
    scoreDiv.style.fontWeight = 'bold'
    const streakDiv = document.createElement('div')
    streakDiv.id = `streakDiv${count}`
    streakDiv.style.fontWeight = 'bold'

    scoreDiv.innerText = `Score: ${score}`
    streakDiv.innerText = `Streak: ${streak}`

    scoreStreak.append(scoreDiv, streakDiv)

    return scoreStreak
  }

  /**
   * Starts the memory game.
   */
  function startGame () {
    const cardCount = getCardNumber(size)
    const uniqueCardCount = cardCount / 2
    maxPairs = uniqueCardCount
    const shuffledItems = shuffleArray(
      [...assets[theme].slice(0, uniqueCardCount), ...assets[theme].slice(0, uniqueCardCount)]
    )

    const gameBoard = document.getElementById(`gameBoard${count}`)
    gameBoard.innerHTML = ''
    gameBoard.style.display = 'grid'

    // Calculate rows and columns
    const cols = 4 // Fixed number of columns
    const rows = Math.ceil(cardCount / cols) // Calculate rows based on card count

    gameBoard.style.gridTemplateRows = `repeat(${rows}, auto)`
    gameBoard.style.gridTemplateColumns = `repeat(${cols}, auto)`
    gameBoard.style.gap = '5px' // Adjust spacing between cards as needed

    for (let i = 0; i < cardCount; i++) {
      const card = document.createElement('div')
      card.classList.add('game-card')
      card.setAttribute('data-item', shuffledItems[i])

      card.style.width = '45px' // Set card width
      card.style.height = '45px' // Set card height
      card.style.backgroundImage = "url('../img/gameAssets/memoryGameAssets/cardBack.png')"
      card.style.backgroundSize = 'cover' // Ensure the image covers the entire card
      card.style.backgroundPosition = 'center'
      card.style.border = '1px solid #ccc'
      card.style.borderRadius = '5px'
      card.style.cursor = 'pointer'
      card.style.transition = 'transform 0.3s'
      card.style.boxShadow = '0 0 5px rgba(0, 0, 0, 0.1)'
      card.setAttribute('tabindex', '0')

      card.addEventListener('click', () => flipCard(card))
      card.addEventListener('keydown', (event) => handleCardKeydown(event, card))
      gameBoard.appendChild(card)
    }
  }

  /**
   * Handles keyboard interactions with cards.
   * @param {KeyboardEvent} event The keydown event.
   * @param {HTMLElement} card The card being interacted with.
   */
  function handleCardKeydown (event, card) {
    switch (event.key) {
      case 'Enter': // Select the card
      case ' ': // Space key also triggers selection
        event.preventDefault()
        flipCard(card)
        break
      case 'ArrowUp':
      case 'ArrowDown':
      case 'ArrowLeft':
      case 'ArrowRight':
        event.preventDefault()
        navigateGrid(event.key, card)
        break
    }
  }

  /**
   * Navigates the grid using arrow keys.
   * @param {string} key The key pressed.
   * @param {HTMLElement} currentCard The currently focused card.
   */
  function navigateGrid (key, currentCard) {
    const allCards = Array.from(document.querySelectorAll('.game-card'))
    const index = allCards.indexOf(currentCard)

    const cols = 4 // Number of columns in the grid
    let targetIndex = index

    switch (key) {
      case 'ArrowUp':
        targetIndex = index - cols >= 0 ? index - cols : index
        break
      case 'ArrowDown':
        targetIndex = index + cols < allCards.length ? index + cols : index
        break
      case 'ArrowLeft':
        targetIndex = index % cols !== 0 ? index - 1 : index
        break
      case 'ArrowRight':
        targetIndex = (index + 1) % cols !== 0 ? index + 1 : index
        break
    }

    allCards[targetIndex].focus()
  }

  /**
   * Finds the number of cards to be generated.
   * @param {string} size The selected grid size.
   * @returns {number} The number of cards.
   */
  function getCardNumber (size) {
    const [rows, cols] = size.split('x').map(Number)
    return rows * cols
  }

  /**
   * Shuffles an array.
   * @param {Array} array The array to shuffle.
   * @returns {Array} The shuffled array.
   */
  function shuffleArray (array) {
    const result = [...array] // Create a copy to avoid mutating the original array
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]]
    }
    return result
  }

  /**
   * Handles card flipping.
   * @param {HTMLElement} card The card being flipped.
   */
  function flipCard (card) {
    const itemName = card.getAttribute('data-item')
    card.style.backgroundImage = `url('../img/gameAssets/memoryGameAssets/${theme}/${itemName}.png')`
    card.style.transform = 'rotateY(180deg)'
    // Logic for checking pairs
    if (!hasFlippedCard) {
      hasFlippedCard = true
      firstCard = card
    } else {
      secondCard = card
      hasFlippedCard = false
      checkForMatch()
    }
  }

  /**
   * Checks if first and second card match.
   */
  function checkForMatch () {
    if (firstCard.style.backgroundImage === secondCard.style.backgroundImage) {
      console.log('match found')
      // revealedPairs++

      streak++
      score = score + streak
      updateStreakScore()
      disableCards()
      if (maxPairs === revealedPairs) {
        const gameBoard = gameDiv.children[1]
        gameBoard.innerHTML = ''
        const winDiv = document.createElement('div')
        maxPairs = 0
        winDiv.classList.add('win-div')

        // Append the div to the board
        gameBoard.appendChild(winDiv)
      }
      return
    }
    unflipCards()
  }

  /**
   * Removes flip card event listener on click and enter.
   */
  function disableCards () {
    firstCard.removeEventListener('click', flipCard)
    firstCard.removeEventListener('keydown', (event) => handleCardKeydown(event, firstCard))
    secondCard.removeEventListener('click', flipCard)
    secondCard.removeEventListener('keydown', (event) => handleCardKeydown(event, secondCard))

    firstCard = null
    secondCard = null
    revealedPairs++
  }

  /**
   * Flips cards back if they don't.
   */
  function unflipCards () {
    setTimeout(() => {
      firstCard.style.backgroundImage = "url('../img/gameAssets/memoryGameAssets/cardBack.png')"
      secondCard.style.backgroundImage = "url('../img/gameAssets/memoryGameAssets/cardBack.png')"
      firstCard.style.transform = 'rotateY(0deg)'
      secondCard.style.transform = 'rotateY(0deg)'

      firstCard = null
      secondCard = null
      streak = 0
      updateStreakScore()
    }, 1000)
  }

  /**
   * Updates the score and streak on the webpage.
   */
  function updateStreakScore () {
    const scoreDiv = document.getElementById(`scoreDiv${count}`)
    const streakDiv = document.getElementById(`streakDiv${count}`)

    scoreDiv.innerText = `Score: ${score}`
    streakDiv.innerText = `Streak: ${streak}`
  }
}
