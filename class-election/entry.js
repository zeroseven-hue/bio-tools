'use strict'
const el = id => document.getElementById(id)
let activeCat = '全部'
let keyword = ''

function syncGuideThemeBtn() {
  const b = el('guideThemeBtn')
  if (!b) return
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark'
  b.textContent = isDark ? '☀️ 明亮' : '🌙 深色'
}
syncGuideThemeBtn()
el('guideThemeBtn')?.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', next)
  try { localStorage.setItem('bio_hall3_theme', next) } catch {}
  syncGuideThemeBtn()
})

function renderGuide() {
  const q = keyword.trim().toLowerCase()
  const visible = roles.filter(r => {
    const okCat = activeCat === '全部' || r.cat === activeCat
    const okQ = !q || (r.name + ' ' + r.summary + ' ' + r.cat).toLowerCase().includes(q)
    return okCat && okQ
  })
  el('items').replaceChildren(...visible.map(r => {
    const card = document.createElement('button')
    card.type = 'button'
    card.className = 'dutyCard guide-card'
    card.innerHTML = `<span class="pill">${r.cat}</span><h3>${r.name}</h3><p>${r.summary}</p>`
    card.onclick = () => {
      const modal = el('dutyModal')
      modal.innerHTML = dutyBody(r) + '<form method="dialog"><button class="go" autofocus>返回職務清單</button></form>'
      modal.showModal()
      modal.scrollTop = 0
    }
    return card
  }))
  if (!visible.length) {
    const empty = document.createElement('article')
    empty.textContent = '找不到符合條件的職務，請試試其他關鍵字。'
    el('items').append(empty)
  }
}

for (const category of ['全部', ...new Set(roles.map(r => r.cat))]) {
  const b = document.createElement('button')
  b.type = 'button'
  const count = roles.filter(r => category === '全部' || r.cat === category).length
  b.textContent = `${category} ${count}`
  b.className = category === activeCat ? 'active' : ''
  b.setAttribute('aria-pressed', String(category === activeCat))
  b.onclick = () => {
    activeCat = category
    for (const t of el('filters').children) {
      const on = t === b
      t.classList.toggle('active', on)
      t.setAttribute('aria-pressed', String(on))
    }
    renderGuide()
  }
  el('filters').append(b)
}

el('guideSearch')?.addEventListener('input', e => {
  keyword = e.target.value
  renderGuide()
})

renderGuide()
