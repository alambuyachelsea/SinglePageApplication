/**
 * Calls the create div function.
 * @param {number} count Is the number of time a div has been created.
 * @param {string} userName The user name to dispaly.
 * @param {Array} taskButtons The task bar buttons.
 */
export async function handleChatClick (count, userName, taskButtons) {
  'use strict'
  // Global cache object for message history
  const messageHistoryCache = JSON.parse(localStorage.getItem('messageHistory')) || {}

  // Drop area divs
  const droppableArea = document.getElementById('dropArea')
  droppableArea.style.overflow = 'hidden'

  const appWindow = await createSkeletonApp(count, userName)
  const contentDiv = appWindow.children[1]

  // Ideally belong in .env file.
  const openConnections = []

  // Start broacast connection
  const broadCastWebSocketAddress = 'wss://web.socket.address/messaging-application/socket'
  createChatClassObject(
    broadCastWebSocketAddress,
    'connection identifier (name)',
    'png path here',
    'apikeyhere'
  )

  const chatList = await loadChatList()
  contentDiv.appendChild(chatList)

  contentDiv.appendChild(chatList)
  droppableArea.appendChild(appWindow)

  /**
   * Creates the drag div.
   * @param {number} count Tracks the number of divs created.
   * @param {string} userName Is the user of the pwd.
   * @returns {HTMLElement} The Draggable div.
   */
  async function createSkeletonApp (count, userName) {
    const module = await import('./appBodyDiv.js')
    return module.createAppDiv(count, userName)
  }

  /**
   * Opens the chat connection.
   * @param {string} webSocketAddress The server address.
   * @returns {WebSocket} The websocket open for connection.
   */
  async function startConnection (webSocketAddress) {
    // Prepare the websocket variable
    console.log('Attempting to connect to: ' + webSocketAddress)

    try {
      const websocket = new WebSocket(webSocketAddress)

      // Add event handler for when the websocket has connected
      websocket.onopen = () => {
        console.log(`The websocket ${webSocketAddress} is now open.`)
      }
      return websocket
    } catch (err) {
      // TODO add err.message lable
    }
  }

  /**
   * Creates a div with the open connections as a chat list.
   * @returns {HTMLElement} The open chats list plus new connection.
   */
  async function loadChatList () {
    const parentDiv = document.createElement('div')
    const chatList = document.createElement('div')

    chatList.style.border = '0.5px solid black'
    openConnections.forEach(async connection => {
      chatList.appendChild(await createChatListItem(connection))
    })

    const addNewButton = document.createElement('button')
    addNewButton.innerHTML = '<img src="../img/chatIcons/add.png" style="width: 50px; height: 50px;" />'
    addNewButton.addEventListener('click', async () => {
      contentDiv.innerHTML = ''
      const createConnectionForm = await createNewConnection()
      contentDiv.appendChild(createConnectionForm)
    })

    // CSS styles to position the button in the bottom right corner
    addNewButton.style.position = 'absolute'
    addNewButton.style.bottom = '10px'
    addNewButton.style.right = '10px'
    addNewButton.style.zIndex = '1000'
    addNewButton.style.cursor = 'pointer'
    addNewButton.style.width = '40px'
    addNewButton.style.height = '40px'
    addNewButton.style.background = 'transparent'
    addNewButton.style.backgroundColor = '#fff'
    addNewButton.style.border = '1px solid black'
    addNewButton.style.borderRadius = '50%'
    addNewButton.style.padding = '10px'
    addNewButton.style.display = 'flex'
    addNewButton.style.alignItems = 'center'
    addNewButton.style.justifyContent = 'center'

    parentDiv.append(chatList, addNewButton)

    return parentDiv
  }

  /**
   * Creates divs for each open connection.
   * @param {ChatListElement} openChatConnection The open chat connection.
   * @returns {HTMLElement} A div with a chat list ite.
   */
  async function createChatListItem (openChatConnection) {
    // Create the container div
    const container = document.createElement('div')
    // container.className = openChatConnection.className
    container.style.display = 'flex'
    container.style.gap = '5px'
    container.style.padding = '5px'
    container.style.alignItems = 'center'
    container.style.width = '280px'
    container.style.height = '50px'
    container.style.border = '0.5px solid black'

    // Create the image element
    const image = document.createElement('img')
    image.src = openChatConnection.pngPath
    image.alt = 'Image'
    image.style.height = '50px'
    image.style.width = '50px'

    // Create the button element
    const openChatbutton = document.createElement('button')
    openChatbutton.addEventListener('click', async () => {
      contentDiv.innerHTML = ''
      const chatWindow = await openChat(openChatConnection)
      contentDiv.appendChild(chatWindow)
    })
    openChatbutton.textContent = openChatConnection.name
    openChatbutton.style.flexGrow = '1'
    openChatbutton.style.height = '50px'
    openChatbutton.style.textAlign = 'left'
    openChatbutton.style.paddingLeft = '10px'
    openChatbutton.style.fontSize = '14px'
    openChatbutton.style.border = '1px solid #ccc'
    openChatbutton.style.backgroundColor = '#f0f0f0'

    // Append image and button to the container
    container.append(image, openChatbutton)

    // Append the container to the body (or any other parent element)
    return container
  }

  /**
   * Creates a new chatElement and appens it to the open connections array.
   * @param {string} webSocketAddress The websocket address to connect to.
   * @param {string} name The name identify the connection.
   * @param {string} pngPath The path to the user icon.
   * @param {string} apiKey The key to the websocket.
   */
  async function createChatClassObject (
    webSocketAddress, name, pngPath, apiKey) {
    const connection = new ChatListElement(
      webSocketAddress, name, pngPath, apiKey)
    openConnections.push(connection)
  }

  /**
   * Opens a chat window with a specific connection.
   * @param {ChatListElement} connection The Websocket address for the chat.
   * @returns {HTMLDivElement} The open chat window.
   */
  async function openChat (connection) {
    const websocket = await startConnection(connection.webSocketAddress)
    // Handler for when the message is received
    websocket.onmessage = (event) => {
      console.log('Receiving message: ' + event.data)
      console.log(event)
      console.log(websocket)
    }

    // Handler for when the message is received
    websocket.onmessage = async (event) => {
      console.log('Receiving message: ' + event.data)

      const text = JSON.parse(event.data) || event.data

      console.log(text)

      if (text.username !== 'The Server') {
        // connection.messageHistory[connection.name + messageCount] = text[]
        // console.log(connection.messageHistory)

        if (text.username !== 'The System') {
          // Add one line in the middle
        } else { // Create text bubble

        }
        messageCount++
        const messageElement = await inComingMessageDiv(
          text.data, text.username
        )
        messageBody.appendChild(messageElement)
        messageBody.scrollTop = messageBody.scrollHeight

        // Cache the message
        updateMessageHistory(connection.name, { text: text.data, username: text.username, userrole: 1 })
      }
    }

    // Load cached messages
    const cachedMessages = getMessageHistory(connection.name)
    cachedMessages.forEach(async (msg) => {
      // Check if the message is from the current user
      const isOutgoing = msg.userrole === 0

      // Use different div creation functions or styles based on the message type
      const messageElement = isOutgoing
        ? await outGoingMessageDiv(msg.text)
        : await inComingMessageDiv(msg.text, msg.username)

      messageBody.appendChild(messageElement)
    })

    let messageCount = 0
    const chat = document.createElement('div')

    const header = document.createElement('div')
    const backButton = document.createElement('button')
    const nameLabel = document.createElement('label')
    const profilePic = document.createElement('img')
    const changeNamebutton = document.createElement('button')

    // Name styling
    nameLabel.textContent = connection.name
    nameLabel.style.fontSize = '25px'

    // Profile pic styling
    profilePic.src = connection.pngPath
    profilePic.style.height = '25px'
    profilePic.style.width = '25px'

    // Back Button Styling
    backButton.innerHTML = '<img src="../img/chatIcons/back.png" style="width: 20px; height: 20px;" />'
    backButton.addEventListener('click', async () => {
      contentDiv.innerHTML = ''
      const chatList = await loadChatList()
      contentDiv.appendChild(chatList)
    })

    // Change Button Styling
    changeNamebutton.innerHTML = '<img src="../img/chatIcons/edit.png" style="width: 20px; height: 20px;" />'
    changeNamebutton.addEventListener('click', async () => {
      userName = await createUserNameDiv()
      // update name on chat window
      const windowControls = appWindow.children[0]
      const header = windowControls.children[0]
      header.innerText = userName
      // Save the newly created userName to localStorage for future use
      localStorage.setItem('userName', JSON.stringify(userName))
    })

    // Header Styling
    header.style.fontWeight = 'bold'
    header.style.padding = '10px'
    header.append(backButton, profilePic, nameLabel, changeNamebutton)
    header.style.borderBottom = '1px solid #ccc'
    header.style.gap = '10px'
    header.style.padding = '10px'
    header.style.display = 'flex'
    header.style.flexDirection = 'row'
    header.style.justifyContent = 'space-around'

    const messageBody = document.createElement('div')
    messageBody.style.height = '160px'
    messageBody.style.width = '280px'
    messageBody.style.overflowY = 'scroll'
    messageBody.style.padding = '10px'
    messageBody.style.borderBottom = '1px solid #ccc'

    // Input area div
    const inputDiv = document.createElement('div')
    const inputField = document.createElement('input')
    inputField.type = 'text'
    inputField.placeholder = 'Type a message...'
    inputField.style.width = '70%'
    inputField.style.padding = '10px'
    inputField.style.marginRight = '10px'

    // Emoji picker button
    const emojiButton = document.createElement('button')
    emojiButton.type = 'button'
    emojiButton.textContent = '😀'
    emojiButton.style.width = '30px'
    emojiButton.style.height = '40px'
    emojiButton.style.cursor = 'pointer'
    emojiButton.style.position = 'relative' // Adjust position for relative placement of the popup

    const emojiPopup = document.createElement('div')
    emojiPopup.id = 'emojiPopup'
    emojiPopup.style.position = 'absolute'
    emojiPopup.style.bottom = '40px' // Position above the button
    emojiPopup.style.left = '0'
    emojiPopup.style.width = '270px'
    emojiPopup.style.backgroundColor = 'white'
    emojiPopup.style.border = '1px solid #ccc'
    emojiPopup.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)'
    emojiPopup.style.padding = '10px'
    emojiPopup.style.display = 'none' // Initially hidden
    emojiPopup.style.flexWrap = 'wrap'
    emojiPopup.style.zIndex = '1000' // Ensure it appears above other elements

    // Add emojis to the popup
    const emojis = [
      '😀', '😂', '😍', '😎', '😭',
      '🤔', '😡', '🥳', '👍', '👏',
      '🎉', '🤩', '💯', '😴'
    ]
    emojis.forEach((emoji) => {
      const emojiSpan = document.createElement('span')
      emojiSpan.textContent = emoji
      emojiSpan.style.cursor = 'pointer'
      emojiSpan.style.fontSize = '20px'
      emojiSpan.style.margin = '5px'
      emojiSpan.addEventListener('click', () => {
        // Insert emoji at cursor position
        const start = inputField.selectionStart
        const end = inputField.selectionEnd
        const text = inputField.value
        inputField.value = text.slice(0, start) + emoji + text.slice(end)
        inputField.focus()
        inputField.setSelectionRange(start + emoji.length, start + emoji.length)

        // Hide the popup after selection
        emojiPopup.style.display = 'none'
      })
      emojiPopup.appendChild(emojiSpan)
    })

    // Add event listener to toggle emoji popup
    emojiButton.addEventListener('click', (event) => {
      event.stopPropagation() // Prevent click propagation
      emojiPopup.style.display = emojiPopup.style.display === 'none' ? 'flex' : 'none'
    })

    // Close emoji popup when clicking outside
    document.addEventListener('click', (event) => {
      if (emojiPopup.style.display === 'flex' && !emojiPopup.contains(event.target) && event.target !== emojiButton) {
        emojiPopup.style.display = 'none'
      }
    })

    // Append the emoji popup to the inputDiv
    inputDiv.append(emojiButton, emojiPopup)

    const sendButton = document.createElement('button')
    sendButton.textContent = 'Send'
    sendButton.addEventListener('click', async () => {
      const message = inputField.value
      if (message) {
        if (websocket.readyState === WebSocket.OPEN) {
          connection.messageHistory[userName + messageCount] = (message)
          console.log(connection.messageHistory)
          messageCount++
          const messageElement = await outGoingMessageDiv(message)

          const outGoingMessage = {
            type: 'message',
            data: message,
            username: userName,
            channel: 'my, not so secret, channel',
            key: connection.apiKey
          }
          console.log(outGoingMessage)
          websocket.send(await JSON.stringify(outGoingMessage))
          messageBody.appendChild(messageElement)
          messageBody.scrollTop = messageBody.scrollHeight
          // Cache the outgoing message
          updateMessageHistory(connection.name, { text: message, username: userName, userrole: 0 })
          inputField.value = ''
        }
      }
    })

    inputDiv.append(emojiButton, inputField, sendButton)
    inputDiv.style.display = 'flex'
    inputDiv.style.padding = '10px'
    inputDiv.style.gap = '5px'

    chat.append(header, messageBody, inputDiv)

    return chat
  }

  /**
   * Retrieves message history for a specific chat.
   * @param {string} chatName The name of the chat.
   * @returns {Array} The message history array.
   */
  function getMessageHistory (chatName) {
    return messageHistoryCache[chatName] || []
  }

  /**
   * Creates a div for the out going message.
   * @param {string} text The outgoing message.
   * @returns {HTMLDivElement} The outgoing message div.
   */
  async function outGoingMessageDiv (text) {
    const outgoingDiv = document.createElement('div')
    outgoingDiv.style.width = '80%'
    outgoingDiv.style.marginLeft = '16%'
    outgoingDiv.style.padding = '5px'
    outgoingDiv.style.border = '1px solid #ccc'
    outgoingDiv.style.borderRadius = '10px'
    outgoingDiv.style.backgroundColor = '#e0e0e0'
    outgoingDiv.style.marginTop = '10px'
    outgoingDiv.textContent = text
    return outgoingDiv
  }

  /**
   * Creates a div for the incoming message.
   * @param {string} text The incoming message.
   *  @param {string} username The incoming message sender.
   * @returns {HTMLDivElement} The incoming message div.
   */
  async function inComingMessageDiv (text, username) {
    const incomingDiv = document.createElement('div')
    incomingDiv.style.width = '80%'
    incomingDiv.style.marginRight = '16%'
    incomingDiv.style.padding = '5px'
    incomingDiv.style.border = '1px solid #ccc'
    incomingDiv.style.borderRadius = '10px'
    incomingDiv.style.backgroundColor = '#97c297'
    incomingDiv.style.marginTop = '10px'

    const usernameDiv = document.createElement('div')
    usernameDiv.style.fontWeight = 'bold'
    usernameDiv.style.marginBottom = '5px'
    usernameDiv.style.height = '10px'
    usernameDiv.textContent = username

    const messageTextDiv = document.createElement('div')
    messageTextDiv.textContent = text

    incomingDiv.append(usernameDiv, messageTextDiv)
    return incomingDiv
  }

  /**
   * Creates a form the user to add a new connection.
   * @returns {HTMLDivElement} The form window.
   */
  async function createNewConnection () {
    const connectionForm = document.createElement('div')

    // Form Styling
    connectionForm.style.display = 'flex'
    connectionForm.style.flexDirection = 'column'
    connectionForm.style.gap = '10px'
    connectionForm.style.padding = '10px'

    let pngPath = '../img/chatIcons/default.png'

    const webSocketAddressInput = document.createElement('input')
    webSocketAddressInput.placeholder = 'Enter WebSocket Address'

    const nameInput = document.createElement('input')
    nameInput.placeholder = 'Enter Name'

    const apiInput = document.createElement('input')
    apiInput.placeholder = 'Enter API key'

    const iconDropdown = createDropdown('Icon', value => (pngPath = value))

    // Saves details to create a new connection
    const saveConnection = document.createElement('button')
    saveConnection.textContent = 'Save'
    saveConnection.addEventListener('click', async () => {
      if (webSocketAddressInput.value !== '' || nameInput.value !== '') {
        createChatClassObject(webSocketAddressInput.value, nameInput.value, pngPath, apiInput.value)
        contentDiv.innerHTML = ''
        const chatList = await loadChatList()
        contentDiv.appendChild(chatList)
      } else { // Highlight border
        if (webSocketAddressInput.value === '') {
          webSocketAddressInput.style.border = '0.5px solid red'
        }
        if (nameInput.value === '') {
          nameInput.style.border = '0.5px solid red'
        }
      }
    })

    const cancelButton = document.createElement('button')
    cancelButton.textContent = 'Cancel'
    cancelButton.addEventListener('click', async () => {
      contentDiv.innerHTML = ''
      const chatList = await loadChatList()
      contentDiv.appendChild(chatList)
    })
    connectionForm.append(
      webSocketAddressInput,
      nameInput,
      iconDropdown,
      saveConnection,
      cancelButton
    )

    return connectionForm
  }

  /**
   * Creates a dropdown selector.
   * @param {string} id The id of the element.
   * @param {object} callback The callback.
   * @returns {object} The selection.
   */
  function createDropdown (id, callback) {
    const selectDiv = document.createElement('div')

    // Select div styling
    selectDiv.style.display = 'flex'
    selectDiv.style.flexDirection = 'column'
    selectDiv.style.gap = '10px'
    selectDiv.style.alignItems = 'center'
    selectDiv.style.alignContent = 'center'

    const select = document.createElement('select')
    select.id = `${id}${count}`

    const defaultOption = document.createElement('option')
    defaultOption.value = ''
    defaultOption.textContent = `Select ${id}`
    defaultOption.disabled = true
    defaultOption.selected = true
    select.appendChild(defaultOption)

    const icons = ['anon', 'broadcast', 'hacker', 'happy', 'panda', 'self', 'woman']

    icons.forEach(option => {
      const opt = document.createElement('option')
      opt.value = option.toLowerCase()
      opt.textContent = option

      // Add a data attribute to hold the image source
      opt.dataset.image = `../img/chatIcons/${option.toLowerCase()}.png`
      select.appendChild(opt)
    })

    // Apply styling and event listeners to display images
    select.addEventListener('change', function () {
      const selectedOption = this.options[this.selectedIndex]
      const imageSrc = selectedOption.dataset.image

      if (imageSrc) {
        const preview = document.getElementById(`image-preview ${id}`)
        preview.src = imageSrc
        preview.alt = selectedOption.value
      }
    })

    // Add an image preview element
    const preview = document.createElement('img')
    preview.id = `image-preview ${id}`
    preview.src = '../img/chatIcons/default.png'
    preview.style.width = '51px'
    preview.style.height = '51px'
    preview.style.marginLeft = '10px'

    selectDiv.append(select, preview)
    return selectDiv
  }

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

      userNameDiv.append(input, button)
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

  /**
   * Updates the cache and persists it to localStorage.
   * @param {string} chatName The name of the chat.
   * @param {object} message The message to add.
   * @param {number} role The user or outside.
   */
  function updateMessageHistory (chatName, message, role) {
    if (!messageHistoryCache[chatName]) {
      messageHistoryCache[chatName] = []
    }
    messageHistoryCache[chatName].push(message)

    // Persist to localStorage
    localStorage.setItem('messageHistory', JSON.stringify(messageHistoryCache))
  }
}

/**
 * Creates a chat list item.
 */
class ChatListElement {
  /**
   * Creates a new chatElement and appens it to the open connections array.
   * @param {string} webSocketAddress The websocket address to connect to.
   * @param {string} name The name identify the connection.
   * @param {string} pngPath The path to the user icon.
   * @param {string} apiKey The api key to the websocket address.
   */
  constructor (webSocketAddress, name, pngPath, apiKey) {
    this.webSocketAddress = webSocketAddress
    this.name = name
    this.pngPath = pngPath
    this.apiKey = apiKey
    this.messageHistory = {}
  }
}
