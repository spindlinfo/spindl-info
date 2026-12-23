/* Parking occupancy: only timestamped data, operator link for manual checks. */
(function(){
"use strict";
const local=["localhost","127.0.0.1"].includes(location.hostname);
const cache=local?"parking.json":"https://raw.githubusercontent.com/spindlinfo/spindl-info/spindl-parking-live/parking.json";
const caps={p1:110,p2:250,p3:280};
const ttl=35*60*1000;
const labels={
cs:{capacity:"Kapacita",places:"míst",free:"Volných míst",freeRate:"ZDARMA",retrieved:"Načteno",unavailable:"Obsazenost neznámá. Kapacita není počet volných míst.",loading:"Načítám obsazenost…",source:"🔄 Aktuální obsazenost a oficiální ceníky",winter:"Zimní ceník: 1. 12. 2026 – 31. 3. 2027. P1–P3 v provozu 7:00–22:00. V noci mimo provoz; poplatek 1 000 Kč.",expired:"Zimní ceník 2026/27 již neplatí. Ověřte aktuální ceny u provozovatele.",check:"Ověřit aktuální cenu"},
de:{capacity:"Kapazität",places:"Plätze",free:"Freie Plätze",freeRate:"KOSTENLOS",retrieved:"Abgerufen",unavailable:"Belegung unbekannt. Die Kapazität zeigt nicht die freien Plätze.",loading:"Belegung wird geladen…",source:"🔄 Aktuelle Belegung und offizielle Preise",winter:"Wintertarif: 1.12.2026–31.3.2027. P1–P3 geöffnet 7:00–22:00 Uhr. Nachts außer Betrieb; Gebühr 1.000 CZK.",expired:"Wintertarif 2026/27 nicht mehr gültig. Aktuelle Preise beim Betreiber prüfen.",check:"Aktuellen Preis prüfen"},
pl:{capacity:"Pojemność",places:"miejsc",free:"Wolne miejsca",freeRate:"BEZPŁATNIE",retrieved:"Pobrano",unavailable:"Brak danych o zajętości. Pojemność nie oznacza liczby wolnych miejsc.",loading:"Pobieranie danych…",source:"🔄 Aktualna dostępność i oficjalny cennik",winter:"Cennik zimowy: 1.12.2026–31.03.2027. P1–P3 czynne 7:00–22:00. W nocy nieczynne; opłata 1000 CZK.",expired:"Cennik zimowy 2026/27 już nie obowiązuje. Sprawdź aktualne ceny u operatora.",check:"Sprawdź aktualną cenę"},
en:{capacity:"Capacity",places:"spaces",free:"Spaces available",freeRate:"FREE",retrieved:"Retrieved",unavailable:"Occupancy unknown. Capacity is the total, not the number of free spaces.",loading:"Loading availability…",source:"🔄 Current availability and official prices",winter:"Winter rates: 1 Dec 2026 – 31 Mar 2027. P1–P3 operate 7:00–22:00. Closed overnight; CZK 1,000 charge.",expired:"2026/27 winter rates have expired. Check current prices with the operator.",check:"Check current price"}
};
let data=null, pending=false, lastAttempt=0;
const language=()=>labels[document.documentElement.lang]||labels.cs;
function valid(value){
 if(!value||!value.retrievedAt||!value.lots)return false;
 const age=Date.now()-Date.parse(value.retrievedAt);
 if(!Number.isFinite(age)||age< -60000||age>ttl)return false;
 return Object.entries(caps).every(([id,cap])=>{const r=value.lots[id];return r&&r.capacity===cap&&Number.isInteger(r.free)&&r.free>=0&&r.free<=cap;});
}
function render(){
 const l=language(), lang=document.documentElement.lang||"cs";
 const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Prague",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const winter=today>="2026-12-01"&&today<="2027-03-31";
 const note=document.getElementById("parking-winter-note");if(note)note.textContent=winter?l.winter:l.expired;
 const src=document.getElementById("parking-live-source");if(src)src.textContent=l.source;
 document.querySelectorAll("[data-parking-rate]").forEach(el=>{
  const rate=Number(el.dataset.parkingRate);el.textContent=winter?(rate===0?l.freeRate:lang==="cs"?rate+" Kč":rate+" CZK")+" · 7:00–22:00":l.check;
 });
 const available=valid(data);
 document.querySelectorAll("[data-parking-id]").forEach(el=>{
  const id=el.dataset.parkingId, cap=caps[id], text=el.querySelector(".parking-capacity-text"), meter=el.querySelector(".parking-meter"), fill=el.querySelector(".parking-meter-fill"), freshness=el.querySelector(".parking-freshness");
  if(available){const r=data.lots[id];text.textContent=l.free+": "+r.free+" / "+cap;meter.hidden=false;fill.style.width=(100*r.free/cap)+"%";el.dataset.state=r.free===0?"full":r.free<=Math.max(10,cap*.1)?"low":"ok";freshness.textContent=l.retrieved+": "+new Intl.DateTimeFormat(lang,{timeZone:"Europe/Prague",hour:"2-digit",minute:"2-digit"}).format(new Date(data.retrievedAt));}
  else {text.textContent=l.capacity+": "+cap+" "+l.places;meter.hidden=true;delete el.dataset.state;freshness.textContent=pending?l.loading:l.unavailable;}
 });
}
async function request(url){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000);
 try{const response=await fetch(url,{cache:"no-store",signal:controller.signal});if(!response.ok)throw Error("HTTP "+response.status);return await response.text();}
 finally{clearTimeout(timer);}
}
async function refresh(){
 if(pending||Date.now()-lastAttempt<30000){render();return;}
 lastAttempt=Date.now();pending=true;render();
 try{
  const candidate=JSON.parse(await request(local?cache:cache+"?t="+Math.floor(Date.now()/60000)));
  if(!valid(candidate))throw Error("Stale or invalid cache");
  data=candidate;
 }catch(e){if(!valid(data))data=null;}
 finally{pending=false;render();}
}
window.SpindlParking={refresh,render};
render();
function refreshVisible(){const el=document.getElementById("transport-menu");if(el&&el.style.display==="block"&&!document.hidden)refresh();}
document.addEventListener("visibilitychange",refreshVisible);
setInterval(refreshVisible,120000);
// Do not leave an expired count visible between refreshes.
setInterval(()=>{if(data&&!valid(data)){data=null;render();}},30000);
})();