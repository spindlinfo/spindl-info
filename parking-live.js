/* Parking occupancy: official operator HTML, with timestamped GitHub data fallback. */
(function(){
"use strict";
const source="https://www.sluzbyspindleruvmlyn.cz/parkoviste/";
const local=["localhost","127.0.0.1"].includes(location.hostname);
const cache=local?"parking.json":"https://raw.githubusercontent.com/spindlinfo/spindl-info/spindl-parking-live/parking.json";
const caps={p1:110,p2:250,p3:280};
const ttl=35*60*1000;
const labels={
cs:{capacity:"Kapacita",places:"míst",free:"Volných míst",freeRate:"ZDARMA",retrieved:"Načteno",unavailable:"Živá data nejsou dostupná",loading:"Načítám obsazenost…",source:"🔄 Aktuální obsazenost a oficiální ceníky",winter:"Zimní ceník: 1. 12. 2026 – 31. 3. 2027. P1–P3 v provozu 7:00–22:00. V noci mimo provoz; poplatek 1 000 Kč.",expired:"Zimní ceník 2026/27 již neplatí. Ověřte aktuální ceny u provozovatele.",check:"Ověřit aktuální cenu"},
de:{capacity:"Kapazität",places:"Plätze",free:"Freie Plätze",freeRate:"KOSTENLOS",retrieved:"Abgerufen",unavailable:"Live-Daten nicht verfügbar",loading:"Belegung wird geladen…",source:"🔄 Aktuelle Belegung und offizielle Preise",winter:"Wintertarif: 1.12.2026–31.3.2027. P1–P3 geöffnet 7:00–22:00 Uhr. Nachts außer Betrieb; Gebühr 1.000 CZK.",expired:"Wintertarif 2026/27 nicht mehr gültig. Aktuelle Preise beim Betreiber prüfen.",check:"Aktuellen Preis prüfen"},
pl:{capacity:"Pojemność",places:"miejsc",free:"Wolne miejsca",freeRate:"BEZPŁATNIE",retrieved:"Pobrano",unavailable:"Brak danych na żywo",loading:"Pobieranie danych…",source:"🔄 Aktualna dostępność i oficjalny cennik",winter:"Cennik zimowy: 1.12.2026–31.03.2027. P1–P3 czynne 7:00–22:00. W nocy nieczynne; opłata 1000 CZK.",expired:"Cennik zimowy 2026/27 już nie obowiązuje. Sprawdź aktualne ceny u operatora.",check:"Sprawdź aktualną cenę"},
en:{capacity:"Capacity",places:"spaces",free:"Spaces available",freeRate:"FREE",retrieved:"Retrieved",unavailable:"Live data unavailable",loading:"Loading availability…",source:"🔄 Current availability and official prices",winter:"Winter rates: 1 Dec 2026 – 31 Mar 2027. P1–P3 operate 7:00–22:00. Closed overnight; CZK 1,000 charge.",expired:"2026/27 winter rates have expired. Check current prices with the operator.",check:"Check current price"}
};
let data=null, pending=false, lastAttempt=0;
const language=()=>labels[document.documentElement.lang]||labels.cs;
function parse(text){
 const normalized=text.replace(/\s+/g," ").trim();
 const out={};
 for(const id of Object.keys(caps)){
   const n=id.slice(1);
   const re=new RegExp("Parking Lot P"+n+"\\s*/\\s*Parkplatz P"+n+"\\s*/\\s*Parking P"+n+"\\s+(\\d{1,3})\\s+volných míst[\\s\\S]{0,200}?Kapacita:\\s*(\\d{1,3})\\s*míst","i");
   const match=normalized.match(re);
   if(!match)throw Error("Parking count missing: "+id);
   const free=Number(match[1]),capacity=Number(match[2]);
   if(capacity!==caps[id]||free<0||free>capacity)throw Error("Invalid parking count");
   out[id]={free,capacity};
 }
 return out;
}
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
  try {
   const candidate=JSON.parse(await request(local?cache:cache+"?t="+Math.floor(Date.now()/60000)));
   if(!valid(candidate))throw Error("Stale or invalid cache");
   data=candidate;
  }catch(error){
   if(local || valid(data))throw error;
   const html=await request(source);
   const doc=new DOMParser().parseFromString(html,"text/html");
   doc.querySelectorAll("script,style,noscript,template").forEach(n=>n.remove());
   const nodes=[], walker=doc.createTreeWalker(doc.body,4);
   while(walker.nextNode())nodes.push(walker.currentNode.nodeValue);
   const candidate={retrievedAt:new Date().toISOString(),lots:parse(nodes.join(" "))};
   if(!valid(candidate))throw Error("Invalid official data");
   data=candidate;
  }
 }catch(e){if(!valid(data))data=null;}
 finally{pending=false;render();}
}
window.SpindlParking={refresh,render,parse};
render();
function refreshVisible(){const el=document.getElementById("transport-menu");if(el&&el.style.display==="block"&&!document.hidden)refresh();}
document.addEventListener("visibilitychange",refreshVisible);
setInterval(refreshVisible,120000);
// Do not leave an expired count visible between refreshes.
setInterval(()=>{if(data&&!valid(data)){data=null;render();}},30000);
})();