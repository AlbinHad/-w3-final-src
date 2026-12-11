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

  if (document.querySelector('main section article.card')) {
    gsap.utils.toArray('main section article.card').forEach((card) => {
      gsap.from(card, { y: 60, opacity: 0, duration: .8, scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' } })
    })
  }

  if (document.querySelector('.world-card')) {
    gsap.from('.world-card', { scale: .9, opacity: 0, duration: .7, stagger: .12, scrollTrigger: { trigger: '.world-grid', start: 'top 80%' } })
  }

  if (document.querySelector('.game-character')) {
    gsap.from('.game-character', { y: 180, opacity: 0, duration: 1.2, ease: 'bounce.out' })
    gsap.to('.game-portal', { y: -12, repeat: -1, yoyo: true, duration: 1.4, ease: 'sine.inOut' })
  }

  if (document.querySelector('#route-line')) {
    gsap.set('.route-label', { opacity: 1, y: 0 })

    gsap.timeline({
      scrollTrigger: {
        trigger: '.svg-section',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    })
      .fromTo('#route-line', { drawSVG: '0%', visibility: 'visible' }, { drawSVG: '100%', duration: 2.2, ease: 'power2.inOut' })
      .from('.route-label', { y: 24, opacity: 0, duration: .6, stagger: .12 }, '-=.8')
  }

  if (document.querySelector('.cta-bounce')) {
    gsap.to('.cta-bounce', { y: -6, repeat: -1, yoyo: true, duration: .8, ease: 'sine.inOut' })
  }

  if (document.querySelector('.launch-grid')) {
    gsap.timeline({
      scrollTrigger: {
        trigger: '.launch-section',
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    })
      .from('.launch-section .section-heading', { y: -30, opacity: 0, duration: .8 })
      .from('.launch-grid .info-card', { y: 40, opacity: 0, duration: 1, stagger: .25 }, '-=.3')
  }

  if (document.querySelector('.map-card')) {
    gsap.from('.map-card', {
      y: 70,
      opacity: 0,
      scale: .96,
      duration: .8,
      stagger: .12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.maps-grid',
        start: 'top 82%',
        toggleActions: 'play none none none'
      }
    })
  }

  if (document.querySelector('#mission-route')) {
    gsap.set('#mission-dot', {
      immediateRender: true,
      motionPath: {
        path: '#mission-route',
        align: '#mission-route',
        alignOrigin: [0.5, 0.5],
        start: 0,
        end: 0
      }
    })
    gsap.set('.mission-1, .mission-2, .mission-3, .mission-4, .mission-5', { opacity: .55 })

    const mission = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.svg-section',
        start: 'top top',
        end: '+=2400',
        pin: true,
        scrub: 1,
        snap: 'labelsDirectional',
        invalidateOnRefresh: true,
        immediateRender: false
      }
    })

    mission
      .addLabel('départ')
      .to('#mission-dot', { motionPath: { path: '#mission-route', align: '#mission-route', alignOrigin: [0.5, 0.5], start: 0, end: .20 }, duration: 1 })
      .to('.mission-1', { opacity: 1, borderColor: '#facc15', duration: .25 }, '<')
      .addLabel('pastèques')
      .to('#mission-dot', { motionPath: { path: '#mission-route', align: '#mission-route', alignOrigin: [0.5, 0.5], start: .20, end: .40 }, duration: 1 })
      .to('.mission-2', { opacity: 1, borderColor: '#facc15', duration: .25 }, '<')
      .addLabel('boost')
      .to('#mission-dot', { motionPath: { path: '#mission-route', align: '#mission-route', alignOrigin: [0.5, 0.5], start: .40, end: .60 }, duration: 1 })
      .to('.mission-3', { opacity: 1, borderColor: '#facc15', duration: .25 }, '<')
      .addLabel('clé')
      .to('#mission-dot', { motionPath: { path: '#mission-route', align: '#mission-route', alignOrigin: [0.5, 0.5], start: .60, end: .80 }, duration: 1 })
      .to('.mission-4', { opacity: 1, borderColor: '#facc15', duration: .25 }, '<')
      .addLabel('cochons')
      .to('#mission-dot', { motionPath: { path: '#mission-route', align: '#mission-route', alignOrigin: [0.5, 0.5], start: .80, end: 1 }, duration: 1 })
      .to('.mission-5', { opacity: 1, borderColor: '#facc15', boxShadow: '0 0 24px #facc15', duration: .25 }, '<')
      .addLabel('victoire')
  }

  if (document.querySelector('.hero-section .btn-primary')) {
    gsap.to('.hero-section .btn-primary', { y: -6, repeat: -1, yoyo: true, duration: .8, ease: 'sine.inOut' })
  }

  const sprites = document.querySelectorAll('.sprite-frame')

  sprites.forEach((sprite) => {
    gsap.set(sprite, { backgroundPositionX: 0 })
    gsap.to(sprite, {
      y: -8,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })
  })

  // Reduced motion accessibility rule
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.set('.reveal-card, .world-card, .game-character, #route-line, .cta-bounce, .launch-grid, .sprite-frame', { clearProps: true })
  }
}
