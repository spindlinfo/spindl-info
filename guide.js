// Resolve the language before individual page templates render.
(() => {
  const languages = ['cs', 'de', 'pl', 'en']
  const url = new URL(location.href)
  let saved
  try { saved = localStorage.getItem('spindlLang') } catch {}
  const lang = [url.searchParams.get('lang'), saved, navigator.language.slice(0, 2), 'en']
    .find(code => languages.includes(code))
  const home = /\/(index\.html)?$/.test(url.pathname)
  if (url.searchParams.get('lang') !== lang && !home) {
    url.searchParams.set('lang', lang)
    history.replaceState(history.state, '', url)
  }
  try { localStorage.setItem('spindlLang', lang) } catch {}
  const tr = values => values[languages.indexOf(lang)]
  const types = {
    loop: ['Okruh', 'Rundweg', 'Pętla', 'Loop'],
    return: ['Tam a zpět', 'Hin und zurück', 'Tam i z powrotem', 'Out and back'],
    one: ['Jedním směrem', 'Einfache Strecke', 'W jedną stronę', 'One way']
  }
  document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('main.card')
    if (!card || home) return
    const nav = document.createElement('nav')
    nav.className = 'lang-switcher'
    nav.setAttribute('aria-label', tr(['Jazyk', 'Sprache', 'Język', 'Language']))
    for (const code of languages) {
      const a = document.createElement('a')
      const next = new URL(location.href)
      next.searchParams.set('lang', code)
      a.href = next.href
      a.hreflang = code
      a.textContent = code === 'cs' ? 'CZ' : code.toUpperCase()
      a.className = 'lang-btn'
      if (code === lang) a.setAttribute('aria-current', 'page')
      nav.append(a)
    }
    card.prepend(nav)
    const back = card.querySelector('a[href^="index.html"]')
    if (back) {
      back.textContent = '‹ ' + tr(['Zpět na hlavní nabídku','Zurück zum Hauptmenü','Wróć do menu głównego','Back to main menu'])
      back.className = 'button btn-main guide-back'
      back.removeAttribute('target')
    }
    for (const item of card.querySelectorAll('details.route-card')) {
      item.name = 'guide'
      const summary = item.querySelector('summary')
      if (!summary.querySelector('.chevron')) {
        summary.insertAdjacentHTML('afterbegin','<span aria-hidden="true" class="chevron">⌄</span>')
      }
      const type = item.dataset.kind
      if (types[type]) {
        const label = summary.querySelector('.route-type')
        label.textContent = [tr(types[type]), label.textContent].filter(Boolean).join(' · ')
      }
      if (item.dataset.summer) {
        const note = document.createElement('span')
        note.className = 'guide-warning'
        note.textContent = tr(['Letní trasa. V zimě mohou uzávěry výrazně prodloužit cestu.',
          'Sommertour. Wintersperren können zu langen Umwegen führen.',
          'Trasa letnia. Zimą zamknięcia szlaków mogą znacznie wydłużyć drogę.',
          'Summer route. Winter closures can add long detours.'])
        summary.append(note)
        const original = item.querySelector('.route-details a[href*="mapy.com/"]')
        if (original) {
          const preview = original.cloneNode(false)
          preview.href = item.dataset.summer
          preview.textContent = tr(['Letní náhled','Sommervorschau','Podgląd letni','Summer preview']) + ' · 15. 7. 2027'
          const info = document.createElement('p')
          info.className = 'route-desc'
          info.textContent = tr(['Údaje platí pro letní náhled. V Mapy.com zvolte skutečný den výletu. Export GPX se může lišit.',
            'Die Werte gelten für die Sommerplanung. In Mapy.com den tatsächlichen Wandertag wählen. Der GPX-Export kann abweichen.',
            'Dane dotyczą wariantu letniego. W Mapy.com ustaw dzień wycieczki. Eksport GPX może się różnić.',
            'Figures are for the summer preview. Set your trip date in Mapy.com. GPX exports may differ.'])
          original.before(info,preview)
        }
      }
    }
    card.addEventListener('click', event => {
      const trigger = event.target.closest('summary.route-trigger')
      if (!trigger) return
      requestAnimationFrame(() => {
        if (trigger.getBoundingClientRect().top < 0) trigger.scrollIntoView({block:'start'})
      })
    })
  })
})()


document.addEventListener('DOMContentLoaded', () => {
  const copy = {
    cs: ['Zkušební provoz – BETA', 'Průvodce průběžně aktualizujeme a rozšiřujeme. Některé informace nebo funkce mohou být nepřesné či dočasně nedostupné. Před výletem doporučujeme ověřit aktuální podmínky, průchodnost tras a provozní informace. Pokud objevíte chybu nebo máte dotaz, ', 'neváhejte nás kontaktovat'],
    en: ['Trial version – BETA', 'We regularly update and expand this guide. Some information may be inaccurate and some features may be temporarily unavailable. Before you set out, check local conditions, trail closures and service updates. If you spot an error or have a question, please ', 'contact us'],
    de: ['Testbetrieb – BETA', 'Wir aktualisieren und erweitern diesen Reiseführer laufend. Manche Angaben können ungenau oder Funktionen vorübergehend nicht verfügbar sein. Prüfen Sie vor Ihrem Ausflug die aktuellen Bedingungen, die Begehbarkeit der Wege und die Betriebshinweise. Bei Fragen oder Fehlern ', 'schreiben Sie uns gerne'],
    pl: ['Wersja testowa – BETA', 'Stale aktualizujemy i rozbudowujemy przewodnik. Niektóre informacje mogą być niedokładne, a funkcje chwilowo niedostępne. Przed wycieczką sprawdź aktualne warunki, dostępność szlaków i komunikaty organizacyjne. Jeśli zauważysz błąd lub masz pytanie, ', 'skontaktuj się z nami']
  }
  const note = document.createElement('footer')
  note.className = 'beta-note'
  const heading = document.createElement('strong')
  const contact = document.createElement('a')
  const field = document.getElementById('txt-feedback-ph')
  function render() {
    const code = document.documentElement.lang
    const [title, body, label] = copy[code] || copy.en
    heading.textContent = title
    contact.textContent = label
    contact.href = field ? '#feedback-heading' : 'index.html?lang=' + encodeURIComponent(code) + '#feedback-heading'
    note.replaceChildren(heading, body, contact, '.')
  }
  function focusForm() {
    if (!field) return
    if (!field.getClientRects().length) window.toggleMenu('main')
    field.focus({preventScroll:true})
    field.scrollIntoView({block:'center'})
  }
  if (field) {
    contact.addEventListener('click', e => { e.preventDefault(); focusForm() })
    if (location.hash === '#feedback-heading') requestAnimationFrame(focusForm)
  }
  render()
  document.querySelector('main').after(note)
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:['lang']})
})

