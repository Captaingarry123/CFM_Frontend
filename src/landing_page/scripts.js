export function runDexCentralScripts() {
  const cleanups = []

  const nav = document.getElementById('nav')
  if (nav) {
    const handleScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    cleanups.push(() => window.removeEventListener('scroll', handleScroll))
  }

  /* Role Impact tabs — no animation, just switch panels */
  const dtabs = document.querySelectorAll('.rim-dtab')
  const dtabListeners = []
  dtabs.forEach((dtab) => {
    const click = () => {
      const dept = dtab.dataset.dept
      document.querySelectorAll('.rim-dtab').forEach((d) => d.classList.remove('active'))
      dtab.classList.add('active')
      document.querySelectorAll('.rim-panel').forEach((p) => p.classList.remove('active'))
      const next = document.querySelector(`.rim-panel[data-dept="${dept}"]`)
      if (next) next.classList.add('active')
    }
    dtab.addEventListener('click', click)
    dtabListeners.push({ dtab, click })
  })
  cleanups.push(() => {
    dtabListeners.forEach(({ dtab, click }) => dtab.removeEventListener('click', click))
  })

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
    layerClickListeners.forEach(({ l, click }) => l.removeEventListener('click', click))
  })

  window.handleFormSubmit = function (e) {
    e.preventDefault()
    const form = document.getElementById('contactForm')
    const success = document.getElementById('formSuccess')
    if (!form || !success) return
    form.style.display = 'none'
    success.style.display = 'block'
  }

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
    }, 300)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') window.closeCrewModal?.()
  }
  document.addEventListener('keydown', handleKeyDown)
  cleanups.push(() => document.removeEventListener('keydown', handleKeyDown))

  window.handleCVUpload = function (input) {
    const file = input.files?.[0]
    if (!file) return
    const nameEl = document.getElementById('cvFileName')
    if (nameEl) {
      nameEl.textContent = file.name
      nameEl.style.display = 'block'
    }
  }

  const dz = document.getElementById('cvDropzone')
  if (dz) {
    const dragover = (e) => { e.preventDefault(); dz.classList.add('dragover') }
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
      const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val }
      set('mpRef', 'POOL-REF: ' + ref)
      set('mpName', fname + ' ' + lname)
      set('mpRank', rank)
      set('mpNat', nat)
      set('mpExp', yrs)
      set('mpEmail', email)
      set('mpAvail', avail)
      document.getElementById('mpSuccess')?.classList.add('show')
    }, 800)
  }

  return () => {
    cleanups.forEach((fn) => fn())
    window.handleFormSubmit = null
    window.openCrewModal = null
    window.closeCrewModal = null
    window.handleCVUpload = null
    window.submitCrewForm = null
  }
}
