import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function runDexCentralScripts() {
  const cleanups = []

  /* ── SIMPLE BACKGROUND: drifting dots ── */
  const canvas = document.getElementById('hero-canvas')
  if (canvas) {
    const ctx2 = canvas.getContext('2d')
    let W2, H2, particles = []
    const COUNT = 55

    function resizeCanvas() {
      if (!canvas) return
      W2 = canvas.width = window.innerWidth
      H2 = canvas.height = window.innerHeight
    }
    function seed() {
      particles = []
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * W2,
          y: Math.random() * H2,
          r: Math.random() * 1.4 + 0.6,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          a: Math.random() * 0.4 + 0.15,
        })
      }
    }
    resizeCanvas()
    seed()
    
    const handleResize = () => { resizeCanvas(); seed() }
    window.addEventListener('resize', handleResize)
    cleanups.push(() => window.removeEventListener('resize', handleResize))

    let animId;
    function drawBg() {
      if (!document.getElementById('hero-canvas')) return;
      ctx2.clearRect(0, 0, W2, H2)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = W2 + 10
        else if (p.x > W2 + 10) p.x = -10
        if (p.y < -10) p.y = H2 + 10
        else if (p.y > H2 + 10) p.y = -10
        ctx2.beginPath()
        ctx2.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx2.fillStyle = `rgba(14,165,233,${p.a})`
        ctx2.fill()
      }
      animId = requestAnimationFrame(drawBg)
    }
    drawBg()
    cleanups.push(() => cancelAnimationFrame(animId))
  }

  /* ── NAV SCROLL ── */
  const nav = document.getElementById('nav')
  if (nav) {
    const handleScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    cleanups.push(() => window.removeEventListener('scroll', handleScroll))
  }

  /* ── SCROLL REVEAL ── */
  const scrollTriggers = []
  gsap.utils.toArray('.reveal').forEach((el) => {
    const t = gsap.fromTo(el, { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
    if (t.scrollTrigger) scrollTriggers.push(t.scrollTrigger)
  })
  gsap.utils.toArray('.reveal-l').forEach((el) => {
    const t = gsap.fromTo(el, { opacity: 0, x: -50 }, {
      opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })
    if (t.scrollTrigger) scrollTriggers.push(t.scrollTrigger)
  })
  gsap.utils.toArray('.reveal-r').forEach((el) => {
    const t = gsap.fromTo(el, { opacity: 0, x: 50 }, {
      opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })
    if (t.scrollTrigger) scrollTriggers.push(t.scrollTrigger)
  })

  /* ── CHAPTER ANIMATIONS ── */
  gsap.utils.toArray('.chapter').forEach((ch) => {
    const info = ch.querySelector('.ch-info')
    const screen = ch.querySelector('.ch-screen')
    const tl = gsap.timeline({ scrollTrigger: { trigger: ch, start: 'top 80%', once: true } })
    tl.fromTo(info, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' })
      .fromTo(screen, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }, '-=.5')
    if (tl.scrollTrigger) scrollTriggers.push(tl.scrollTrigger)
  })

  /* ── 3D CARD TILT ── */
  const cards = document.querySelectorAll('.p-card,.int-card,.testi,.pc')
  const cardMoveListeners = []
  cards.forEach((card) => {
    const move = (e) => {
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      gsap.to(card, { rotateX: -y * 8, rotateY: x * 8, transformPerspective: 800, duration: 0.3, ease: 'power2.out' })
    }
    const leave = () =>
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power3.out' })
    
    card.addEventListener('mousemove', move)
    card.addEventListener('mouseleave', leave)
    cardMoveListeners.push({ card, move, leave })
  })
  cleanups.push(() => {
    cardMoveListeners.forEach(({ card, move, leave }) => {
      card.removeEventListener('mousemove', move)
      card.removeEventListener('mouseleave', leave)
    })
  })

  /* ── LAYER CLICK ── */
  const layers = document.querySelectorAll('.layer')
  const layerClickListeners = []
  layers.forEach((l) => {
    const click = function () {
      document.querySelectorAll('.layer').forEach((x) => x.classList.remove('on'))
      this.classList.add('on')
    }
    l.addEventListener('click', click)
    layerClickListeners.push({ l, click })
  })
  cleanups.push(() => {
    layerClickListeners.forEach(({ l, click }) => {
      l.removeEventListener('click', click)
    })
  })

  /* ── LIST ITEM ANIMATIONS ── */
  ;(function () {
    const LIST_SELECTORS = [
      { sel: '.feat-list li', arrow: '→', size: 'inherit' },
      { sel: '.p-feats li', arrow: '→', size: '.72rem' },
      { sel: '.pc-feats li', arrow: '✓', size: 'inherit' },
      { sel: '.portal-features li', arrow: '→', size: '.78rem' },
    ]
    LIST_SELECTORS.forEach(({ sel, arrow, size }) => {
      document.querySelectorAll(sel).forEach((li) => {
        // Prevent duplicate arrows if scripts re-run
        if (li.querySelector('.li-arr')) return
        const span = document.createElement('span')
        span.className = 'li-arr'
        span.textContent = arrow
        span.style.fontSize = size
        li.prepend(span)
      })
    })
    LIST_SELECTORS.forEach(({ sel }) => {
      const groups = new Map()
      document.querySelectorAll(sel).forEach((li) => {
        const p = li.parentElement
        if (!groups.has(p)) groups.set(p, [])
        groups.get(p).push(li)
      })
      groups.forEach((items, parent) => {
        const t = ScrollTrigger.create({
          trigger: parent,
          start: 'top 85%',
          once: true,
          onEnter: () =>
            gsap.to(items, { opacity: 1, x: 0, duration: 0.55, stagger: 0.08, ease: 'power3.out' }),
        })
        scrollTriggers.push(t)
      })
    })
    const ALL_LI = LIST_SELECTORS.flatMap(({ sel }) => [...document.querySelectorAll(sel)])
    const liListeners = []
    ALL_LI.forEach((li) => {
      const arr = li.querySelector('.li-arr')
      if (!arr) return
      const enter = () => {
        gsap.killTweensOf(arr)
        gsap.to(arr, {
          x: 28, opacity: 0, duration: 0.2, ease: 'power3.in',
          onComplete: () => {
            gsap.set(arr, { x: -18, opacity: 0 })
            gsap.to(arr, { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out' })
          },
        })
        gsap.to(li, { y: -4, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 })
      }
      const leave = () => gsap.to(li, { y: 0, duration: 0.4, ease: 'power2.out' })
      li.addEventListener('mouseenter', enter)
      li.addEventListener('mouseleave', leave)
      liListeners.push({ li, enter, leave })
    })
    cleanups.push(() => {
      liListeners.forEach(({ li, enter, leave }) => {
        li.removeEventListener('mouseenter', enter)
        li.removeEventListener('mouseleave', leave)
      })
    })

    const handleDocMouseMove = (e) => {
      ALL_LI.forEach((li) => {
        if (parseFloat(getComputedStyle(li).opacity) < 0.5) return
        const rect = li.getBoundingClientRect()
        const liMidY = rect.top + rect.height / 2
        const dist = Math.abs(e.clientY - liMidY)
        const hDist = Math.abs(e.clientX - (rect.left + rect.width / 2))
        if (dist < 80 && hDist < 500)
          gsap.to(li, { y: -(1 - dist / 80) * 5, duration: 0.3, ease: 'power2.out', overwrite: 'auto' })
        else gsap.to(li, { y: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' })
      })
    }
    document.addEventListener('mousemove', handleDocMouseMove)
    cleanups.push(() => document.removeEventListener('mousemove', handleDocMouseMove))
  })()

  /* ── ROLE IMPACT MATRIX ── */
  ;(function () {
    function animateCards(dept) {
      const panel = document.querySelector(`.rim-panel[data-dept="${dept}"]`)
      if (!panel) return
      const cards = panel.querySelectorAll('.rim-card')
      gsap.set(cards, { opacity: 0, y: 50, x: 0 })
      gsap.to(cards, {
        opacity: 1, y: 0, duration: 0.6,
        stagger: { each: 0.08, from: 'start' },
        ease: 'power3.out', delay: 0.05,
      })
    }
    
    const dtabs = document.querySelectorAll('.rim-dtab')
    const dtabListeners = []
    dtabs.forEach((dtab) => {
      const click = () => {
        const dept = dtab.dataset.dept
        document.querySelectorAll('.rim-dtab').forEach((d) => d.classList.remove('active'))
        dtab.classList.add('active')
        const current = document.querySelector('.rim-panel.active')
        if (current) {
          const outCards = current.querySelectorAll('.rim-card')
          gsap.to(outCards, {
            opacity: 0, y: -30, x: 20, duration: 0.35, stagger: 0.04, ease: 'power2.in',
            onComplete: () => {
              current.classList.remove('active')
              const next = document.querySelector(`.rim-panel[data-dept="${dept}"]`)
              if (next) {
                next.classList.add('active')
                animateCards(dept)
              }
            },
          })
        } else {
          const next = document.querySelector(`.rim-panel[data-dept="${dept}"]`)
          if (next) {
            next.classList.add('active')
            animateCards(dept)
          }
        }
      }
      dtab.addEventListener('click', click)
      dtabListeners.push({ dtab, click })
    })
    cleanups.push(() => {
      dtabListeners.forEach(({ dtab, click }) => {
        dtab.removeEventListener('click', click)
      })
    })

    const t = ScrollTrigger.create({ trigger: '#showcase', start: 'top 80%', once: true, onEnter: () => animateCards('hr') })
    scrollTriggers.push(t)

    const rimCards = document.querySelectorAll('.rim-card')
    const rimCardListeners = []
    rimCards.forEach((card) => {
      const move = (e) => {
        const r = card.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        gsap.to(card, {
          rotateX: -y * 7, rotateY: x * 9, transformPerspective: 900,
          duration: 0.3, ease: 'power2.out', overwrite: 'auto',
        })
      }
      const leave = () =>
        gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'elastic.out(1,.4)' })
      
      const enter = () => {
        const items = card.querySelectorAll('.rc-item')
        gsap.fromTo(items, { x: -12, opacity: 0.6 }, {
          x: 0, opacity: 1, duration: 0.35, stagger: 0.05, ease: 'power3.out',
        })
      }
      
      card.addEventListener('mousemove', move)
      card.addEventListener('mouseleave', leave)
      card.addEventListener('mouseenter', enter)
      rimCardListeners.push({ card, move, leave, enter })
    })
    cleanups.push(() => {
      rimCardListeners.forEach(({ card, move, leave, enter }) => {
        card.removeEventListener('mousemove', move)
        card.removeEventListener('mouseleave', leave)
        card.removeEventListener('mouseenter', enter)
      })
    })

    const jumpTargets = [
      { sel: '.rc-role', strength: 10 },
      { sel: '.rc-metric-val', strength: 16 },
      { sel: '.rc-metric-lbl', strength: 6 },
      { sel: '.rc-section-lbl', strength: 8 },
    ]
    const handleDocMouseMoveRim = (e) => {
      jumpTargets.forEach(({ sel, strength }) => {
        document.querySelectorAll(sel).forEach((el) => {
          const r = el.getBoundingClientRect()
          const cx = r.left + r.width / 2
          const cy = r.top + r.height / 2
          const dx = e.clientX - cx
          const dy = e.clientY - cy
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 140) {
            const f = 1 - dist / 140
            gsap.to(el, {
              x: (dx / dist) * f * strength,
              y: (dy / dist) * f * strength * 0.6,
              duration: 0.4, ease: 'power2.out', overwrite: 'auto',
            })
          } else gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' })
        })
      })
    }
    document.addEventListener('mousemove', handleDocMouseMoveRim)
    cleanups.push(() => document.removeEventListener('mousemove', handleDocMouseMoveRim))

    document.querySelectorAll('.rc-metric-val').forEach((el) => {
      const tVal = ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.fromTo(el, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.8)' }),
      })
      scrollTriggers.push(tVal)
    })
  })()

  /* ── CONTACT FORM ── */
  window.handleFormSubmit = function (e) {
    e.preventDefault()
    const form = document.getElementById('contactForm')
    const success = document.getElementById('formSuccess')
    if (!form || !success) return
    gsap.to(form, {
      opacity: 0, y: -20, duration: 0.4, ease: 'power2.in',
      onComplete: () => {
        form.style.display = 'none'
        success.style.display = 'block'
        gsap.fromTo(success, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' })
      },
    })
  }

  /* ── CREW REGISTRATION MODAL ── */
  window.openCrewModal = function () {
    const modal = document.getElementById('crewModal')
    if (!modal) return
    modal.classList.add('open')
    document.body.style.overflow = 'hidden'
    const body = document.getElementById('crewFormBody')
    if (body) body.scrollTop = 0
  }
  window.closeCrewModal = function () {
    const modal = document.getElementById('crewModal')
    if (!modal) return
    modal.classList.remove('open')
    document.body.style.overflow = ''
    setTimeout(() => {
      const suc = document.getElementById('mpSuccess')
      if (suc) suc.classList.remove('show')
      const btn = document.getElementById('crewSubmitBtn')
      if (btn) {
        btn.disabled = false
        btn.innerHTML =
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg> Submit to Manning Pool'
      }
    }, 500)
  }
  
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') window.closeCrewModal && window.closeCrewModal()
  }
  document.addEventListener('keydown', handleKeyDown)
  cleanups.push(() => document.removeEventListener('keydown', handleKeyDown))

  window.handleCVUpload = function (input) {
    const file = input.files && input.files[0]
    if (!file) return
    const nameEl = document.getElementById('cvFileName')
    if (nameEl) {
      nameEl.textContent = '✓ ' + file.name
      nameEl.style.display = 'block'
    }
    gsap.to('#cvDropzone', {
      borderColor: 'rgba(34,197,94,.8)',
      background: 'rgba(34,197,94,.08)',
      duration: 0.3,
    })
  }

  const dz = document.getElementById('cvDropzone')
  if (dz) {
    const dragover = (e) => {
      e.preventDefault()
      dz.classList.add('dragover')
    }
    const dragleave = () => dz.classList.remove('dragover')
    const drop = (e) => {
      e.preventDefault()
      dz.classList.remove('dragover')
      const f = e.dataTransfer.files
      if (f[0]) window.handleCVUpload({ files: f })
    }
    dz.addEventListener('dragover', dragover)
    dz.addEventListener('dragleave', dragleave)
    dz.addEventListener('drop', drop)
    cleanups.push(() => {
      dz.removeEventListener('dragover', dragover)
      dz.removeEventListener('dragleave', dragleave)
      dz.removeEventListener('drop', drop)
    })
  }

  window.submitCrewForm = function (e) {
    e.preventDefault()
    const btn = document.getElementById('crewSubmitBtn')
    if (!btn) return
    btn.textContent = 'Submitting…'
    btn.disabled = true
    const fname = document.getElementById('cf_fname')?.value || 'Seafarer'
    const lname = document.getElementById('cf_lname')?.value || ''
    const rank = document.getElementById('cf_rank')?.value || 'Position'
    const nat = document.getElementById('cf_nationality')?.value || '—'
    const yrs = document.getElementById('cf_years')?.value || '—'
    const email = document.getElementById('cf_email')?.value || '—'
    const avail = document.getElementById('cf_emptype')?.value || '—'
    const ref = 'DC-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000)
    
    setTimeout(() => {
      const mpRef = document.getElementById('mpRef')
      const mpName = document.getElementById('mpName')
      const mpRank = document.getElementById('mpRank')
      const mpNat = document.getElementById('mpNat')
      const mpExp = document.getElementById('mpExp')
      const mpEmail = document.getElementById('mpEmail')
      const mpAvail = document.getElementById('mpAvail')
      const suc = document.getElementById('mpSuccess')
      
      if (mpRef) mpRef.textContent = 'POOL-REF: ' + ref
      if (mpName) mpName.textContent = fname + ' ' + lname
      if (mpRank) mpRank.textContent = rank
      if (mpNat) mpNat.textContent = nat
      if (mpExp) mpExp.textContent = yrs
      if (mpEmail) mpEmail.textContent = email
      if (mpAvail) mpAvail.textContent = avail
      if (suc) suc.classList.add('show')
      
      gsap.fromTo('.mp-profile-card', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.4 })
    }, 1200)
  }

  /* ── SIMPLE PRELOADER ── */
  ;(function () {
    const pl = document.getElementById('preloader')
    const bar = document.getElementById('plBar')
    if (!pl) return

    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => {
      if (bar) bar.style.width = '100%'
    })

    setTimeout(() => {
      pl.classList.add('done')
      document.body.style.overflow = ''
    }, 5000)
  })()

  return () => {
    // ScrollTriggers cleanup
    scrollTriggers.forEach(st => st.kill())
    // Global cleanups
    cleanups.forEach(fn => fn())
    // Clear global window references to avoid memory leaks
    window.handleFormSubmit = null
    window.openCrewModal = null
    window.closeCrewModal = null
    window.handleCVUpload = null
    window.submitCrewForm = null
  }
}
