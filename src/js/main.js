document.addEventListener('DOMContentLoaded', () => {
  // All the buttons
  const memGameButton = document.getElementById('memGame')
  const wordleButton = document.getElementById('wordle')
  const chatButton = document.getElementById('chat')
  let count = 1
  const taskButtons = [memGameButton, wordleButton, chatButton]

  let userName = ''
  // Add event listeners to each button
  memGameButton.addEventListener('click', async () => {
    const module = await import('./memGame.js')
    module.handleMemGameClick(count)
    count++
  })

  wordleButton.addEventListener('click', async () => {
    const module = await import('./wordle.js')
    module.handleWordleClick(count)
    count++
  })

  chatButton.addEventListener('click', async () => {
    // Retrieve high scores from localStorage or initialize an empty array
    userName = JSON.parse(localStorage.getItem('userName'))

    // If userName is not available, create it
    if (!userName) {
      userName = await createUserNameDiv()
      // Save the newly created userName to localStorage for future use
      localStorage.setItem('userName', JSON.stringify(userName))
    }

    // Import the module after userName is resolved
    const module = await import('./chatWindow.js')
    module.handleChatClick(count, userName, taskButtons)
    count++
  })

  /**
   * Sets the user name on the first boot.
   * @returns {Promise} The username resolution.
   */
  function createUserNameDiv () {
    return new Promise((resolve) => {
      // Disable task bar buttons
      for (const button of taskButtons) {
        button.disabled = true
      }

      // The user name div element
      const popUpOverlay = document.createElement('div')
      popUpOverlay.id = 'popUpOverlay'
      popUpOverlay.classList.add('popUpOverlay')

      const userNameDiv = document.createElement('div')
      userNameDiv.id = 'userNameDiv'
      userNameDiv.classList.add('userNameDiv')

      popUpOverlay.appendChild(userNameDiv)

      const droppableArea = document.getElementById('dropArea')
      droppableArea.appendChild(popUpOverlay)

      // The input element
      const input = document.createElement('input')
      input.type = 'text'
      input.placeholder = 'Enter user name here'

      // The submit button
      const button = document.createElement('button')
      button.type = 'submit'
      button.textContent = 'Submit'

      button.addEventListener('click', () => {
        const userName = input.value.trim()

        if (userName) {
          setUserName(userName)
          droppableArea.removeChild(popUpOverlay)

          // Enable task bar buttons
          for (const button of taskButtons) {
            button.disabled = false
          }

          resolve(userName) // Resolve the Promise with the user name
        } else {
          alert('Please enter a valid user name.') // Handle empty input
        }
      })

      userNameDiv.appendChild(input)
      userNameDiv.appendChild(button)
    })
  }

  /**
   * Sets the user name on the first boot.
   * @param {string} input The name the user provided.
   */
  function setUserName (input) {
    userName = input

    // Store the updated name in localStorage
    localStorage.setItem('userName', JSON.stringify(userName))
  }
})
