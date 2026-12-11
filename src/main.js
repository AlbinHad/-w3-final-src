import './minimal.css'
import { gsapAnimations } from './gsap.js'
import './contact.js'
import './galerie.js'

const html = document.documentElement
const themeController = document.querySelector('.theme-controller')
const savedTheme = localStorage.getItem('astronomic-theme') || localStorage.getItem('theme')

function applyTheme(theme) {
  const selectedTheme = theme === 'astronomic-dark' ? 'astronomic-dark' : 'astronomic-light'
  html.setAttribute('data-theme', selectedTheme)
  html.dataset.theme = selectedTheme
  if (themeController) themeController.checked = selectedTheme === 'astronomic-dark'
  localStorage.setItem('astronomic-theme', selectedTheme)
  localStorage.setItem('theme', selectedTheme)
}

applyTheme(savedTheme)

if (themeController) {
  themeController.addEventListener('change', () => {
    applyTheme(themeController.checked ? 'astronomic-dark' : 'astronomic-light')
  })
}

const ambience = document.querySelector('#ambience')
const soundButton = document.querySelector('#sound-toggle')
let isPlaying = false

if (soundButton && ambience) {
  soundButton.addEventListener('click', async () => {
    if (isPlaying) {
      ambience.pause()
      isPlaying = false
      soundButton.innerHTML = '<span class="icon-volume-x"></span>'
    } else {
      try {
        await ambience.play()
        isPlaying = true
        soundButton.innerHTML = '<span class="icon-volume-2"></span>'
      } catch {
        soundButton.setAttribute('aria-label', 'Impossible de lire la musique')
      }
    }
  })
}

document.querySelectorAll('a, button').forEach((element) => {
  element.addEventListener('pointerenter', () => {
    const boing = document.querySelector('#boing')
    if (boing) {
      boing.currentTime = 0
      boing.volume = 0.25
      boing.play().catch(() => {})
    }
  })
})

gsapAnimations()
