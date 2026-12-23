(() => {
  const id = 'G-PJQ8FH9BRE', key = 'spindl.analytics.v1'
  const labels = {
    cs: ['Nastavení cookies','Můžeme pomocí cookies Google Analytics měřit návštěvnost, volbu jazyka, otevírání karet, hledání spojů včetně názvů zastávek a kliknutí na mapy, telefony a weby? Volbu můžete kdykoli změnit dole na stránce.', 'Povolit','Odmítnout','Jak Google používá data'],
    de: ['Cookie-Einstellungen','Dürfen wir mit Google Analytics-Cookies Besuche, Sprachwahl, Kartenaufrufe, Verbindungssuchen mit Haltestellennamen und Klicks auf Landkarten, Telefonnummern und Websites messen? Sie können Ihre Wahl unten auf der Seite ändern.', 'Erlauben','Ablehnen','Datennutzung durch Google'],
    pl: ['Ustawienia cookies','Czy możemy używać plików cookie Google Analytics do pomiaru odwiedzin, wyboru języka, otwarć kart, wyszukiwań połączeń z nazwami przystanków oraz kliknięć map, numerów telefonów i stron? Wybór można zmienić na dole strony.', 'Zezwól','Odrzuć','Jak Google używa danych'],
    en: ['Cookie settings','May we use Google Analytics cookies to count visits, language choices, card views, bus searches including stop names and clicks on maps, phone numbers and websites? You can change your choice at the bottom of the page.', 'Allow','Decline','How Google uses data']
  }
  function read(k) { try { return localStorage.getItem(k) } catch {} }
  const language = () => [document.documentElement.lang,read('spindlLang'),'en'].find(l => Object.hasOwn(labels,l))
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
// Load GA only with opt-in, in an empty document. Enhanced measurement
  // cannot see guide forms, link URLs, history or the user's search inputs.
  const page = location.pathname.split('/').pop().replace(/\.html$/,'') || 'index'
  const params = new URLSearchParams(location.search)
  const category = page==='rok' ? (Object.hasOwn(Directory.data,params.get('cat')) ? params.get('cat') : 'info') :
    page==='atrakce' && ['winter','summer'].includes(params.get('season')) ? page+'_'+params.get('season') : page
  const code = l => l==='cs'?'CZ':l.toUpperCase()
  const current = () => code(language())
  const path = location.origin+location.pathname
  const context = () => ({guide_language:current(),category_id:category,page_location:path,page_referrer:'',page_title:document.title.slice(0,100)})
  let active=false, viewed=false, frame, queue=[], client
  function send(...args) {
    if(!active)return
    if(!client)queue.push(args)
    else client.gtag(...args)
  }
  function event(name,data={}) {
    if(active)send('event',name,{...context(),...data})
  }
  function enable(){
    if(active)return
    active=true
    frame=document.createElement('iframe')
    frame.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;border:0;pointer-events:none;opacity:0.001'
    frame.tabIndex=-1
    frame.setAttribute('aria-hidden','true')
    frame.title='Analytics'
    frame.referrerPolicy='no-referrer'
    frame.src='ga-frame.html?v=13'
    frame.onload=()=>{
      if(!active||client||!frame?.contentWindow.gtag)return
      client=frame.contentWindow
      for(const args of queue)send(...args)
      queue=[]
      const script=client.document.createElement('script')
      script.async=true
      script.referrerPolicy='no-referrer'
      script.src='https://www.googletagmanager.com/gtag/js?id='+id
      client.document.head.append(script)
    }
    send('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    send('js',new Date())
    send('set',context())
    send('config',id,{...context(),send_page_view:false,cookie_domain:'none',allow_google_signals:false,allow_ad_personalization_signals:false})
    if(!viewed){
      event('page_view')
      if(page!=='index')event('guide_category_open')
      viewed=true
    }
    document.body.append(frame)
  }
  function choose(ok) {
    try { localStorage.setItem(key,ok?'yes':'no') } catch {}
    dialog.close()
    if(ok)return enable()
    active=false
    queue=[]
    if(client)client['ga-disable-'+id]=true
    frame?.remove()
    client=frame=null
    for(const k of ['_ga','_ga_'+id.slice(2)])document.cookie=k+'=; Max-Age=0; Path=/'
  }
  q('#yes').onclick=()=>choose(true)
  q('#no').onclick=()=>choose(false)
  dialog.oncancel=e=>{e.preventDefault();choose(false)}
  window.addEventListener('storage',e=>{
    if(e.key!==key && e.key!==null)return
    if(read(key)==='yes')choose(true)
    else if(active)choose(false)
  })
  window.addEventListener('pageshow',e=>{
    if(e.persisted && read(key)!=='yes' && active)choose(false)
  })
  if(read(key)==='yes')enable()
  else if(read(key)!=='no')dialog.showModal()

  // Keys are independent of translations, filtering and GPS reordering.
  const names={
  "akce": {
    "Městský kalendář akcí": "akce-mestsky-kalendar-akci",
    "Städtischer Veranstaltungskalender": "akce-mestsky-kalendar-akci",
    "Miejski kalendarz wydarzeń": "akce-mestsky-kalendar-akci",
    "Municipal events calendar": "akce-mestsky-kalendar-akci",
    "Akce skiareálu": "akce-akce-skiarealu",
    "Veranstaltungen im Skigebiet": "akce-akce-skiarealu",
    "Wydarzenia ośrodka narciarskiego": "akce-akce-skiarealu",
    "Ski resort events": "akce-akce-skiarealu"
  },
  "atrakce": {
    "Sáňkařská dráha": "atrakce-sankarska-draha",
    "Rodelbahn": "atrakce-sankarska-draha",
    "Trasa saneczkowa": "atrakce-sankarska-draha",
    "Sledge run": "atrakce-sankarska-draha",
    "Městské kluziště Špindlerův Mlýn": "atrakce-mestske-kluziste-spindleruv-mlyn",
    "Städtische Eisbahn Špindlerův Mlýn": "atrakce-mestske-kluziste-spindleruv-mlyn",
    "Lodowisko miejskie w Szpindlu": "atrakce-mestske-kluziste-spindleruv-mlyn",
    "Municipal ice rink Špindlerův Mlýn": "atrakce-mestske-kluziste-spindleruv-mlyn",
    "Zimní stadion Vrchlabí": "atrakce-zimni-stadion-vrchlabi",
    "Eishalle Vrchlabí": "atrakce-zimni-stadion-vrchlabi",
    "Lodowisko kryte Vrchlabí": "atrakce-zimni-stadion-vrchlabi",
    "Vrchlabí ice arena": "atrakce-zimni-stadion-vrchlabi",
    "Snowtubing / Tubing Park": "atrakce-snowtubing-tubing-park",
    "Bobová dráha": "atrakce-bobova-draha",
    "Sommerrodelbahn": "atrakce-bobova-draha",
    "Tor saneczkowy": "atrakce-bobova-draha",
    "Bobsleigh Track": "atrakce-bobova-draha",
    "Lanová dráha Svatý Petr - Pláň": "atrakce-lanova-draha-svaty-petr-plan",
    "Seilbahn Svatý Petr - Pláň": "atrakce-lanova-draha-svaty-petr-plan",
    "Kolejka Svatý Petr - Pláň": "atrakce-lanova-draha-svaty-petr-plan",
    "Svatý Petr - Pláň Chairlift": "atrakce-lanova-draha-svaty-petr-plan",
    "Lanová dráha Medvědín": "atrakce-lanova-draha-medvedin",
    "Seilbahn Medvědín": "atrakce-lanova-draha-medvedin",
    "Kolejka Medvědín": "atrakce-lanova-draha-medvedin",
    "Medvědín Chairlift": "atrakce-lanova-draha-medvedin",
    "Adventure Park": "atrakce-adventure-park",
    "Monkey Park": "atrakce-monkey-park",
    "ZIP LINE": "atrakce-zip-line"
  },
  "pujcovny": {
    "Colorado Ski Rental": "pujcovny-colorado-ski-rental",
    "Felicity Ski Rent": "pujcovny-felicity-ski-rent",
    "M SPORT": "pujcovny-m-sport",
    "MAJA SPORT": "pujcovny-maja-sport",
    "ROSSI SPORT": "pujcovny-rossi-sport",
    "SK’Loquitas": "pujcovny-sk-loquitas",
    "Ski Krakonoš / SportMixer": "pujcovny-ski-krakonos-sportmixer",
    "Ski school V.I.P.": "pujcovny-ski-school-v-i-p",
    "Skirent Monika": "pujcovny-skirent-monika",
    "Snowmonkey": "pujcovny-snowmonkey",
    "Spindl Motion (Skiareál)": "pujcovny-spindl-motion-skiareal",
    "Yellow Point": "pujcovny-yellow-point"
  },
  "skoly": {
    "DEMOTEAM.cz": "skoly-demoteam-cz",
    "MAJA SPORT": "skoly-maja-sport",
    "SK Loquita’s": "skoly-sk-loquita-s",
    "Ski Krakonoš / SportMixer": "skoly-ski-krakonos-sportmixer",
    "Ski school V.I.P.": "skoly-ski-school-v-i-p",
    "SKOL MAX": "skoly-skol-max",
    "Snowmonkey": "skoly-snowmonkey",
    "Yellow Point": "skoly-yellow-point"
  },
  "skialpy": {
    "Svatý Petr – Stoh – Výrovka": "skialpy-svaty-petr-stoh-vyrovka",
    "Martinova bouda – Labská bouda": "skialpy-martinova-bouda-labska-bouda",
    "Bílé Labe – Luční bouda": "skialpy-bile-labe-lucni-bouda",
    "Medvědí koleno – Brádlerovy Boudy": "skialpy-medvedi-koleno-bradlerovy-boudy"
  },
  "bezky": {
    "Buď FIT – Labský důl": "bezky-bud-fit-labsky-dul",
    "Horní Mísečky – okruhy": "bezky-horni-misecky-okruhy",
    "Horní Mísečky – Rundloipen": "bezky-horni-misecky-okruhy",
    "Horní Mísečky – pętle": "bezky-horni-misecky-okruhy",
    "Horní Mísečky – loops": "bezky-horni-misecky-okruhy",
    "Horní Mísečky – Janova Hora – Rovinka": "bezky-horni-misecky-janova-hora-rovinka",
    "Horní Mísečky – Rovinka – Špindlerův Mlýn": "bezky-horni-misecky-rovinka-spindleruv-mlyn",
    "Špindlerův Mlýn – Horní Mísečky": "bezky-spindleruv-mlyn-horni-misecky",
    "Svatý Petr – Pláň – Krásná Pláň": "bezky-svaty-petr-plan-krasna-plan",
    "Horní Mísečky – Zlaté návrší – Labská bouda": "bezky-horni-misecky-zlate-navrsi-labska-bouda"
  },
  "zimnipesi": {
    "Údolí Bílého Labe a zpět": "zimnipesi-udoli-bileho-labe-a-zpet",
    "Tal der Weißen Elbe und zurück": "zimnipesi-udoli-bileho-labe-a-zpet",
    "Dolina Białej Łaby i z powrotem": "zimnipesi-udoli-bileho-labe-a-zpet",
    "White Elbe valley and back": "zimnipesi-udoli-bileho-labe-a-zpet",
    "Špindlerova bouda – Moravská bouda": "zimnipesi-spindlerova-bouda-moravska-bouda",
    "Spindlerbaude – Moravská bouda": "zimnipesi-spindlerova-bouda-moravska-bouda",
    "Špindlerova Bouda – Moravská bouda": "zimnipesi-spindlerova-bouda-moravska-bouda",
    "Moravská bouda – Dívčí lávky: vlastní sáňky": "zimnipesi-moravska-bouda-divci-lavky-vlastni-sanky",
    "Moravská bouda – Dívčí lávky: eigener Schlitten": "zimnipesi-moravska-bouda-divci-lavky-vlastni-sanky",
    "Moravská bouda – Dívčí lávky: własne sanki": "zimnipesi-moravska-bouda-divci-lavky-vlastni-sanky",
    "Moravská bouda – Dívčí lávky: bring your own sledge": "zimnipesi-moravska-bouda-divci-lavky-vlastni-sanky",
    "Procházka k Dívčím lávkám": "zimnipesi-prochazka-k-divcim-lavkam",
    "Spaziergang zu Dívčí lávky": "zimnipesi-prochazka-k-divcim-lavkam",
    "Spacer do Dívčích lávek": "zimnipesi-prochazka-k-divcim-lavkam",
    "Walk to Dívčí lávky": "zimnipesi-prochazka-k-divcim-lavkam"
  },
  "cyklo": {
    "Údolí Bílého Labe a zpět do Špindlu": "cyklo-udoli-bileho-labe-a-zpet-do-spindlu",
    "Tal der Weißen Elbe und zurück nach Špindl": "cyklo-udoli-bileho-labe-a-zpet-do-spindlu",
    "Dolina Białej Łaby i powrót do Szpindla": "cyklo-udoli-bileho-labe-a-zpet-do-spindlu",
    "White Elbe Valley and back to Špindl": "cyklo-udoli-bileho-labe-a-zpet-do-spindlu",
    "Labský důl a zpět do Špindlu": "cyklo-labsky-dul-a-zpet-do-spindlu",
    "Elbgrund und zurück nach Špindl": "cyklo-labsky-dul-a-zpet-do-spindlu",
    "Labský důl i powrót do Szpindla": "cyklo-labsky-dul-a-zpet-do-spindlu",
    "Labský důl valley and back to Špindl": "cyklo-labsky-dul-a-zpet-do-spindlu",
    "Medvědín, Labská bouda a zpět do Špindlu": "cyklo-medvedin-labska-bouda-a-zpet-do-spindlu",
    "Medvědín, Labská bouda und zurück nach Špindl": "cyklo-medvedin-labska-bouda-a-zpet-do-spindlu",
    "Medvědín, Labská bouda i powrót do Szpindla": "cyklo-medvedin-labska-bouda-a-zpet-do-spindlu",
    "Medvědín, Labská bouda and back to Špindl": "cyklo-medvedin-labska-bouda-a-zpet-do-spindlu",
    "Medvědín, Rovinka a zpět do Špindlu": "cyklo-medvedin-rovinka-a-zpet-do-spindlu",
    "Medvědín, Rovinka und zurück nach Špindl": "cyklo-medvedin-rovinka-a-zpet-do-spindlu",
    "Medvědín, Rovinka i powrót do Szpindla": "cyklo-medvedin-rovinka-a-zpet-do-spindlu",
    "Medvědín, Rovinka and back to Špindl": "cyklo-medvedin-rovinka-a-zpet-do-spindlu",
    "Medvědín, Rovinka (alternativa) a zpět do Špindlu": "cyklo-medvedin-rovinka-alternativa-a-zpet-do-spindlu",
    "Medvědín, Rovinka (Alternative) und zurück nach Špindl": "cyklo-medvedin-rovinka-alternativa-a-zpet-do-spindlu",
    "Medvědín, Rovinka (wariant) i powrót do Szpindla": "cyklo-medvedin-rovinka-alternativa-a-zpet-do-spindlu",
    "Medvědín, Rovinka alternative and back to Špindl": "cyklo-medvedin-rovinka-alternativa-a-zpet-do-spindlu",
    "Špindl, Luční bouda a zpět": "cyklo-spindl-lucni-bouda-a-zpet",
    "Špindl, Luční bouda und zurück": "cyklo-spindl-lucni-bouda-a-zpet",
    "Szpindl, Luční bouda i powrót": "cyklo-spindl-lucni-bouda-a-zpet",
    "Špindl, Luční bouda and back": "cyklo-spindl-lucni-bouda-a-zpet",
    "Z Plání do Špindlu": "cyklo-z-plani-do-spindlu",
    "Von Pláň nach Špindl": "cyklo-z-plani-do-spindlu",
    "Z Plání do Szpindla": "cyklo-z-plani-do-spindlu",
    "From Pláň to Špindl": "cyklo-z-plani-do-spindlu",
    "Z Plání na Luční boudu a zpět do Špindlu": "cyklo-z-plani-na-lucni-boudu-a-zpet-do-spindlu",
    "Von Pláň zur Luční bouda und zurück nach Špindl": "cyklo-z-plani-na-lucni-boudu-a-zpet-do-spindlu",
    "Z Plání do Luční boudy i powrót do Szpindla": "cyklo-z-plani-na-lucni-boudu-a-zpet-do-spindlu",
    "From Pláň to Luční bouda and back to Špindl": "cyklo-z-plani-na-lucni-boudu-a-zpet-do-spindlu",
    "Labská stezka - Špindl - Vrchlabí": "cyklo-labska-stezka-spindl-vrchlabi",
    "Elberadweg - Špindl - Vrchlabí": "cyklo-labska-stezka-spindl-vrchlabi",
    "Łabska trasa - Szpindl - Vrchlabí": "cyklo-labska-stezka-spindl-vrchlabi",
    "Elbe Trail - Špindl - Vrchlabí": "cyklo-labska-stezka-spindl-vrchlabi",
    "Labská stezka - Medvědín - Vrchlabí": "cyklo-labska-stezka-medvedin-vrchlabi",
    "Elberadweg - Medvědín - Vrchlabí": "cyklo-labska-stezka-medvedin-vrchlabi",
    "Łabska trasa - Medvědín - Vrchlabí": "cyklo-labska-stezka-medvedin-vrchlabi",
    "Elbe Trail - Medvědín - Vrchlabí": "cyklo-labska-stezka-medvedin-vrchlabi",
    "Labská stezka - Pláně - Vrchlabí": "cyklo-labska-stezka-plane-vrchlabi",
    "Elberadweg - Pláň - Vrchlabí": "cyklo-labska-stezka-plane-vrchlabi",
    "Łabska trasa - Pláně - Vrchlabí": "cyklo-labska-stezka-plane-vrchlabi",
    "Elbe Trail - Pláň - Vrchlabí": "cyklo-labska-stezka-plane-vrchlabi"
  },
  "infotrasy": {
    "Kolem přehrady": "infotrasy-kolem-prehrady",
    "Rund um die Talsperre": "infotrasy-kolem-prehrady",
    "Wokół zapory": "infotrasy-kolem-prehrady",
    "Around the dam": "infotrasy-kolem-prehrady",
    "Hornická stezka": "infotrasy-hornicka-stezka",
    "Bergbau-Lehrpfad": "infotrasy-hornicka-stezka",
    "Ścieżka górnicza": "infotrasy-hornicka-stezka",
    "Mining trail": "infotrasy-hornicka-stezka",
    "Kolem přehrady s Limobarem": "infotrasy-kolem-prehrady-s-limobarem",
    "Rund um die Talsperre mit Limobar": "infotrasy-kolem-prehrady-s-limobarem",
    "Wokół zapory z Limobarem": "infotrasy-kolem-prehrady-s-limobarem",
    "Around the dam with Limobar": "infotrasy-kolem-prehrady-s-limobarem",
    "Harrachova skála": "infotrasy-harrachova-skala",
    "Harrachova skála Aussichtspunkt": "infotrasy-harrachova-skala",
    "Punkt widokowy Harrachova skála": "infotrasy-harrachova-skala",
    "Harrachova skála viewpoint": "infotrasy-harrachova-skala",
    "Labský důl": "infotrasy-labsky-dul",
    "Elbgrund / Labský důl": "infotrasy-labsky-dul",
    "Dolina Łaby": "infotrasy-labsky-dul",
    "Labský důl valley": "infotrasy-labsky-dul",
    "Bílé Labe": "infotrasy-bile-labe",
    "Weißwasser / Bílé Labe": "infotrasy-bile-labe",
    "Biała Łaba": "infotrasy-bile-labe",
    "White Elbe valley": "infotrasy-bile-labe",
    "Bílé Labe + Čertova strouha": "infotrasy-bile-labe-certova-strouha",
    "Weiße Elbe + Čertova strouha": "infotrasy-bile-labe-certova-strouha",
    "Biała Łaba + Čertova strouha": "infotrasy-bile-labe-certova-strouha",
    "White Elbe + Čertova strouha": "infotrasy-bile-labe-certova-strouha"
  },
  "mlynar": {
    "Zelený okruh (1,1 km)": "mlynar-zeleny-okruh-1-1-km",
    "Grüner Rundgang (1,1 km)": "mlynar-zeleny-okruh-1-1-km",
    "Zielona pętla (1,1 km)": "mlynar-zeleny-okruh-1-1-km",
    "Green Loop (1.1 km)": "mlynar-zeleny-okruh-1-1-km",
    "Červený okruh (2,8 km)": "mlynar-cerveny-okruh-2-8-km",
    "Roter Rundgang (2,8 km)": "mlynar-cerveny-okruh-2-8-km",
    "Czerwona pętla (2,8 km)": "mlynar-cerveny-okruh-2-8-km",
    "Red Loop (2.8 km)": "mlynar-cerveny-okruh-2-8-km",
    "Modrý okruh (3,1 km)": "mlynar-modry-okruh-3-1-km",
    "Blauer Rundgang (3,1 km)": "mlynar-modry-okruh-3-1-km",
    "Niebieska pętla (3,1 km)": "mlynar-modry-okruh-3-1-km",
    "Blue Loop (3.1 km)": "mlynar-modry-okruh-3-1-km"
  },
  "plan": {
    "Jelení Hravá NS": "plan-jeleni-hrava-ns",
    "Jelení Hravá NS · Naturlehrpfad": "plan-jeleni-hrava-ns",
    "Jelení Hravá NS · ścieżka edukacyjna": "plan-jeleni-hrava-ns",
    "Jelení Hravá NS · nature trail": "plan-jeleni-hrava-ns",
    "Mechová Pěšinka": "plan-mechova-pesinka",
    "Mechová Pěšinka · Moospfad": "plan-mechova-pesinka",
    "Mechová Pěšinka · ścieżka wśród mchów": "plan-mechova-pesinka",
    "Mechová Pěšinka · moss trail": "plan-mechova-pesinka",
    "Cesta za zvířátky": "plan-cesta-za-zviratky",
    "Cesta za zvířátky · Tierpfad": "plan-cesta-za-zviratky",
    "Cesta za zvířátky · szlak zwierząt": "plan-cesta-za-zviratky",
    "Cesta za zvířátky · animal trail": "plan-cesta-za-zviratky",
    "Klínové boudy a přes Stoh do Špindlu": "plan-klinove-boudy-a-pres-stoh-do-spindlu",
    "Klínové boudy über Stoh nach Špindlerův Mlýn": "plan-klinove-boudy-a-pres-stoh-do-spindlu",
    "Klínové boudy przez Stoh do Szpindlerowego Młyna": "plan-klinove-boudy-a-pres-stoh-do-spindlu",
    "Klínové boudy via Stoh to Špindlerův Mlýn": "plan-klinove-boudy-a-pres-stoh-do-spindlu",
    "Chalupa na rozcestí, Výrovka a zpět do Špindlu": "plan-chalupa-na-rozcesti-vyrovka-a-zpet-do-spindlu",
    "Chalupa na rozcestí, Výrovka und zurück nach Špindlerův Mlýn": "plan-chalupa-na-rozcesti-vyrovka-a-zpet-do-spindlu",
    "Chalupa na rozcestí, Výrovka i powrót do Szpindlerowego Młyna": "plan-chalupa-na-rozcesti-vyrovka-a-zpet-do-spindlu",
    "Chalupa na rozcestí, Výrovka and back to Špindlerův Mlýn": "plan-chalupa-na-rozcesti-vyrovka-a-zpet-do-spindlu",
    "Chalupa na rozcestí, Výrovka, Luční bouda a zpět do Špindlu": "plan-chalupa-na-rozcesti-vyrovka-lucni-bouda-a-zpet-do-spindlu",
    "Chalupa na rozcestí, Výrovka, Luční bouda und zurück nach Špindlerův Mlýn": "plan-chalupa-na-rozcesti-vyrovka-lucni-bouda-a-zpet-do-spindlu",
    "Chalupa na rozcestí, Výrovka, Luční bouda i powrót do Szpindlerowego Młyna": "plan-chalupa-na-rozcesti-vyrovka-lucni-bouda-a-zpet-do-spindlu",
    "Chalupa na rozcestí, Výrovka, Luční bouda and back to Špindlerův Mlýn": "plan-chalupa-na-rozcesti-vyrovka-lucni-bouda-a-zpet-do-spindlu",
    "Chalupa na rozcestí, Luční bouda, Sněžka, Špindlerova bouda": "plan-chalupa-na-rozcesti-lucni-bouda-snezka-spindlerova-bouda",
    "Luční bouda, Sněžka a zpět do Špindlu": "plan-lucni-bouda-snezka-a-zpet-do-spindlu",
    "Luční bouda, Sněžka und zurück nach Špindlerův Mlýn": "plan-lucni-bouda-snezka-a-zpet-do-spindlu",
    "Luční bouda, Sněžka i powrót do Szpindlerowego Młyna": "plan-lucni-bouda-snezka-a-zpet-do-spindlu",
    "Luční bouda, Sněžka and back to Špindlerův Mlýn": "plan-lucni-bouda-snezka-a-zpet-do-spindlu"
  },
  "medvedin": {
    "Horní Mísečky a sestup do Špindlu": "medvedin-horni-misecky-a-sestup-do-spindlu",
    "Horní Mísečky und Abstieg nach Špindl": "medvedin-horni-misecky-a-sestup-do-spindlu",
    "Horní Mísečky i zejście do Szpindla": "medvedin-horni-misecky-a-sestup-do-spindlu",
    "Horní Mísečky and descent to Špindl": "medvedin-horni-misecky-a-sestup-do-spindlu",
    "Harrachova skála a Labská": "medvedin-harrachova-skala-a-labska",
    "Harrachfelsen und Labská": "medvedin-harrachova-skala-a-labska",
    "Harrachova skála i Labská": "medvedin-harrachova-skala-a-labska",
    "Harrachova Rock and Labská": "medvedin-harrachova-skala-a-labska",
    "Harrachova skála a zpět do Špindlu": "medvedin-harrachova-skala-a-zpet-do-spindlu",
    "Harrachfelsen und zurück nach Špindl": "medvedin-harrachova-skala-a-zpet-do-spindlu",
    "Harrachova skála i powrót do Szpindla": "medvedin-harrachova-skala-a-zpet-do-spindlu",
    "Harrachova Rock and back to Špindl": "medvedin-harrachova-skala-a-zpet-do-spindlu",
    "Medvědí stezka do Špindlu": "medvedin-medvedi-stezka-do-spindlu",
    "Bärenweg nach Špindl": "medvedin-medvedi-stezka-do-spindlu",
    "Niedźwiedzia ścieżka do Szpindla": "medvedin-medvedi-stezka-do-spindlu",
    "Bear Trail to Špindl": "medvedin-medvedi-stezka-do-spindlu",
    "Špindlmanova mise": "medvedin-spindlmanova-mise",
    "Špindlmans Mission": "medvedin-spindlmanova-mise",
    "Misja Špindlmana": "medvedin-spindlmanova-mise",
    "Špindlman Mission": "medvedin-spindlmanova-mise",
    "Vodopády, Pramen Labe a zpět": "medvedin-vodopady-pramen-labe-a-zpet",
    "Wasserfälle, Elbquelle und zurück": "medvedin-vodopady-pramen-labe-a-zpet",
    "Wodospady, Źródło Łaby i powrót": "medvedin-vodopady-pramen-labe-a-zpet",
    "Waterfalls, Elbe Spring and back": "medvedin-vodopady-pramen-labe-a-zpet",
    "Harrachovy kameny, Dvoračky a Mísečky": "medvedin-harrachovy-kameny-dvoracky-a-misecky",
    "Harrachsteine, Dvoračky und Mísečky": "medvedin-harrachovy-kameny-dvoracky-a-misecky",
    "Harrachovy kameny, Dvoračky i Mísečky": "medvedin-harrachovy-kameny-dvoracky-a-misecky",
    "Harrach Rocks, Dvoračky and Mísečky": "medvedin-harrachovy-kameny-dvoracky-a-misecky",
    "Vodopády, Pramen Labe a Špindlerovka": "medvedin-vodopady-pramen-labe-a-spindlerovka",
    "Wasserfälle, Elbquelle und Spindlerbaude": "medvedin-vodopady-pramen-labe-a-spindlerovka",
    "Wodospady, Źródło Łaby i Špindlerovka": "medvedin-vodopady-pramen-labe-a-spindlerovka",
    "Waterfalls, Elbe Spring and Špindlerovka": "medvedin-vodopady-pramen-labe-a-spindlerovka",
    "Pramen Labe a Sněžné jámy zpět na Medvědín": "medvedin-pramen-labe-a-snezne-jamy-zpet-na-medvedin",
    "Elbquelle und Schneegruben zurück zum Medvědín": "medvedin-pramen-labe-a-snezne-jamy-zpet-na-medvedin",
    "Źródło Łaby i Śnieżne Kotły z powrotem na Medvědín": "medvedin-pramen-labe-a-snezne-jamy-zpet-na-medvedin",
    "Elbe Spring and Snow Pits back to Medvědín": "medvedin-pramen-labe-a-snezne-jamy-zpet-na-medvedin",
    "Pramen Labe a Labským dolem do Špindlu": "medvedin-pramen-labe-a-labskym-dolem-do-spindlu",
    "Elbquelle und Elbgrund nach Špindl": "medvedin-pramen-labe-a-labskym-dolem-do-spindlu",
    "Źródło Łaby i doliną Łaby do Szpindla": "medvedin-pramen-labe-a-labskym-dolem-do-spindlu",
    "Elbe Spring and Elbe Valley to Špindl": "medvedin-pramen-labe-a-labskym-dolem-do-spindlu"
  },
  "spindlerovka": {
    "Moravská bouda a zpět": "spindlerovka-moravska-bouda-a-zpet",
    "Moravská bouda und zurück": "spindlerovka-moravska-bouda-a-zpet",
    "Moravská bouda i z powrotem": "spindlerovka-moravska-bouda-a-zpet",
    "Moravská Bouda and back": "spindlerovka-moravska-bouda-a-zpet",
    "Přes Moravskou boudu do Špindlu": "spindlerovka-pres-moravskou-boudu-do-spindlu",
    "Über Moravská bouda nach Špindl": "spindlerovka-pres-moravskou-boudu-do-spindlu",
    "Przez Moravską boudę do Szpindla": "spindlerovka-pres-moravskou-boudu-do-spindlu",
    "Via Moravská Bouda to Špindl": "spindlerovka-pres-moravskou-boudu-do-spindlu",
    "Čertova strouha a Bílé Labe": "spindlerovka-certova-strouha-a-bile-labe",
    "Teufelsgrund und Weißwasser": "spindlerovka-certova-strouha-a-bile-labe",
    "Čertova strouha i Białe Łaby": "spindlerovka-certova-strouha-a-bile-labe",
    "Devil’s Ditch and White Elbe": "spindlerovka-certova-strouha-a-bile-labe",
    "Dívčí a Mužské kameny do Špindlu": "spindlerovka-divci-a-muzske-kameny-do-spindlu",
    "Mädelsteine und Mannsteine nach Špindl": "spindlerovka-divci-a-muzske-kameny-do-spindlu",
    "Dívčí i Mužské kameny do Szpindla": "spindlerovka-divci-a-muzske-kameny-do-spindlu",
    "Dívčí and Mužské Kameny to Špindl": "spindlerovka-divci-a-muzske-kameny-do-spindlu",
    "Dívčí kameny, Mužské kameny, Martinovka a zpět na Špindlerovku": "spindlerovka-divci-kameny-muzske-kameny-martinovka-a-zpet-na-spindlerovku",
    "Mädelsteine, Mannsteine, Martinova bouda und zurück zur Špindlerovka": "spindlerovka-divci-kameny-muzske-kameny-martinovka-a-zpet-na-spindlerovku",
    "Dívčí kameny, Mužské kameny, Martinovka i z powrotem na Špindlerovkę": "spindlerovka-divci-kameny-muzske-kameny-martinovka-a-zpet-na-spindlerovku",
    "Dívčí Kameny, Mužské Kameny, Martinovka and back to Špindlerovka": "spindlerovka-divci-kameny-muzske-kameny-martinovka-a-zpet-na-spindlerovku",
    "Luční bouda a Kozí hřbety do Špindlu": "spindlerovka-lucni-bouda-a-kozi-hrbety-do-spindlu",
    "Luční bouda und Kozí hřbety nach Špindl": "spindlerovka-lucni-bouda-a-kozi-hrbety-do-spindlu",
    "Luční bouda i Kozí hřbety do Szpindla": "spindlerovka-lucni-bouda-a-kozi-hrbety-do-spindlu",
    "Luční Bouda and Kozí Hřbety to Špindl": "spindlerovka-lucni-bouda-a-kozi-hrbety-do-spindlu",
    "Pramen Labe, Labská bouda a Pančava na Medvědín": "spindlerovka-pramen-labe-labska-bouda-a-pancava-na-medvedin",
    "Elbquelle, Labská bouda und Pantschefall zum Medvědín": "spindlerovka-pramen-labe-labska-bouda-a-pancava-na-medvedin",
    "Źródło Łaby, Labská bouda i Pančava na Medvědín": "spindlerovka-pramen-labe-labska-bouda-a-pancava-na-medvedin",
    "Elbe Spring, Labská Bouda and Pančava to Medvědín": "spindlerovka-pramen-labe-labska-bouda-a-pancava-na-medvedin",
    "Přes Luční boudu a Výrovku do Špindlu": "spindlerovka-pres-lucni-boudu-a-vyrovku-do-spindlu",
    "Über Luční bouda und Výrovka nach Špindl": "spindlerovka-pres-lucni-boudu-a-vyrovku-do-spindlu",
    "Przez Luční boudę i Výrovkę do Szpindla": "spindlerovka-pres-lucni-boudu-a-vyrovku-do-spindlu",
    "Via Luční Bouda and Výrovka to Špindl": "spindlerovka-pres-lucni-boudu-a-vyrovku-do-spindlu",
    "Pramen Labe, Labská bouda a Pančava do Špindlu": "spindlerovka-pramen-labe-labska-bouda-a-pancava-do-spindlu",
    "Elbquelle, Labská bouda und Pantschefall nach Špindl": "spindlerovka-pramen-labe-labska-bouda-a-pancava-do-spindlu",
    "Źródło Łaby, Labská bouda i Pančava do Szpindla": "spindlerovka-pramen-labe-labska-bouda-a-pancava-do-spindlu",
    "Elbe Spring, Labská Bouda and Pančava to Špindl": "spindlerovka-pramen-labe-labska-bouda-a-pancava-do-spindlu",
    "Pramen Labe a Labským dolem do Špindlu": "spindlerovka-pramen-labe-a-labskym-dolem-do-spindlu",
    "Elbquelle und Elbgrund nach Špindl": "spindlerovka-pramen-labe-a-labskym-dolem-do-spindlu",
    "Źródło Łaby i doliną Łaby do Szpindla": "spindlerovka-pramen-labe-a-labskym-dolem-do-spindlu",
    "Elbe Spring and Elbe Valley to Špindl": "spindlerovka-pramen-labe-a-labskym-dolem-do-spindlu",
    "Luční bouda, Výrovka, Rozcestí a Stoh": "spindlerovka-lucni-bouda-vyrovka-rozcesti-a-stoh",
    "Luční bouda, Výrovka, Rozcestí und Stoh": "spindlerovka-lucni-bouda-vyrovka-rozcesti-a-stoh",
    "Luční bouda, Výrovka, Rozcestí i Stoh": "spindlerovka-lucni-bouda-vyrovka-rozcesti-a-stoh",
    "Luční Bouda, Výrovka, Rozcestí and Stoh": "spindlerovka-lucni-bouda-vyrovka-rozcesti-a-stoh",
    "Sněžka a sestup do Špindlu": "spindlerovka-snezka-a-sestup-do-spindlu",
    "Schneekoppe und Abstieg nach Špindl": "spindlerovka-snezka-a-sestup-do-spindlu",
    "Śnieżka i zejście do Szpindla": "spindlerovka-snezka-a-sestup-do-spindlu",
    "Sněžka and descent to Špindl": "spindlerovka-snezka-a-sestup-do-spindlu"
  }
}
  function card(el){
    const row=el?.closest('details.route-card,.parking-card')
    if(!row)return {}
    const name=row.querySelector('.route-title,h2,h3,summary strong,strong')?.textContent.trim()
    if(!name)return {}
    let key
    if(row.matches('.parking-card'))key=row.querySelector('.destination-bus')?.href
      ?new URL(row.querySelector('.destination-bus').href).searchParams.get('place'):null
    else if(page==='rok'||page==='wellness'){
      const i=row.dataset.id
      key=i==null?'money-dcc':Directory.data[category][i]?.trip ||
        (category==='money'?Directory.exchange.trip:'services-taxi')
    }else key=names[page]?.[name]
    return key?{card_id:key,card_name:name.slice(0,100)}:{}
  }
  // Track an activation only when the disclosure actually opens.
  // Restored open state after GPS sorting must not generate a second event.
  document.addEventListener('click',e=>{
    if(!active)return
    const el=e.target
    const summary=el.closest?.('details.route-card > summary')
    if(summary&&!summary.parentElement.open){
      const row=summary.parentElement
      setTimeout(()=>{if(row.open&&row.isConnected)event('guide_card_open',card(row))},0)
    }
    const section=el.closest?.('.season-toggle')
    if(section?.getAttribute('aria-expanded')==='false')
      event('guide_section_select',{guide_section:section.id.slice(4)})
    if(el.closest?.('#lnk-trans'))event('guide_category_open',{category_id:'parking'})
    if(el.closest?.('#btn-tourism[aria-expanded="false"]'))event('guide_category_open',{category_id:'tourism'})
    const langBtn=el.closest?.('.lang-btn,#langs a')
    if(langBtn){
      const next=langBtn.hreflang||langBtn.lang||langBtn.id.slice(4)
      if(Object.hasOwn(labels,next)&&next!==language()){
        event('guide_language_change',{previous_language:current(),guide_language:code(next)})
        if(page==='index')send('set',{guide_language:code(next)})
      }
      return
    }
    if(el.closest?.('#txt-zachranka,button[onclick^="stahnoutAppku"]')){
      const ua=navigator.userAgent
      event('guide_external_click',{external_domain:/iPad|iPhone|iPod/.test(ua)?'apps.apple.com':/android/i.test(ua)?'play.google.com':'www.zachrankaapp.cz'})
      return
    }
    const a=el.closest?.('a[href]')
    if(!a)return
    const info=card(a)
    if(a.closest('#transport-menu'))info.category_id='parking'
    if(page==='doprava' && typeof Travel!=='undefined'){
      const place=params.get('place'), dest=Travel.get(place,language())
      if(dest && !document.getElementById('tripGoal')?.hidden && a.closest('#nearby,#results'))Object.assign(info,{destination_id:place,destination_name:dest.name.slice(0,100)})
    }
    if(a.protocol==='tel:')return event('guide_phone_click',info)
    if(!['https:','http:'].includes(a.protocol)||a.origin===location.origin)return
    const h=a.hostname,u=new URL(a.href)
    const mapy=/(^|\.)mapy\.(com|cz)$/.test(h)
    const google=h==='maps.app.goo.gl'||(h==='goo.gl'&&/^\/maps\b/.test(a.pathname))||
      /^maps\.google\.[a-z.]+$/.test(h)||(/^(www\.)?google\.[a-z.]+$/.test(h)&&/^\/maps(?:\/|$)/.test(a.pathname))
    if(mapy||google){
      const foot=u.searchParams.get('travelmode')==='walking'||u.searchParams.get('dirflg')==='w'||
        /^foot/.test(u.searchParams.get('routeType')||'')||/pěší trasa|walking route|Fußweg|trasa piesza/i.test(a.textContent)
      const action=foot?'walking':/\/(dir|route)\b/.test(a.pathname)?'directions':'map'
      return event('guide_map_click',{...info,map_provider:mapy?'mapy':'google',map_action:action})
    }
    event('guide_external_click',{...info,external_domain:h})
  },true)
  document.addEventListener('guide:search',e=>event('bus_search',e.detail))
})()

