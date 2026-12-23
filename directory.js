(() => {
  const params = new URLSearchParams(location.search)
  const lang = ['cs','de','pl','en'].includes(params.get('lang')) ? params.get('lang') : 'cs'
  const {name,t,url} = Year.ui(lang)
  const {data,sources,stops} = Directory
  const category = /\/wellness(?:\.html)?\/?$/.test(location.pathname) ? 'wellness' :
    Object.hasOwn(data,params.get('cat')) ? params.get('cat') : 'info'
  const cash = category==='money'
  const rows = cash ? [...data.money,{...data.info.find(r=>r.web==='ic'),...Directory.exchange}] : data[category]
  const title = name(category)
  document.documentElement.lang = lang
  document.title = title+' · SPINDL info'
  document.getElementById('subtitle').textContent = title
  document.querySelector('.footer a').href='https://www.spindleruv-mlyn.com/'+(lang==='cs'?'cz':lang)+'/'
  const root = document.getElementById('content')
  const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
  const button = (href,label,style='main') => '<a class="button btn-'+style+'" href="'+escape(href)+'"'+
    (href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'')+'>'+escape(label)+'</a>'
  function external(key,label) {
    const link = sources[key]
    return link ? button(link[lang] || link.en || link.cs,'🌐 '+t(label)) : ''
  }
  const health = category==='health'
  const note = t(['Ověřte aktuální provoz a ceny, zejména o svátcích.','Öffnungszeiten und Preise besonders an Feiertagen prüfen.','Sprawdź godziny i ceny, szczególnie w święta.','Check hours and prices, especially on holidays.'])
  const hotel = t(['Před návštěvou hotelu ověřte vstup bez ubytování, rezervaci a věkové limity.','Vorab Tageszugang, Reservierung und Altersgrenzen beim Hotel klären.','Zapytaj hotel o wstęp bez noclegu, rezerwację i limit wieku.','Ask the hotel about day access, booking and age limits.'])
  const emergency = [
    ['112','Tísňová linka','Notruf','Numer alarmowy','Emergency'],
    ['155','Záchranná služba','Rettungsdienst','Pogotowie ratunkowe','Ambulance'],
    ['150','Hasiči','Feuerwehr','Straż pożarna','Fire service'],
    ['158','Policie','Polizei','Policja','Police'],
    ['+4201210','Horská služba','Bergrettung','Ratownictwo górskie','Mountain rescue']
  ]
  const home = 'index.html?lang='+lang+'&panel='
  function advice(){
    if(!cash)return ''
    const [title,intro,choose,fees,cancel,limits]=Directory.advice.map(t)
    return '<details class="route-card"><summary class="route-trigger"><strong>💳 '+title+'</strong></summary><div class="item-body">'+
      [intro,choose+' <strong>“Without conversion” '+t(['nebo','oder','lub','or'])+' “Decline conversion”</strong>.',fees,cancel,limits].map(line=>'<p class="route-desc">'+line+'</p>').join('')+
      external('dcc','KB · DCC')+external('euro','Euronet · FAQ')+'</div></details>'
  }
  const position=t(['GPS je orientační, může označovat budovu.','GPS kann auf das Gebäude verweisen.','GPS może wskazywać budynek.','GPS pins may indicate the building.'])
  const verify=t(['Ověřit před cestou','Vorab prüfen','Sprawdź przed wizytą','Check before visiting'])
  const tap=t(['Bezkontaktní výběr.','Kontaktlose Abhebung.','Wypłata zbliżeniowa.','Contactless withdrawal.'])
  root.innerHTML = button(home+'year-round','‹ '+title)+
    '<h1 class="hero-title">'+escape(title)+'</h1>'+
    (health?emergency.map(([number,...labels])=>button('tel:'+number,number.replace('+420','+420 ')+' · '+t(labels))).join(''):'')+
    '<div class="tap-hint notice-hint">'+(cash?position:note+(category==='shops'?' '+position:''))+(['wellness','fun'].includes(category)?' '+hotel:'')+'</div>'+
    (category==='info'?'<p class="route-desc">'+t(['Centra Skiareálu řeší skipasy a lanovky. Na Horních Mísečkách je pouze samoobslužný Skipas Point.','Die Skigebietszentren beraten zu Skipässen und Liften. In Horní Mísečky gibt es nur einen Selbstbedienungsautomaten (Skipas Point).','Punkty ośrodka obsługują karnety i wyciągi. W Horních Mísečkach jest tylko samoobsługowy Skipas Point.','Resort centres handle ski passes and lifts. Horní Mísečky has only a self-service Skipas Point.'])+'</p>':'')+
    advice()+'<div id="geo"></div><div id="cards"></div>'+
    (health?external('dent',['Zubní pohotovost · rozpis VZP','Zahnärztlicher Notdienst · VZP','Dyżury stomatologiczne · VZP','Emergency dentists · VZP roster']):'')+
    button('doprava.html?lang='+lang,t(['🚌 Doprava','🚌 Verkehr','🚌 Transport','🚌 Transport']))+
    button(home+'transport',t(['🅿️ Parkování','🅿️ Parken','🅿️ Parking','🅿️ Parking']))+
    (health?'':button(url('health'),name('health')))
  const cards = document.getElementById('cards')
  const credit = document.createElement('a')
  credit.href='https://www.openstreetmap.org/copyright'
  credit.textContent='© OpenStreetMap contributors'
  credit.style.fontSize='12px'
  root.append(credit)
  // Midnight in Europe/Prague falls in CET (+01:00) on 25 December 2026.
  const special = rows.find(row=>row.specialHours)?.specialHours
  let expiryTimer
  function updateHours(){
    if(!special) return
    const left = Date.parse(special.until) - Date.now()
    const notice = cards.querySelector('[data-special-hours]')
    if(notice) notice.hidden = !(left>0)
    clearTimeout(expiryTimer)
    if(left>0) expiryTimer=setTimeout(updateHours,Math.min(left,2147483647))
  }
  if(special){
    window.addEventListener('pageshow',updateHours)
    document.addEventListener('visibilitychange',updateHours)
  }
  function render(distances) {
    const ordered = rows.slice()
    if(distances) ordered.sort((a,b)=>(distances.get(a)??Infinity)-(distances.get(b)??Infinity))
    const open = cards.querySelector('details[open]')?.dataset.id
    cards.innerHTML = ordered.map((r,i)=>{
      const distance = distances?.get(r)
      const id = String(rows.indexOf(r))
      const address = r.address && (r.address.includes('Vrchlabí') || r.address.includes('Špindlerův Mlýn') ? r.address : r.address+', Špindlerův Mlýn')
      const exception = r.specialHours ? '<div data-special-hours hidden><strong>'+escape(t(r.specialHours.label))+'</strong><br>'+escape(r.specialHours.time)+'</div>' : ''
      const sub = [distance!=null?'≈ '+distance+' m':null,r.type?t(Directory.types[r.type]):null,r.building,r.address,r.verifiedInPerson?t(['✓ Osobně ověřeno','✓ Vor Ort bestätigt','✓ Potwierdzono na miejscu','✓ Verified in person']):r.pending?verify:null,r.hours&&r.type==='cash'?t(['Infocentrum','Infostelle','Informacja','Info desk'])+' '+t(r.hours):t(r.hours)].filter(Boolean).join(' · ')
      const query = r.web==='dol'&&!r.point?'Pekařství U Dolského potoka Špindlerův Mlýn':r.point || (r.web==='fuel'?'ORLEN ':'')+address
      return '<details name="guide" class="route-card" data-id="'+id+'"'+(id===open?' open':'')+'>'+
        '<summary class="route-trigger"><div class="route-head"><span class="route-number">'+(i+1)+'</span>'+
        '<div class="route-main"><div class="route-topline"><h2 class="route-title">'+escape(t(r.name))+
        '</h2><span class="chevron" aria-hidden="true">⌄</span></div><div class="route-type">'+exception+escape(sub)+'</div></div></div></summary>'+
        '<div class="item-body"><p class="route-desc">'+escape(t(r.description)+(r.contactless?' '+tap:''))+'</p>'+
        (r.phone?button('tel:+420'+r.phone.replaceAll(' ',''),'📞 +420 '+r.phone):'')+
        (r.other?button('tel:+420'+r.other.replaceAll(' ',''),'📞 +420 '+r.other):'')+
        (r.email?button('mailto:'+r.email,r.email):'')+
        (r.web==='resort'?external('resortNews',['Aktuální provoz','Aktueller Betrieb','Aktualne warunki','Operating updates']):'')+
        external(r.web,r.label || (r.web==='vzh'?['Provozní doba','Öffnungszeiten','Godziny otwarcia','Opening hours']:r.second?['Aquapark · ceník','Aquapark · Preise','Aquapark · ceny','Water park · prices']:
          ['Web a informace','Website und Infos','Strona i informacje','Website and details']))+
        external(r.second,r.second==='vz'?['Vodní ráj · ceník','Vodní ráj · Preise','Vodní ráj · ceny','Vodní ráj · prices']:['Wellness · ceník','Wellness · Preise','Wellness · ceny','Wellness · prices'])+
        (address?SpindlMaps.pair(query):'')+
        (r.trip?Travel.button(r.trip,lang):'')+'</div></details>'
    }).join('')
    updateHours()
  }
  render()
  if(rows.filter(r=>r.point).length<2) return
  const geo = document.getElementById('geo')
  const label = t(['Seřadit podle vzdálenosti','Nach Entfernung sortieren','Sortuj według odległości','Sort by distance'])
  geo.innerHTML = '<button type="button" class="button btn-main">📍 '+label+'</button><p class="route-desc" role="status"></p>'
  const control = geo.firstElementChild, status = geo.lastElementChild
  function reset(){
    render()
    control.disabled = false
    control.textContent = '📍 '+label
    status.textContent = ''
    control.onclick = locate
  }
  function failed(){
    reset()
    status.textContent = t(['Poloha není dostatečně přesná nebo dostupná. Pořadí zůstává stejné.','Standort ungenau oder nicht verfügbar. Reihenfolge unverändert.','Pozycja niedokładna lub niedostępna. Kolejność bez zmian.','Location inaccurate or unavailable. Order unchanged.'])
  }
  function locate(){
    if(!navigator.geolocation || !window.isSecureContext) return failed()
    control.disabled=true
    status.textContent='GPS…'
    navigator.geolocation.getCurrentPosition(async ({coords})=>{
      const {latitude,longitude,accuracy}=coords
      if(![latitude,longitude,accuracy].every(Number.isFinite)||accuracy>100) return failed()
      try {
        const {distance}=await import('./bus/engine.mjs')
        const distances=new Map()
        for(const row of rows) if(row.point)
          distances.set(row,distance([null,latitude,longitude],[null,...row.point.split(',').map(Number)]))
        render(distances)
        status.textContent=t(['Vzdušnou čarou. Místa bez souřadnic jsou na konci.','Luftlinie. Orte ohne Koordinaten stehen am Ende.','W linii prostej. Miejsca bez współrzędnych na końcu.','Straight-line distances. Places without coordinates appear last.'])
        control.disabled=false
        control.textContent=t(['Původní pořadí','Ursprüngliche Reihenfolge','Pierwotna kolejność','Original order'])
        control.onclick=reset
      }catch{failed()}
    },failed,{timeout:8000,maximumAge:30000,enableHighAccuracy:true})
  }
  control.onclick=locate
})()
