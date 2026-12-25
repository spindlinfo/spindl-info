import {
  price
} from './fares.mjs'
import {
  planner,
  now,
  walk,
  clock,
  epoch,
  minutes,
  distance
} from './engine.mjs?v=12'
import {
  langs,
  dictionary
} from './text.mjs?v=11p1'
const $ = id => document.getElementById(id)
const params = new URLSearchParams(location.search)
let lang = params.get('lang')
try {
  lang ||= localStorage.getItem('spindlLang')
} catch {}
if (!langs.includes(lang)) lang = 'cs'
const tr = k => dictionary[k][langs.indexOf(lang)]
const esc = v => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const dayName = d => new Intl.DateTimeFormat(lang, {
  dateStyle: 'medium',
  timeZone: 'Europe/Prague'
}).format(new Date(d + 'T12:00Z'))
const fold = s => s.toLowerCase().replaceAll('ł', 'l').normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]/g, '')
document.documentElement.lang = lang
document.title = 'SPINDL info • ' + tr('title')
$('title').textContent = tr('title')
$('home').href = 'index.html?lang=' + lang
document.querySelectorAll('[data-t]').forEach(x => x.textContent = tr(x.dataset.t))
for (const id of ['day', 'time', 'swap']) $(id).setAttribute('aria-label', tr(id))
$('langs').innerHTML = langs.map(l => `<a href="?lang=${l}${params.get("place")?"&amp;place="+encodeURIComponent(params.get("place")):""}${/^\d+$/.test(params.get('to'))?'&amp;to='+params.get('to'):''}" lang="${l}" ${l===lang?'aria-current="page"':''}>${l==='cs'?'CZ':l.toUpperCase()}</a>`).join('')
let data, api, gps, nearMode = false, locationRequest = 0,
  running = false,
  limit = 5,
  nearCount = 3,
  live = true
const chosen = {
  from: '',
  to: ''
}
const hut = '21337',
  center = '23377',
  terminal = '2151',
  labska = '2150'
const keys = [center, '23378', '34854', '2155', '23375', '34852', labska, terminal, '2153', '2155', '3603', hut, '3592']
const names = [tr('center'), tr('ski'), tr('valley'), 'Medvědín', 'Bedřichov', tr('horal'), 'Labská / Nico', tr('lift'), 'P2 • Hromovka', 'P3 • Medvědín', tr('station'), 'Špindlerova bouda', 'Vrchlabí']
const stop = id => data.stops[id][0].replaceAll(',', ', ')
const short = id => stop(id).replace('Špindlerův Mlýn, ', '').replace(/^aut.st.$/, 'Špindlerův Mlýn, aut.st.')
const label = id => short(id) + (id === terminal ? ' • P1' : id === labska ? ' • Nico' : '')
const link = (href, name) => `<a href="${esc(href)}" rel="noopener noreferrer" target="_blank">${esc(name)} ↗</a>`

function maps(id, nav = false, point = data.stops[id]) {
  const [, lat, lon] = point, xy = lon + ',' + lat
  const map = nav ? 'https://mapy.com/fnc/v1/route?end=' + xy + '&routeType=foot_fast' : 'https://mapy.com/fnc/v1/showmap?mapset=basic&center=' + xy + '&zoom=18&marker=true'
  const google = 'https://www.google.com/maps/' + (nav ? 'dir/?api=1&travelmode=walking&destination=' : 'search/?api=1&query=') + lat + ',' + lon
  return link(map, 'Mapy.com') + ' ' + link(google, 'Google Maps')
}
// The existing planner supplies legal legs for each practical access point.
const placeId=params.get('place')
const target=typeof Travel==='undefined'?null:Travel.get(placeId,lang)
const selected=()=>target&&String(target.stop)===chosen.to&&!nearMode?target:null
const local=values=>values[langs.indexOf(lang)]
const destination=local(['Cíl','Ziel','Cel','Destination'])
const finalWalk=local(['Pěšky od zastávky','Fußweg ab Haltestelle','Pieszo z przystanku','Walk from stop'])
const toStop=local(['Pěšky na zastávku','Fußweg zur Haltestelle','Pieszo na przystanek','Walk to stop'])
const estimates=local(['Odhad chůze bez aktuálních uzavírek. Ověřte průchodnost.','Gehzeit geschätzt, aktuelle Sperrungen nicht erfasst. Weg prüfen.','Szacowany czas marszu bez bieżących zamknięć. Sprawdź trasę.','Walking estimates exclude current closures. Check the route.'])
const onFoot=local(['Dojít pěšky','Zu Fuß gehen','Idź pieszo','Walk there'])
const faster=local(['Pěšky to nejspíš bude rychlejší.','Zu Fuß geht es voraussichtlich schneller.','Pieszo będzie prawdopodobnie szybciej.','Walking is likely faster.'])
const alternate=local(['Jiná výstupní zastávka s docházkou','Alternative Haltestelle mit Fußweg','Inny przystanek z dojściem pieszo','Alternative stop with a walk'])
const fallback=local(['Hrubý odhad podle vzdušné vzdálenosti','Grobe Schätzung nach Luftlinie','Przybliżenie na podstawie odległości w linii prostej','Rough estimate based on straight-line distance'])
const goal=target?['',...target.point.split(',').map(Number)]:null
let routeLength=()=>null
const foot=(a,b)=>{
 const direct=distance(a,b)
 if(direct<12)return direct
 const measured=routeLength(a,b)
 return measured===null?Math.ceil(direct*1.55):Math.max(direct,measured)
}
const estimate=m=>'≈ '+(m>25?Math.ceil(m/10)*10:m)+' m · '+walk(m)+' min'
function endMaps(start){
 const [,lat,lon]=goal,xy=lon+','+lat
 return link('https://mapy.com/fnc/v1/route?routeType=foot_fast&end='+xy+(start?'&start='+start[2]+','+start[1]:''),'Mapy.com')+' '+link('https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+lat+','+lon+(start?'&origin='+start[1]+','+start[2]:''),'Google Maps')
}
function showTarget(){
 const v=selected()
 $('tripGoal').hidden=!v
 const walkNote=document.querySelector('[data-t="walkNote"]')
 if(walkNote)walkNote.hidden=!!v
 $('tripGoal').innerHTML=v?'<b>'+destination+' · '+esc(v.name)+'</b>'+(v.hint?'<p>'+esc(v.hint)+'</p>':''):''
}
function endOfTrip(p){
 const last=p.legs.at(-1),at=last.t.points[last.j],id=last.t.calls[last.j][0]
 return '<div class="last-walk">'+(id!==chosen.to?'<small>'+alternate+'</small><br>':'')+
 '<strong>'+finalWalk+' · '+esc(label(id))+'</strong><br>'+estimate(p.lastMeters)+' → '+esc(target.name)+
 (routeLength(at,goal)==null?'<br><small>'+fallback+'</small>':'')+
 '<div class="foot">'+endMaps(at)+'</div></div>'
}
function localOptions(q){
 const ends=[q.to]
 // Only consider a different exit on a connected walking path in the same valley.
 for(const {id,m} of api.nearby(goal)){
   if(m>850||ends.length>=5)break
   if(id===q.to||id===q.from)continue
   const meters=routeLength(data.stops[id],goal)
   if(meters!=null&&meters<=Math.min(1000,foot(data.stops[q.to],goal)+680))ends.push(id)
 }
 const plans=[]
 for(const to of ends){
   const paths=api.search({...q,to,access:foot,buffer:q.buffer??2,withinDay:true})
   for(const p of paths){
     const last=p.legs.at(-1)
     const m=foot(last.t.points[last.j],goal)
     if(to!==q.to&&m>1050)continue
     const arrival=last.arr+walk(m)
     const origin=p.legs[0].m
     const wait=Math.max(0,p.legs[0].dep-q.min-walk(origin))
     // Arrival includes waiting and all legs. Prefer less walking and fewer changes for comparable trips.
     p.score=arrival+2*(p.legs.length-1)+.15*walk(origin+m)+.02*wait
     p.lastMeters=m
     p.arrival=arrival
     plans.push(p)
   }
 }
 plans.sort((a,b)=>a.score-b.score||a.arrival-b.arrival)
 return plans
}
function placeTrips(q){
 let plans=localOptions(q)
 const tomorrow=new Date(Date.parse(q.date)+86400000).toISOString().slice(0,10)
 if(!plans.length)plans=localOptions({...q,date:tomorrow,min:0,buffer:Math.max(0,q.min+2-1440)})
 const walkOnly=gps&&!q.from?foot(gps,goal):Infinity
 let html=''
 if(walkOnly<=1800){
   const best=Math.min(...plans.map(p=>p.arrival+(p.date===q.date?0:1440)))
   const quick=Number.isFinite(best)&&q.min+walk(walkOnly)<best&&routeLength(gps,goal)!=null
   html='<article class="walking-choice"><b>'+onFoot+' · '+estimate(walkOnly)+'</b>'+
     (quick?'<p>'+faster+'</p>':'')+(routeLength(gps,goal)==null?'<p>'+fallback+'</p>':'')+
     '<div class="foot">'+endMaps()+'</div></article>'
 }
 $('nearby').innerHTML=html+'<p class="minor">'+estimates+' · '+link('https://www.openstreetmap.org/copyright','© OpenStreetMap')+'</p>'
 return plans
}


const walking = m => `${tr('walk')} ${walk(m)} min · ${m} m`

function select(field, id) {
  if (field === 'from') locationRequest++
  chosen[field] = id
  showTarget()
  updateSubmit()
  $(field).value = id ? label(id) : field === 'from' && gps ? tr('auto') : ''
  $(field + 'List').replaceChildren()
  $('message').textContent = ''
}

function invalidate() {
  running = false;
  limit = 5
  $('results').replaceChildren();
  $('nearby').replaceChildren()
}

function suggestions(field, query = '') {
  const ids = Object.keys(data.stops).filter(id => {
    const extra = (['3592', '3603'].includes(id) ? ' autobusové stanoviště autobusové nádraží bus station Busbahnhof dworzec autobusowy ' : '') + keys.map((k, i) => k === id ? names[i] : '').join(' ')
    const tokens = fold(stop(id) + ' ' + extra + ' ' + label(id) + (id === hut ? ' Spindlerbaude' : '') + (id === '3592' ? ' Hohenelbe' : '') + (id === '3603' ? ' Spindlermühle' : ''))
    return query.split(/\s+/).every(word => tokens.includes(fold(word)))
  }).sort((a, b) => short(a).localeCompare(short(b), 'cs'))
  const list = $(field + 'List')
  list.innerHTML = ids.map(id => `<button type="button" data-choose="${id}">${esc(label(id))}</button>`).join('')
  list.scrollTop = 0
}

function departuresOnly() {
  return nearMode && !chosen.to
}

function updateSubmit() {
  $('submit').textContent = tr(departuresOnly() ? 'depart' : 'search')
}

function setMode(b) {
  locationRequest++
  if (b && !nearMode) select('to', '')
  nearMode = b
  showTarget()
  invalidate()
  $('near').setAttribute('aria-pressed', String(b));
  $('where').setAttribute('aria-pressed', String(!b))
  $('swap').hidden = $('quickToggle').hidden = b
  const actions = $('quickToggle').parentElement
  if (b) $('dest').before(actions)
  else $('dest').parentElement.after(actions)
  $('dest').querySelector('label').textContent = tr('to') + (b ? ' (' + tr('optional') + ')' : '')
  $('to').required = !b;
  $('from').required = !gps
  updateSubmit()
  $('chips').hidden = true
  $('nearby').replaceChildren()
}

function setTime(d = now()) {
  $('day').value = d.date;
  $('time').value = d.time
  $('day').min = now().date
}

function input() {
  const n = now()
  if (live || $('day').value < n.date) {
    live = true;
    setTime(n)
  }
  const date = $('day').value || n.date
  return {
    date,
    min: Math.max(minutes($('time').value || '00:00'), date === n.date ? n.min : 0),
    gps,
    from: chosen.from,
    to: chosen.to,
    board: departuresOnly()
  }
}

// Only explicit searches, never background refreshes, pagination or GPS fixes.
let firstTrip
function measureSearch(){
  const place=selected(), boarding=chosen.from||firstTrip?.legs[0]?.a[0]
  const end=firstTrip?.legs.at(-1)
  const name=id=>data.stops[id]?.[0]
  const detail={
    search_method:gps&&!chosen.from?'gps':'manual',
    search_kind:departuresOnly()?'departures':'route',
    search_result:departuresOnly()&&!chosen.from?'nearby':firstTrip?'found':chosen.from&&chosen.from===chosen.to?'same_stop':'empty',
    ...(boarding?{from_stop:name(boarding)}:{}),
    ...(chosen.to?{to_stop:name(chosen.to)}:{}),
    ...(end&&!departuresOnly()?{arrival_stop:name(end.t.calls[end.j][0])}:{}),
    ...(place?{destination_id:placeId,destination_name:place.name.slice(0,100)}:{})
  }
  document.dispatchEvent(new CustomEvent('guide:search',{detail}))
}
function start() {
  invalidate()
  if ((!chosen.from && !gps) || (!chosen.to && (!nearMode || $('to').value.trim())) || $('day').value < now().date) {
    $('message').textContent = tr('manual');
    return
  }
  $('message').textContent = ''
  running = true;
  firstTrip=undefined
  refresh()
  measureSearch()
}

function locate() {
  const request = ++locationRequest
  invalidate();
  $('message').textContent = tr('locating')
  const failed = (message = 'geoFail') => {
    if (request !== locationRequest) return
    gps = null;
    $('message').textContent = tr(message);
    $('from').required = true;
    if (!chosen.from) selectManual()
  }

  function selectManual() {
    $('from').value = '';
    $('nearby').replaceChildren()
  }
  if (!navigator.geolocation || !window.isSecureContext) return failed()
  navigator.geolocation.getCurrentPosition(({
    coords
  }) => {
    if (request !== locationRequest) return
    // Do not turn uncertain or distant fixes into precise walking advice.
    const {latitude, longitude, accuracy} = coords
    if (![latitude, longitude, accuracy].every(Number.isFinite) || accuracy < 0 || accuracy > 100)
      return failed('geoAccuracy')
    const point = ['', latitude, longitude]
    if (api.nearby(point)[0].m > 1500) return failed('geoRange')
    gps = point
    select('from', '');
    $('from').required = false;
    nearCount = 3
    if (nearMode || chosen.to) {
      start();
      $('submit').scrollIntoView()
    } else $('to').focus()
  }, () => failed(), {
    timeout: 10000,
    maximumAge: selected()?0:30000,
    enableHighAccuracy: true
  })
}

function type(line) {
  return line.kind.startsWith('ski') ? tr('skiBus') + ' L' + line.kind.at(-1) : tr(line.kind)
}

function remaining(d, m) {
  const diff = Math.max(0, Math.ceil((epoch(d, m) - Date.now()) / 60000))
  return diff === 0 ? tr('now') : tr('in') + ' ' + diff + ' min'
}

function timeline(l, d) {
  return l.t.calls.map(([id, a, b], i) => {
    const active = i === l.i ? 'on' : i === l.j ? 'off' : epoch(d, b) < Date.now() ? 'past' : ''
    return `<div class="point ${active}"><time>${clock(a)}${b===a?'':' / '+clock(b)}</time>${i===l.i?'▲ ':i===l.j?'◆ ':''}${esc(label(id))}<br>${maps(id,false,l.t.points[i])}</div>`
  }).join('')
}

function leg(l, d) {
  const {
    t,
    i,
    j,
    dep,
    arr,
    m
  } = l, a = t.calls[i][0], b = t.calls[j][0]
  const free = t.line.kind.startsWith('ski')
  const fare = price(t.line.kind, a, b, tr)
  const platform = t.points[i] === data.stops[a] ? '' : t.points[i][0]
  const via = t.calls.slice(i + 1, j).find(x => x[0] !== a && x[0] !== b)
  return `<div class="row"><b class="${t.line.kind}">${type(t.line)} · ${t.line.number}</b><span class="price ${free?'free':''}">${fare}</span></div>
 <div class="times">${clock(dep)} <span>${remaining(d,dep)}</span> → ${clock(arr)}</div>
 <div class="place">▲ ${esc(label(a))}${platform?' · '+tr('platform')+' '+esc(platform):''}</div>
 <p>${tr('dir')} ${esc(t.end.replaceAll(',',', '))}${via&&free?' · '+tr('via')+' '+esc(short(via[0])):''}</p>
 <div class="place">◆ ${esc(label(b))}</div>
 ${t.line.kind==='city'?'<p>'+tr('conflict')+'</p>':''}
 ${selected()&&(m||gps)?`<p>${toStop} · ${estimate(m)}</p>`:m?`<p>${walking(m)}${l.late?' · <strong class="late">'+tr('late')+'</strong>':''}</p>`:''}
 <div class="foot">${maps(a,true,t.points[i])}</div>
 <details data-trip="${esc(t.id)}-${d}-${i}-${j}"><summary>${tr('detail')}</summary>${timeline(l,d)}</details>`
}

function card(p) {
  return `<article><div class="minor">${p.legs.length===1?tr('direct'):tr('transfer')} · ${p.legs.at(-1).arr-p.legs[0].dep} min</div>${p.legs.map((l,i)=>i?`<div class="change">${tr('transfer')} · ${l.dep-p.legs[i-1].arr} min </div>`+leg(l,p.date):leg(l,p.date)).join('')}${p.lastMeters!=null?endOfTrip(p):''}</article>`
}

function around(q) {
  if (!gps || chosen.from || !q.board) return ''
  const inRange = api.nearby(gps).filter(s=>s.m<=1500)
  const nearby = inRange.slice(0,nearCount)
  const cards = nearby.map(({id,m})=>{
    const list = api.search({...q,from:id,board:true,to:''}).slice(0,3)
    const departures = list.map(({date,legs:[l]})=>{
      const point = l.t.points[l.i]
      const meters = distance(gps,point)
      const late = date===q.date && l.dep < q.min+walk(meters)
      const fare = price(l.t.line.kind,id,l.t.calls[l.j][0],tr)
      return `<p>${date!==q.date?dayName(date):''} <b>${clock(l.dep)}</b>
       · ${type(l.t.line)} ${l.t.line.number} · ${fare}
       → ${esc(l.t.end.replaceAll(',',', '))} · ${remaining(date,l.dep)}
       <br>${walking(meters)} ${late?'<strong class="late">'+tr('late')+'</strong>':''}
       <br>${maps(id,true,point)}</p>`
    }).join('')
    return `<article><b>${esc(label(id))}</b><p>${walking(m)}</p>
      ${departures||tr('empty')+' '+maps(id,true)}
      <button data-origin="${id}">${tr('select')}</button></article>`
  }).join('')
  return cards+(nearCount<inRange.length?'<button id="farther">'+tr('more')+'</button>':'')
}

function render() {
  if (!running) return
  showTarget()
  const q = input(),
    open = new Set([...$('results').querySelectorAll('details[open]')].map(e => e.dataset.trip))
  const {board} = q
  $('nearby').innerHTML = around(q)
  if (board && !q.from) {
    $('results').innerHTML = '';
    return
  }
  if (!board && q.from === q.to && q.from) {
    $('results').textContent = tr('same');
    if(selected())$('results').insertAdjacentHTML('beforeend','<article>'+finalWalk+' · '+estimate(foot(data.stops[q.to],goal))+'<div class="foot">'+endMaps(data.stops[q.to])+'</div></article>')
    return
  }
  const managed=!!selected()
  const list = managed?placeTrips(q):api.search(q)
  const explicitStops = !board && !managed && q.from && q.to
  const alternatives = []
  // The centre is a walking destination as well as a specific stop.
  if (!managed && !board && (q.from === center || q.to === center)) {
    const leave = q.from === center
    for (const id of ['3603', '2153', '2154']) {
      const m = distance(data.stops[id], data.stops[center])
      const opts = leave ? {
        from: id,
        min: q.min + walk(m)
      } : {
        to: id
      }
      const paths = api.search({ ...q, ...opts })
      for (const p of explicitStops ? paths : paths.slice(0, 5)) {
        if (p.legs.length !== 1 || p.legs[0].a[0] === p.legs[0].t.calls[p.legs[0].j][0]) continue
        if (leave) p.legs[0].m = m
        else p.endWalk = m
        alternatives.push(p)
      }
    }
  }
  const arrival = p => p.legs.at(-1).arr + walk(p.endWalk || 0)
  // Retain earlier, useful rides on the same circular trip; skip a walk to/from another stop if the exact ride reaches the destination just as soon.
  const usefulAlternatives = explicitStops ? alternatives.filter(p => !list.some(e =>
    e.date === p.date && e.legs.length === 1 && e.legs[0].t.id === p.legs[0].t.id && arrival(e) <= arrival(p))) : alternatives
  // In stop-to-stop mode, the displayed boarding times are chronological.
  const sorted = (board || managed) ? list : [...list, ...usefulAlternatives].sort((a, b) => a.date.localeCompare(b.date) || (explicitStops ? a.legs[0].dep - b.legs[0].dep : 0) || arrival(a) - arrival(b) || a.legs.length - b.legs.length || a.legs[0].m - b.legs[0].m)
  const seen = new Set(),
    shown = sorted.filter(p => {
      // A circular trip can visit different boarding/alighting calls: those are not duplicate journeys.
      const k = p.legs.map(l => l.t.id + (explicitStops ? ':' + l.i + ':' + l.j : board ? l.i : '')).join('/')
      if (p.date !== sorted[0].date || seen.has(k)) return false
      seen.add(k);
      return true
    })
  firstTrip=shown[0]
  const day = shown[0]?.date
  $('results').innerHTML = day ? `<h2>${day===q.date?'':tr('next')+' · '}${dayName(day)}</h2>` +
    shown.slice(0, limit).map(p => card(p) + (p.endWalk ? `<div class="change">${walking(p.endWalk)} → ${label(center)} · ≈ ${clock(p.legs.at(-1).arr+walk(p.endWalk))}</div>` : '')).join('') +
    (shown.length > limit ? `<button id="more">${tr('more')}</button>` : '') : `<p role="status">${tr('empty')} <a href="https://idos.cz/">IDOS ↗</a></p>`
  if (q.date==='2026-12-31'||shown.slice(0,limit).some(p=>p.date==='2026-12-31')) {
    const specific=shown.slice(0,limit).some(p=>p.legs.some(l=>l.t.id==='CIST-690405-1-4006'&&p.date==='2026-12-31'))
    const info=specific?['Silvestr · Platí výjimky. Spoj 4006 z Vrchlabí v 09:35 uvádí krajský jízdní řád (cg). Před cestou spoj ověřte.','Silvester · Sonderfahrplan. Fahrt 4006 ab Vrchlabí um 09:35 laut Regionalfahrplan (cg). Vor der Fahrt prüfen.','Sylwester · Zmiany w rozkładzie. Kurs 4006 z Vrchlabí o 09:35 według rozkładu regionalnego (cg). Sprawdź przed podróżą.','New Year’s Eve · Special timetable. The regional timetable lists service 4006 from Vrchlabí at 09:35 (cg). Check before travel.'][langs.indexOf(lang)]:['Na Silvestra se jízdní řády mohou lišit. Před cestou ověřte provoz.','An Silvester gilt ein Sonderfahrplan. Bitte vor der Fahrt prüfen.','W sylwestra rozkład może się zmienić. Sprawdź kurs przed podróżą.','New Year’s Eve services may vary. Check before travel.'][langs.indexOf(lang)]
    $('results').insertAdjacentHTML('afterbegin','<p class="change" id="holiday">'+info+' '+(specific?link('https://www.dopravakhk.cz/filedownloads-5887-183e202ab4b9#page=4','405 · PDF')+' · ':'')+link('https://idos.cz/','IDOS')+'</p>')
  }
  $('results').querySelectorAll('details').forEach(el => el.open = open.has(el.dataset.trip))
}

function hutOrigin(q) {
  if (!gps || chosen.from) return ''
  const day = api.dayTrips(q.date).filter(t => t.line.number === '696001' && t.calls.at(-1)[0] === hut)
  const stops = day.flatMap(t => t.calls.slice(0, -1).map((a, i) => ({
      a,
      pt: t.points[i],
      m: distance(gps, t.points[i]),
      arr: t.calls.at(-1)[1]
    })))
    .filter(x => x.a[2] >= q.min + walk(x.m) && x.m <= 1500 && !(x.a[3] & 1)).sort((a, b) => a.m - b.m || a.a[2] - b.a[2])
  const best = stops[0]
  if (!best) return ''
  return `<article>696001 · ${esc(label(best.a[0]))}<p>${walking(best.m)} · ${remaining(q.date,best.a[2])}</p><b>${clock(best.a[2])} → ${clock(best.arr)}</b><div class="foot">${maps(best.a[0],true,best.pt)}</div></article>`
}

function lodge() {
  const q = input()
  const routes = api.dayTrips(q.date).filter(t => t.calls[0][0] === hut && t.calls.some(a => a[0] === '2153' || a[0] === '3603')).sort((a, b) => b.calls[0][2] - a.calls[0][2])
  const last = routes[0]

  $('special').innerHTML = `<h2>Špindlerova bouda</h2>${hutOrigin(q)}
 ${last?`<p>${tr('last')} · ${dayName(q.date)}<br><b>${clock(last.calls[0][2])} · ${last.line.number} → ${esc(last.end.replaceAll(',',', '))}</b></p>`:''}
 <button id="up">${tr('out')}</button><button id="down">${tr('return')}</button>
 <details class="block"><summary>696001 · ${tr('prices')}</summary><p>${tr('tariff')}</p><p>${tr('tariffDate')}</p><p>${tr('conflict')}</p><p>${tr('weather')}</p>
 ${link(data.sources.hut,'696001')} · ${link(data.sources.fares,tr('prices'))}<br>
 <a href="tel:+420731658167">+420 731 658 167</a> · <a href="mailto:doprava@smsm.cz">doprava@smsm.cz</a></details>`
}

function refresh() {
  const wasOpen = $('special').querySelector('details')?.open
  lodge();
  $('special').querySelector('details').open = !!wasOpen
  render()
}

function setup() {
  api = planner(data)
  setMode(false);
  setTime()
  $('chips').innerHTML = keys.map((id, i) => `<button type="button" data-target="${id}">${names[i]}</button>`).join('')
  for (const field of ['from', 'to']) {
    const box = $(field)
    box.placeholder = tr('choose')
    box.onfocus = () => {
      box.select();
      suggestions(field)
    }
    box.onclick = () => {
      if (!box.value && !$(field + 'List').childElementCount) suggestions(field)
    }
    box.oninput = () => {
      invalidate();
      chosen[field] = ''
      showTarget()
      updateSubmit()
      if (field === 'from') {
        locationRequest++
        gps = null;
        box.required = true;
        $('nearby').replaceChildren()
      }
      suggestions(field, box.value)
    }
    box.onkeydown = e => {
      if (e.key === 'Escape') $(field + 'List').replaceChildren()
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        $(field + 'List').firstElementChild?.focus()
      }
      if (e.key === 'Enter' && nearMode && field === 'to' && !box.value) {
        $('toList').replaceChildren()
        return
      }
      if (e.key === 'Enter' && $(field + 'List').firstElementChild) {
        e.preventDefault();
        $(field + 'List').firstElementChild.click()
      }
    }
    $(field + 'List').onclick = e => {
      const id = e.target.dataset.choose
      if (!id) return
      if (field === 'from') {
        gps = null;
        $('nearby').replaceChildren()
      }
      select(field, id);
      invalidate()
      if ((nearMode || chosen.to) && (chosen.from || gps)) {
        start();
        $('submit').scrollIntoView()
      } else $(field === 'from' ? 'to' : 'from').focus()
    }
  }
  // Close the previous list before a selection can focus the next field.
  document.addEventListener('click', e => {
    for (const id of ['from', 'to'])
      if (e.target !== $(id) && !$(id + 'List').contains(e.target)) $(id + 'List').replaceChildren()
  }, true)
  document.addEventListener('click', e => {
    const b = e.target.closest('button')
    if (!b) return
    if (b.dataset.origin) {
      select('from', b.dataset.origin);
      gps = null;
      start()
    }
    if (b.id === 'farther') {
      nearCount += 4;
      render()
    }
    if (b.id === 'more') {
      limit += 5;
      render()
    }
    if (b.id === 'down') {
      setMode(true);
      gps = null;
      select('to', '')
      select('from', hut);
      start();
      $('submit').scrollIntoView()
    }
    if (b.id === 'up' || b.dataset.target) {
      setMode(false)
      const id = b.dataset.target || hut
      if (chosen.from === id) select('from', '')
      select('to', id)
      if (chosen.from || gps) {
        start();
        $('submit').scrollIntoView()
      } else $('from').focus()
    }
  })
  $('swap').onclick = () => {
    const {
      from,
      to
    } = chosen;
    gps = null
    select('from', to);
    select('to', from);
    invalidate()
    if (from && to) start()
  }
  $('quickToggle').onclick = () => $('chips').hidden = !$('chips').hidden
  $('where').onclick = () => {
    setMode(false);
    $('chips').hidden = false
  }
  $('near').onclick = () => {
    setMode(true);
    if (gps) {
      select('from', '');
      start()
    } else locate()
  }
  $('loc').onclick = locate
  $('now').onclick = () => {
    live = true;
    setTime();
    refresh()
  }
  $('tomorrow').onclick = () => {
    live = false
    setTime({
      date: new Date(Date.parse(now().date) + 86400000).toISOString().slice(0, 10),
      time: '00:00'
    })
    refresh()
  }
  for (const id of ['day', 'time']) $(id).onchange = () => {
    live = false;
    refresh()
  }
  document.querySelector('form').onsubmit = e => {
    e.preventDefault();
    start()
  }
  const preset = params.get('to')
  if (/^\d+$/.test(preset) && Object.hasOwn(data.stops, preset)) select('to', preset)
  if(selected())locate()
  $('sources').innerHTML = `<details class="block"><summary>${tr('source')}</summary>
 <p>${tr('verified')} · ${dayName(data.verified)}</p>
 ${Object.values(data.lines).map(l=>`<div>${link(l.source===data.sources.jdf?'https://portal.radekpapez.cz/linka/'+l.number:l.source,type(l)+' '+l.number)}<br><small>${dayName(l.start)} – ${dayName(l.end)}</small></div>`).join('')}
 <p>${link("https://pid.cz/o-systemu/opendata/","PID")} · ${link('https://data.jr.ggu.cz/','JDF → GTFS')} · ${link('https://portal.cisjr.cz/pub/JDF/','CIS JŘ')} · © ${link('https://www.openstreetmap.org/copyright','OpenStreetMap')}</p></details>
 <p>${tr('limits')}</p>`
  lodge()
  setInterval(() => {
    if (!document.hidden && !document.activeElement?.matches('input[type=date],input[type=time]')) refresh()
  }, 30000)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh()
  })
}
try {
  const response = await fetch('./bus/data.json?v=11p1', {
    cache: 'no-cache'
  })
  if (!response.ok) throw Error(response.status)
  data = await response.json()
  if(target){
    const paths=Promise.all([import('./walk.mjs?v=12'),fetch('./bus/paths.json?v=12').then(r=>r.json())]).then(([{footpaths},net])=>{
      routeLength=footpaths(net)
      if(running&&selected())refresh()
    }).catch(()=>{})
    await Promise.race([paths,new Promise(resolve=>setTimeout(resolve,1300))])
  }
  setup()
} catch (err) {
  $('message').innerHTML = esc(tr('offline'))+' '+link('https://idos.cz/','IDOS');
  console.error(err)
}
