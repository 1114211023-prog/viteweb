// Import our custom CSS
import '../scss/styles.scss'

// Import all of Bootstrap's JS
import * as bootstrap from 'bootstrap'

const menuToggle = document.querySelector('.menu-toggle')
const navLinks = document.querySelector('.nav-links')

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('open')
  navLinks.classList.toggle('open', isOpen)
  menuToggle.setAttribute('aria-expanded', String(isOpen))
})

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.classList.remove('open')
    navLinks?.classList.remove('open')
    menuToggle?.setAttribute('aria-expanded', 'false')
  })
})

const plans = {
  morning: {
    time: '08:30 — ASAKUSA',
    text: '在淺草寺清晨的人潮散去前漫步，買一份剛出爐的人形燒，感受寺町的寧靜。'
  },
  afternoon: {
    time: '14:00 — SHIBUYA',
    text: '穿梭澀谷的書店與小型展覽，從代官山走到中目黑，享受午後咖啡與街區風景。'
  },
  night: {
    time: '19:30 — SHINJUKU',
    text: '登上都廳展望台俯瞰萬家燈火，再到新宿黃金街，在小酒館中度過東京的夜晚。'
  }
}

const tabs = document.querySelectorAll('.day-tab')
const planTime = document.querySelector('#plan-time')
const planText = document.querySelector('#plan-text')

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => {
      item.classList.remove('active')
      item.setAttribute('aria-selected', 'false')
    })
    tab.classList.add('active')
    tab.setAttribute('aria-selected', 'true')

    const plan = plans[tab.dataset.plan]
    planTime.textContent = plan.time
    planText.textContent = plan.text
  })
})

const revealTargets = document.querySelectorAll('.food-card, .spot-row, .culture-layout, .plan-inner')
revealTargets.forEach((target) => target.classList.add('reveal'))

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      revealObserver.unobserve(entry.target)
    }
  })
}, { threshold: .12 })

revealTargets.forEach((target) => revealObserver.observe(target))

const sections = document.querySelectorAll('main section[id]')
const navAnchors = document.querySelectorAll('.nav-links a')

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navAnchors.forEach((anchor) => {
        anchor.classList.toggle('active', anchor.getAttribute('href') === `#${entry.target.id}`)
      })
    }
  })
}, { rootMargin: '-35% 0px -55%', threshold: 0 })

sections.forEach((section) => navObserver.observe(section))