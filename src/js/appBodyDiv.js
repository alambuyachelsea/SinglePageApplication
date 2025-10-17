/**
 * Creates a div that can be dragged in a draggable area.
 * @param {number} count The number of divs created.
 * @param {string} label The title of the div.
 * @returns {HTMLElement} The constructed div.
 */
export async function createAppDiv (count, label) {
  const appWindow = document.createElement('div') // The entire window container
  const windowControls = document.createElement('div') // The draggable header and controls
  const contentDiv = document.createElement('div') // Content area for app-specific content
  contentDiv.style.height = '300px'
  contentDiv.style.margin = '0'
  contentDiv.style.padding = '0'

  // Header creation function
  const draggableDiv = createDraggableHeader(label)
  // Pass appWindow and contentDiv to button creation
  const collapseButtonDiv = createCollapseButton(appWindow, contentDiv)
  const closeButtonDiv = createCloseButton(appWindow)

  // Append controls to header
  windowControls.append(draggableDiv, collapseButtonDiv, closeButtonDiv)
  windowControls.style.display = 'flex'
  windowControls.style.cursor = 'grab'
  windowControls.style.alignItems = 'center'
  windowControls.style.border = '0.5px solid black'

  // Style the app window
  appWindow.style.position = 'absolute'
  appWindow.style.width = '300px'
  appWindow.style.border = '2px solid black'
  appWindow.style.backgroundColor = 'white'
  appWindow.style.left = `${100 + count * 40}px` // Starting position
  appWindow.style.top = `${15 + count * 20}px`
  appWindow.id = `appWindow${count}`
  appWindow.style.userSelect = 'none'

  // Append elements to the main container
  appWindow.append(windowControls, contentDiv)

  // Dragging logic for the entire appWindow
  let isDragging = false
  let offsetX = 0
  let offsetY = 0

  // Drag start
  windowControls.addEventListener('mousedown', (event) => {
    isDragging = true
    appWindow.style.zIndex = 1000

    // Calculate offset relative to the appWindow, considering scroll positions
    const rect = appWindow.getBoundingClientRect()
    offsetX = event.pageX - rect.left - window.scrollX
    offsetY = event.pageY - rect.top - window.scrollY

    // Change cursor style for dragging
    windowControls.style.cursor = 'grabbing'

    // Prevent text selection during dragging
    event.preventDefault()
  })

  // Dragging
  document.addEventListener('mousemove', (event) => {
    if (!isDragging) return

    // Calculate new position of the appWindow relative to the document
    const x = event.pageX - offsetX - 50
    const y = event.pageY - offsetY - 80

    // Update appWindow's position
    appWindow.style.left = `${x}px`
    appWindow.style.top = `${y}px`
  })

  // Drag end
  document.addEventListener('mouseup', () => {
    if (!isDragging) return

    isDragging = false
    appWindow.style.zIndex = 900

    // Reset cursor style
    windowControls.style.cursor = 'grab'
  })
  appWindow.style.borderRadius = '5px'
  return appWindow
}

/**
 * Creates a draggable header.
 * @param {string} label The title of the div.
 * @returns {HTMLElement} The draggable header element.
 */
function createDraggableHeader (label) {
  const dragArea = document.createElement('div')
  dragArea.style.flex = '1'
  dragArea.style.height = '30px'
  dragArea.style.display = 'flex'
  dragArea.style.alignItems = 'center'
  dragArea.style.padding = '0 10px'
  dragArea.style.color = 'black'
  dragArea.innerText = label
  dragArea.style.borderRadius = '5px'

  return dragArea
}

/**
 * Creates the collapse button to add to the div.
 * @param {HTMLElement} appWindow The app window to be resized.
 * @param {HTMLElement} contentDiv The content div to be shown/hidden.
 * @returns {HTMLElement} Returns the collapse button div.
 */
function createCollapseButton (appWindow, contentDiv) {
  const collapseDiv = document.createElement('div')
  const collapseButton = document.createElement('BUTTON')
  setImg(collapseButton, '../img/appWindowIcons/minimize.png')

  let isCollapsed = false

  collapseButton.addEventListener('click', () => {
    if (isCollapsed) {
      contentDiv.style.display = 'block'
      appWindow.style.height = 'auto' // Adjust height back to full
      setImg(collapseButton, '../img/appWindowIcons/minimize.png')
    } else {
      contentDiv.style.display = 'none'
      appWindow.style.height = '40px' // Adjust height to only show title and buttons
      setImg(collapseButton, '../img/appWindowIcons/expand.png')
    }
    isCollapsed = !isCollapsed
  })

  collapseDiv.appendChild(collapseButton)
  return collapseDiv
}

/**
 * Creates the close button div.
 * @param {HTMLElement} appWindow The app window to be closed.
 * @returns {HTMLElement} Returns the close button div.
 */
function createCloseButton (appWindow) {
  const closeDiv = document.createElement('div')
  const closeButton = document.createElement('BUTTON')
  setImg(closeButton, '../img/appWindowIcons/close.png')

  closeButton.addEventListener('click', () => {
    appWindow.remove()
  })

  closeDiv.appendChild(closeButton)
  return closeDiv
}

/**
 * Sets the image for the button.
 * @param {HTMLElement} button The button the image is assigned to.
 * @param {string} path The path to the image.
 */
function setImg (button, path) {
  button.innerHTML = ''
  const img = new Image(20, 20)
  img.src = path
  img.style.width = '20px'
  img.style.height = '20px'
  button.appendChild(img)

  button.style.alignItems = 'center'
}
