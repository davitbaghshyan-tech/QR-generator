let qrText = document.getElementById('qr-text')
let generateButton = document.getElementById('generate-btn')
let notRobot = document.getElementById('not-robot')
let container = document.getElementById("qr-container")
let qrSize = document.getElementById("qr-size")
let scanText = document.getElementById('scan-text')
let downloadButton = document.getElementById('download-btn')
let toggleTheme = document.getElementById('toggle-theme-btn')
let loader = document.getElementById('loader')

generateButton.addEventListener('click', generateQR)
downloadButton.addEventListener('click', downloadQR)
toggleTheme.addEventListener('click', theme)

function generateQR() {
  container.innerHTML = ''
  scanText.classList.remove('showText')
saveToHistory(qrText.value)

  if (qrText.value == '') {
    alert('Please enter text or URL')
    return
  }

  if (!notRobot.checked) {
    alert('Please confirm not robot')
    return
  }

  // Show loader
  loader.style.display = "block"

  let theme = document.getElementById('color-theme').value
  let colorDark, colorLight

  switch (theme) {
    case 'black-white':
      colorDark = 'black'
      colorLight = 'white'
      break
    case 'red-yellow':
      colorDark = 'red'
      colorLight = 'yellow'
      break
    case 'navy-lightblue':
      colorDark = '#001f3f'
      colorLight = '#add8e6'
      break
    case 'purple-lavender':
      colorDark = '#6a0dad'
      colorLight = '#e6e6fa'
      break
    case 'darkgreen-mint':
      colorDark = '#006400'
      colorLight = '#ccffcc'
      break
    case 'maroon-beige':
      colorDark = '#800000'
      colorLight = '#f5f5dc'
      break
    default:
      colorDark = 'black'
      colorLight = 'white'
  }



//loading ||
//        \/



  setTimeout(() => {
    new QRCode(container, {
      text: qrText.value,
      width: parseInt(qrSize.value),
      height: parseInt(qrSize.value),
      colorDark: colorDark,
      colorLight: colorLight,
      correctLevel: QRCode.CorrectLevel.H
    });

    loader.style.display = "none" // Hide loader
    scanText.classList.add('showText')
  }, 2000)
}






function downloadQR() {
  let img = document.querySelector("#qr-container img")

  if (!img) {
    alert("Please first generate QR code")
    return
  }

  let link = document.createElement('a')
  link.href = img.src
  link.download = 'qrcode.png'
  link.click()
}

function theme() {
  if (document.body.classList.toggle('dark')) {
    toggleTheme.innerHTML = "Light mode"
  } else {
    toggleTheme.innerHTML = "Dark mode"
  }

}






function saveToHistory(text) {
  let history = JSON.parse(localStorage.getItem('qrHistory')) || []
  history.unshift(text)
  history = [...new Set(history)] 
  if (history.length > 5) history = history.slice(0, 5)
  localStorage.setItem('qrHistory', JSON.stringify(history))
  renderHistory()
}

function renderHistory() {
  let history = JSON.parse(localStorage.getItem('qrHistory')) || []
  let list = document.getElementById('history-list')
  list.innerHTML = ''
  history.forEach(item => {
    let li = document.createElement('li')
    li.textContent = item
    li.addEventListener('click', () => {
      qrText.value = item
      generateQR()
    })
    list.appendChild(li)
  })
}




renderHistory()