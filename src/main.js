import './clean.css'
import { gsapAnimations } from './gsap.js'
import './contact.js'
import './galerie.js'

const html = document.documentElement
const themeController = document.querySelector('.theme-controller')
const savedTheme = localStorage.getItem('astronomic-theme') || localStorage.getItem('theme')

function applyTheme(theme) {
  const selectedTheme = theme === 'dark' || theme === 'astronomic-dark' ? 'dark' : 'light'
  html.setAttribute('data-theme', selectedTheme)
  html.dataset.theme = selectedTheme
  if (themeController) themeController.checked = selectedTheme === 'dark'
  localStorage.setItem('astronomic-theme', selectedTheme)
  localStorage.setItem('theme', selectedTheme)
  html.classList.toggle('scheme-dark', selectedTheme === 'dark')
  html.classList.toggle('scheme-light', selectedTheme === 'light')

  const sunIcon = document.querySelector('#theme-icon-sun')
  const moonIcon = document.querySelector('#theme-icon-moon')
  if (sunIcon && moonIcon) {
    sunIcon.classList.toggle('text-primary', selectedTheme === 'light')
    sunIcon.classList.toggle('opacity-50', selectedTheme === 'dark')
    moonIcon.classList.toggle('text-primary', selectedTheme === 'dark')
    moonIcon.classList.toggle('opacity-50', selectedTheme === 'light')
  }
}

applyTheme(savedTheme)

if (themeController) {
  themeController.addEventListener('change', () => {
    applyTheme(themeController.checked ? 'dark' : 'light')
  })
}

const ambience = document.querySelector('#ambience')
const soundButton = document.querySelector('#sound-toggle')
let isPlaying = false

if (soundButton && ambience) {
  const setSoundIcon = (playing) => {
    soundButton.innerHTML = `<span class="${playing ? 'icon-volume-2' : 'icon-volume-x'} grid size-5 place-items-center text-xl leading-none" aria-hidden="true"></span>`
    soundButton.setAttribute('aria-pressed', String(playing))
    soundButton.setAttribute('aria-label', playing ? 'Désactiver la musique' : 'Activer la musique')
  }

  setSoundIcon(false)

  soundButton.addEventListener('click', async () => {
    if (isPlaying) {
      ambience.pause()
      isPlaying = false
      setSoundIcon(false)
    } else {
      try {
        await ambience.play()
        isPlaying = true
        setSoundIcon(true)
      } catch {
        isPlaying = false
        setSoundIcon(false)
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
