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
      if (!card.classList.contains('mission-1') && !card.classList.contains('mission-2') && !card.classList.contains('mission-3') && !card.classList.contains('mission-4') && !card.classList.contains('mission-5')) {
        gsap.from(card, { y: 60, opacity: 0, duration: .8, scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' } })
      }
    })
  }

  if (document.querySelector('.world-card')) {
    gsap.from('.world-card', { scale: .9, opacity: 0, duration: .7, stagger: .12, scrollTrigger: { trigger: '.world-grid', start: 'top 80%' } })
  }

  if (document.querySelector('.game-character') && document.querySelector('.game-portal')) {
    gsap.timeline({ repeat: -1, repeatDelay: 1 })
      .set('.game-character', { opacity: 1, x: 0 })
      .to('.game-portal', { scale: 1.35, duration: 1, ease: 'power2.out' })
      .to('.game-character', { x: 140, duration: 1.2, ease: 'power2.inOut' }, '-=0.5')
      .to('.game-character', { opacity: 0, duration: .6, ease: 'power1.out' }, '-=0.2')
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
    gsap.set('.launch-section h2, .launch-grid article.card', {
      y: 70,
      opacity: 0
    })

    gsap.timeline({
      scrollTrigger: {
        trigger: '.launch-grid',
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    })
      .to('.launch-section h2', { y: 0, opacity: 1, duration: 1.2, ease: 'back.out(1.5)' })
      .to('.launch-grid article.card:nth-child(1)', { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }, '-=0.8')
      .to('.launch-grid article.card:nth-child(2)', { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }, '-=0.7')
      .to('.launch-grid article.card:nth-child(3)', { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }, '-=0.7')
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
    gsap.set('.mission-1', { opacity: 1 })
    gsap.set('.mission-2', { opacity: .2 })
    gsap.set('.mission-3', { opacity: .2 })
    gsap.set('.mission-4', { opacity: .2 })
    gsap.set('.mission-5', { opacity: .2 })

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
      .addLabel('pastèques')
      .to('#mission-dot', { motionPath: { path: '#mission-route', align: '#mission-route', alignOrigin: [0.5, 0.5], start: .20, end: .40 }, duration: 1 })
      .to('.mission-2', { opacity: 1, borderColor: '#facc15', duration: 1 }, '<')
      .addLabel('boost')
      .to('#mission-dot', { motionPath: { path: '#mission-route', align: '#mission-route', alignOrigin: [0.5, 0.5], start: .40, end: .60 }, duration: 1 })
      .to('.mission-3', { opacity: 1, borderColor: '#facc15', duration: 1 }, '<')
      .addLabel('clé')
      .to('#mission-dot', { motionPath: { path: '#mission-route', align: '#mission-route', alignOrigin: [0.5, 0.5], start: .60, end: .80 }, duration: 1 })
      .to('.mission-4', { opacity: 1, borderColor: '#facc15', duration: 1 }, '<')
      .addLabel('cochons')
      .to('#mission-dot', { motionPath: { path: '#mission-route', align: '#mission-route', alignOrigin: [0.5, 0.5], start: .80, end: 1 }, duration: 1 })
      .to('.mission-5', { opacity: 1, borderColor: '#facc15', boxShadow: '0 0 24px #facc15', duration: 1 }, '<')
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
