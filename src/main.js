import './style.css'
import emailjs from '@emailjs/browser'
import { gsapAnimations } from './gsap.js'

emailjs.init({ publicKey: 'zd2gfTVzWbjzql6Mo' })

const html = document.documentElement
const themeController = document.querySelector('.theme-controller')
const savedTheme = localStorage.getItem('theme')

if (savedTheme === 'astronomic-dark') {
  html.dataset.theme = 'astronomic-dark'
  if (themeController) themeController.checked = true
} else {
  html.dataset.theme = 'astronomic-light'
}

if (themeController) {
  themeController.addEventListener('change', () => {
    const theme = themeController.checked ? 'astronomic-dark' : 'astronomic-light'
    html.dataset.theme = theme
    localStorage.setItem('theme', theme)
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

const contactForm = document.querySelector('#contact-form')
if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault()
    const status = document.querySelector('#form-status')
    status.classList.remove('hidden', 'alert-success', 'alert-error')
    status.classList.add('alert-info')
    status.textContent = 'Envoi du message…'

    try {
      await emailjs.sendForm('service_avy9fsg', 'VOTRE_TEMPLATE_ID', contactForm)
      status.className = 'alert alert-success'
      status.textContent = 'Message envoyé avec succès. Merci!' 
      contactForm.reset()
    } catch (error) {
      status.className = 'alert alert-error'
      status.textContent = 'Le formulaire est prêt, mais les identifiants EmailJS doivent être ajoutés.'
      console.warn('EmailJS non configuré:', error)
    }
  })
}

gsapAnimations()
