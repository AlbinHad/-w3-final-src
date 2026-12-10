import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { TextPlugin } from 'gsap/TextPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, TextPlugin, MotionPathPlugin)

export function gsapAnimations() {
  if (document.querySelector('#hero-title')) {
    const title = SplitText.create('#hero-title', { type: 'chars' })
    gsap.from(title.chars, { y: -80, opacity: 0, duration: .8, stagger: .04, ease: 'back.out(2)' })
    gsap.from('.hero-copy', { x: -40, opacity: 0, duration: .8, delay: .5 })
  }

  gsap.utils.toArray('.reveal-card').forEach((card) => {
    gsap.from(card, { y: 60, opacity: 0, duration: .8, scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' } })
  })

  if (document.querySelector('.world-card')) {
    gsap.from('.world-card', { scale: .9, opacity: 0, duration: .7, stagger: .12, scrollTrigger: { trigger: '.world-grid', start: 'top 80%' } })
  }

  if (document.querySelector('.game-character')) {
    gsap.from('.game-character', { y: 180, opacity: 0, duration: 1.2, ease: 'bounce.out' })
    gsap.to('.game-portal', { y: -12, repeat: -1, yoyo: true, duration: 1.4, ease: 'sine.inOut' })
  }

  if (document.querySelector('#route-line')) {
    gsap.timeline({
      scrollTrigger: {
        trigger: '.svg-section',
        start: 'top top',
        end: '+=900',
        pin: true,
        scrub: 1,
      }
    })
      .fromTo('#route-line', { drawSVG: '0%', visibility: 'visible' }, { drawSVG: '100%', duration: 4, ease: 'none' })
      .fromTo('#route-dot', { motionPath: { path: '#route-line', align: '#route-line', alignOrigin: [0.5, 0.5], start: 0, end: 0 } }, { motionPath: { path: '#route-line', align: '#route-line', alignOrigin: [0.5, 0.5], start: 0, end: 1 }, duration: 4, ease: 'none' }, '<')
  }

  if (document.querySelector('.cta-bounce')) {
    gsap.to('.cta-bounce', { y: -6, repeat: -1, yoyo: true, duration: .8, ease: 'sine.inOut' })
  }

  if (document.querySelector('.launch-grid')) {
    gsap.timeline({
      scrollTrigger: {
        trigger: '.launch-section',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    })
      .from('.launch-section .section-heading', { y: -30, opacity: 0, duration: .6 })
      .from('.launch-grid .info-card', { y: 50, opacity: 0, duration: .7, stagger: .15 }, '-=.2')
  }

  // Reduced motion accessibility rule
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.set('.reveal-card, .world-card, .game-character, #route-line, .cta-bounce, .launch-grid', { clearProps: true })
  }
}
