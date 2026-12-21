(() => {
  const id = 'G-PJQ8FH9BRE', key = 'spindl.analytics.v1'
  const labels = {
    cs: ['Nastavení cookies','Můžeme pomocí cookies Google Analytics měřit návštěvnost, otevření výletů, hledání spojů a kliknutí na mapy? Volbu můžete kdykoli změnit dole na stránce.', 'Povolit','Odmítnout','Jak Google používá data'],
    de: ['Cookie-Einstellungen','Dürfen wir mit Google Analytics-Cookies Besuche, Tourenaufrufe, Verbindungssuchen und Kartenklicks messen? Sie können Ihre Wahl unten auf der Seite ändern.', 'Erlauben','Ablehnen','Datennutzung durch Google'],
    pl: ['Ustawienia cookies','Czy możemy używać plików cookie Google Analytics do pomiaru odwiedzin, wyświetleń wycieczek, wyszukiwań połączeń i kliknięć map? Wybór można zmienić na dole strony.', 'Zezwól','Odrzuć','Jak Google używa danych'],
    en: ['Cookie settings','May we use Google Analytics cookies to count visits, trip views, bus searches and map clicks? You can change your choice at the bottom of the page.', 'Allow','Decline','How Google uses data']
  }
  function read(k) { try { return localStorage.getItem(k) } catch {} }
  const language = () => [read('spindlLang'),document.documentElement.lang,'en'].find(l => Object.hasOwn(labels,l))
  const host = document.createElement('div')
  host.style.cssText = 'clear:both;text-align:center;padding:12px 0 24px;width:100%;flex-shrink:0'
  document.querySelector('main').append(host)
  const root = host.attachShadow({mode:'open'})
  root.innerHTML = `<style>
    :host{font:16px/1.45 system-ui;color:#123248}
    dialog{border:0;border-radius:18px;padding:22px;max-width:min(390px,80vw);color:#123248;box-sizing:border-box;font:16px/1.45 system-ui}
    dialog::backdrop{background:#07213785}
    p{margin:8px 0} a,button{color:#07557b;font:inherit}
    section{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}
    button{cursor:pointer;background:white;border:1px solid #07557b;padding:10px;border-radius:12px;flex:1}
    #settings{font:14px system-ui;padding:8px 12px}
    button:hover{background:#e2f5fc}
  </style><button id="settings"></button><dialog aria-labelledby="cookieTitle"><strong id="cookieTitle"></strong><p></p><a target="_blank" rel="noopener noreferrer" href="https://policies.google.com/technologies/partner-sites"></a><section><button id="no"></button><button id="yes"></button></section></dialog>`
  const q = s => root.querySelector(s), dialog = q('dialog')
  function translate() {
    const [title, body, yes, no, privacy] = labels[language()]
    q('#settings').textContent = q('strong').textContent = title
    q('p').textContent = body
    q('#yes').textContent = yes
    q('#no').textContent = no
    q('a').textContent = privacy
  }
  translate()
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  q('#settings').onclick = () => { translate(); dialog.showModal() }
  let active = false
  const send = (...args) => window.gtag(...args)
  function enable() {
    if (active) return
    active = true
    window.dataLayer ||= []
    window.gtag = function(){ window.dataLayer.push(arguments) }
    send('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    send('js',new Date())
    send('config',id,{page_location:location.origin+location.pathname,page_referrer:'',language:language(),cookie_domain:'none',allow_google_signals:false,allow_ad_personalization_signals:false})
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id
    document.head.append(script)
  }
  function choose(ok) {
    try { localStorage.setItem(key,ok?'yes':'no') } catch {}
    dialog.close()
    if (ok) { window['ga-disable-'+id] = false; return enable() }
    window['ga-disable-'+id] = true
    if (active) {
      send('consent','update',{analytics_storage:'denied'})
      for (const k of ['_ga','_ga_'+id.slice(2)]) document.cookie = k+'=; Max-Age=0; Path=/'
      location.reload()
    }
  }
  q('#yes').onclick = () => choose(true)
  q('#no').onclick = () => choose(false)
  dialog.oncancel = e => { e.preventDefault(); choose(false) }
  window.addEventListener('storage',e => { if(e.key===key && e.newValue==='no' && active) choose(false); else if(e.key===key) location.reload() })
  if(read(key)==='yes') enable()
  else if(read(key)!=='no') dialog.showModal()
  const event = (name, data={}) => { if(active) send('event',name,{guide_language:language(),...data}) }
  document.addEventListener('submit',() => {
    if (/\/doprava(?:\.html)?\/?$/.test(location.pathname)) event('bus_search')
  },true)
  document.addEventListener('toggle',e => {
    if(e.target.matches?.('details[open]')) event('guide_card_open',{card_number:[...document.querySelectorAll('details')].indexOf(e.target)+1})
  },true)
  document.addEventListener('click',e => {
    const a = e.target.closest?.('a[href]')
    if(a && /(^|\.)(mapy\.(cz|com)|maps\.app\.goo\.gl|maps\.google\.com)$/.test(a.hostname)) event('guide_map_click')
  },true)
})()
