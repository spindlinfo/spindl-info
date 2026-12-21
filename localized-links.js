/* Shared outbound link localization. Prefer selected language, then English, then Czech. Explicit URLs only. */
(function(){
"use strict";
const variants={
  "https://www.sankarska-draha.cz/cenik/": {
    "cs": "https://www.sankarska-draha.cz/cenik/",
    "de": "https://www.sankarska-draha.cz/cenik/?lang=de",
    "pl": "https://www.sankarska-draha.cz/cenik/?lang=pl",
    "en": "https://www.sankarska-draha.cz/cenik/?lang=en"
  },
  "https://www.bobovka.cz/cenikbobovadrahaspindleruvmlyn": {
    "cs": "https://www.bobovka.cz/cenikbobovadrahaspindleruvmlyn",
    "en": "https://www.bobovka.cz/en/cenikbobovadrahaspindleruvmlyn"
  },
  "https://www.bobovka.cz/cenikmonkeyparkspindl": {
    "cs": "https://www.bobovka.cz/cenikmonkeyparkspindl",
    "en": "https://www.bobovka.cz/en/cenikmonkeyparkspindl"
  },
  "https://www.yellow-point.cz/": {
    "cs": "https://www.yellow-point.cz/",
    "de": "https://www.yellow-point.cz/de/",
    "en": "https://www.yellow-point.cz/en/",
    "pl": "https://www.yellow-point.cz/pl/"
},
  "https://www.skischoolvip.cz/": {
    "cs": "https://www.skischoolvip.cz/",
    "de": "https://www.skischoolvip.cz/de/",
    "en": "https://www.skischoolvip.cz/en/",
    "pl": "https://www.skischoolvip.cz/pl/"
},
  "https://www.skiareal.cz/resort/zima/strediska": {
    "cs": "https://www.skiareal.cz/resort/zima/strediska",
    "en": "https://www.skiareal.cz/en/ski-resort/winter/skiresort",
    "de": "https://www.skiareal.cz/de/ressort/winter/skigebiet",
    "pl": "https://www.skiareal.cz/pl/osrodek-narciarski/zima/osrodek-narciarski"
  },
  "https://www.skiareal.cz/resort/zima/aktuality": {
    "cs": "https://www.skiareal.cz/resort/zima/aktuality",
    "en": "https://www.skiareal.cz/en/ski-resort/winter/news",
    "de": "https://www.skiareal.cz/de/ressort/winter/aktuell",
    "pl": "https://www.skiareal.cz/pl/osrodek-narciarski/zima/aktualnosci"
  },
  "https://www.skiareal.cz/resort/zive-ze-spindlu/mapa-arealu": {
    "cs": "https://www.skiareal.cz/resort/zive-ze-spindlu/mapa-arealu",
    "en": "https://www.skiareal.cz/en/ski-resort/live-from-spindl/resort-map",
    "de": "https://www.skiareal.cz/de/ressort/live-aus-spindl/skigebiet-karte",
    "pl": "https://www.skiareal.cz/pl/osrodek-narciarski/zyc-z-spindl/mapa-osrodka"
  },
  "https://www.skiareal.cz/resort/zima/skibusy": {
    "cs": "https://www.skiareal.cz/resort/zima/skibusy",
    "en": "https://www.skiareal.cz/en/ski-resort/winter/ski-buses",
    "de": "https://www.skiareal.cz/de/ski-resort/winter/ski-buses",
    "pl": "https://www.skiareal.cz/pl/ski-resort/winter/ski-buses"
  },
  "https://www.skiareal.cz/resort/zima/pravidla-a-bezpecnost": {
    "cs": "https://www.skiareal.cz/resort/zima/pravidla-a-bezpecnost",
    "en": "https://www.skiareal.cz/en/ski-resort/winter/rules-and-safety",
    "de": "https://www.skiareal.cz/de/ressort/winter/regeln-und-sicherheit",
    "pl": "https://www.skiareal.cz/pl/osrodek-narciarski/zima/regulamin-i-bezpieczenstwo"
  },
  "https://www.skiareal.cz/resort/zima/co-delat-pred-navstevou-strediska": {
    "cs": "https://www.skiareal.cz/resort/zima/co-delat-pred-navstevou-strediska",
    "en": "https://www.skiareal.cz/en/ski-resort/winter/what-should-you-do-before-you-visit-the-resort",
    "de": "https://www.skiareal.cz/de/ressort/winter/was-ist-vor-dem-besuch-des-skigebiets-zu-tun",
    "pl": "https://www.skiareal.cz/pl/osrodek-narciarski/zima/co-nalezy-zrobic-przed-wizyta-w-osrodku"
  },
  "https://www.skiareal.cz/ceniky/jizdenky/denni-skipasy": {
    "cs": "https://www.skiareal.cz/ceniky/jizdenky/denni-skipasy",
    "en": "https://www.skiareal.cz/en/price-list/ticket-pricelists/skipass-pricelist",
    "de": "https://www.skiareal.cz/de/preisliste/ticketpreise/taegliche-skipaesse",
    "pl": "https://www.skiareal.cz/pl/cennik/ceny-biletow/dzienny-karnety"
  },
  "https://www.skiareal.cz/zazitky/sportovni-vyziti/vecerni-lyzovani": {
    "cs": "https://www.skiareal.cz/zazitky/sportovni-vyziti/vecerni-lyzovani",
    "en": "https://www.skiareal.cz/en/experiences/sports-activities/night-skiing",
    "de": "https://www.skiareal.cz/de/vergnuegen/sportliche-aktivitaeten/abendskifahren",
    "pl": "https://www.skiareal.cz/pl/przyjemnosc/aktywnosci-sportowe/jazdy-wieczorne"
  },
  "https://www.skiareal.cz/zazitky/sportovni-vyziti/bezecke-trate": {
    "cs": "https://www.skiareal.cz/zazitky/sportovni-vyziti/bezecke-trate",
    "en": "https://www.skiareal.cz/en/experiences/sports-activities/cross-country-skiing",
    "de": "https://www.skiareal.cz/de/vergnuegen/sportliche-aktivitaeten/laufende-spuren",
    "pl": "https://www.skiareal.cz/pl/przyjemnosc/aktywnosci-sportowe/trasy-biegowe"
  },
  "https://www.skiareal.cz/lyzarska-skola": {
    "cs": "https://www.skiareal.cz/lyzarska-skola",
    "en": "https://www.skiareal.cz/en/school-rentals/ski-school-1",
    "de": "https://www.skiareal.cz/de/skischule-verleih/skischule-1",
    "pl": "https://www.skiareal.cz/pl/szkola-wypozyczalnia/szkola-narciarska-1"
  },
  "https://www.skiareal.cz/skola-pujcovna/pujcovny": {
    "cs": "https://www.skiareal.cz/skola-pujcovna/pujcovny",
    "en": "https://www.skiareal.cz/en/school-rentals/rentals",
    "de": "https://www.skiareal.cz/de/skischule-verleih/vermietung",
    "pl": "https://www.skiareal.cz/pl/szkola-wypozyczalnia/wypozyczalnie-nart"
  },
  "https://www.skiareal.cz/ceniky/cenik-pujcovny-zima?no_cache=1": {
    "cs": "https://www.skiareal.cz/ceniky/cenik-pujcovny-zima?no_cache=1",
    "en": "https://www.skiareal.cz/en/price-list/rental-price-list-winter",
    "de": "https://www.skiareal.cz/de/preisliste/mietpreisliste-winter",
    "pl": "https://www.skiareal.cz/pl/cennik/cenna-wynajmu-zima"
  },
  "https://www.skiareal.cz/skola-pujcovna/servis-lyzi-a-snb/rezervace-1": {
    "cs": "https://www.skiareal.cz/skola-pujcovna/servis-lyzi-a-snb/rezervace-1",
    "en": "https://www.skiareal.cz/en/school-rentals/ski-service-point/reservation",
    "de": "https://www.skiareal.cz/de/skischule-verleih/ski-service-point/reservierung",
    "pl": "https://www.skiareal.cz/pl/szkola-wypozyczalnia/ski-service-point/rezerwacja"
  },
  "https://www.skiareal.cz/zazitky/akce-udalosti": {
    "cs": "https://www.skiareal.cz/zazitky/akce-udalosti",
    "en": "https://www.skiareal.cz/en/experiences/events",
    "de": "https://www.skiareal.cz/de/vergnuegen/events",
    "pl": "https://www.skiareal.cz/pl/przyjemnosc/akce-udalosti"
  },
  "https://www.skiareal.cz/resort/lanove-drahy": {
    "cs": "https://www.skiareal.cz/resort/lanove-drahy",
    "en": "https://www.skiareal.cz/en/ski-resort/chairlifts",
    "de": "https://www.skiareal.cz/de/ressort/seilbahnen",
    "pl": "https://www.skiareal.cz/pl/osrodek-narciarski/kolejki-linowe"
  },
  "https://gopass.travel/CZ/resort/spindleruv-mlyn?tab=products": {
    "cs": "https://gopass.travel/CZ/resort/spindleruv-mlyn?tab=products",
    "en": "https://gopass.travel/EN/resort/spindleruv-mlyn?tab=products",
    "de": "https://gopass.travel/DE/resort/spindleruv-mlyn?tab=products",
    "pl": "https://gopass.travel/PL/resort/spindleruv-mlyn?tab=products"
  },
  "https://www.mestospindleruvmlyn.cz/lyzarske-skoly": {
    "cs": "https://www.mestospindleruvmlyn.cz/lyzarske-skoly",
    "en": "https://www.mestospindleruvmlyn.cz/en/lyzarske-skoly",
    "de": "https://www.mestospindleruvmlyn.cz/de/lyzarske-skoly",
    "pl": "https://www.mestospindleruvmlyn.cz/pl/lyzarske-skoly"
  },
  "https://www.mestospindleruvmlyn.cz/pujcovny-zimniho-vybaveni": {
    "cs": "https://www.mestospindleruvmlyn.cz/pujcovny-zimniho-vybaveni",
    "en": "https://www.mestospindleruvmlyn.cz/en/winter-equipment-rentals",
    "de": "https://www.mestospindleruvmlyn.cz/de/Winter-ausrustung-sverleih",
    "pl": "https://www.mestospindleruvmlyn.cz/pl/wynajem-sprzetu-zimowego"
  },
  "https://www.yellow-point.cz/lyzarske-skoly-a-pujcovny/spindleruv-mlyn-2/pujcovna-a-test-centrum/": {
    "cs": "https://www.yellow-point.cz/lyzarske-skoly-a-pujcovny/spindleruv-mlyn-2/pujcovna-a-test-centrum/",
    "en": "https://www.yellow-point.cz/en/lyzarske-skoly-a-pujcovny/spindleruv-mlyn-2/pujcovna-a-test-centrum/",
    "de": "https://www.yellow-point.cz/de/lyzarske-skoly-a-pujcovny/spindleruv-mlyn-2/pujcovna-a-test-centrum/",
    "pl": "https://www.yellow-point.cz/pl/lyzarske-skoly-a-pujcovny/spindleruv-mlyn-2/pujcovna-a-test-centrum/"
  },
  "https://www.majasport.cz/cz/pujcovna-a-servis-lyzarskeho-a-snowboardoveho-vybaveni/": {
    "cs": "https://www.majasport.cz/cz/pujcovna-a-servis-lyzarskeho-a-snowboardoveho-vybaveni/",
    "en": "https://www.majasport.cz/en/ski-rental-repairs/",
    "de": "https://www.majasport.cz/de/skiverleih-service/"
  },
  "https://www.majasport.cz/cz/": {
    "cs": "https://www.majasport.cz/cz/",
    "en": "https://www.majasport.cz/en/",
    "de": "https://www.majasport.cz/de/"
  },
  "https://snowmonkey.cz/cs/rental/": {
    "cs": "https://snowmonkey.cz/cs/rental/",
    "en": "https://snowmonkey.cz/rental/",
    "de": "https://snowmonkey.cz/de/rental/",
    "pl": "https://snowmonkey.cz/pl/rental/"
  },
  "https://www.skikrakonos.cz/cs/pujcovna-zima": {
    "cs": "https://www.skikrakonos.cz/cs/pujcovna-zima",
    "en": "https://www.skikrakonos.cz/en/node/17"
  },
  "https://www.skikrakonos.cz/cs": {
    "cs": "https://www.skikrakonos.cz/cs",
    "en": "https://www.skikrakonos.cz/en"
  },
  "https://www.krnap.cz/navstevnici/info-na-cesty/omezeni-na-cestach": {
    "cs": "https://www.krnap.cz/navstevnici/info-na-cesty/omezeni-na-cestach",
    "en": "https://www.krnap.cz/en/visitors/travel-information/travel-restrictions/"
  },
  "https://www.krkonose.eu/zimnim-udolim-bileho-labe": {
    "cs": "https://www.krkonose.eu/zimnim-udolim-bileho-labe",
    "en": "https://www.krkonose.eu/en/through-winter-valley-bile-labe-white-elbe-river",
    "de": "https://www.krkonose.eu/de/durch-das-wintertal-der-weissen-elbe",
    "pl": "https://www.krkonose.eu/pl/zimowa-dolina-bialej-laby"
  },
  "https://moravskabouda.cz/cs": {
    "cs": "https://moravskabouda.cz/cs",
    "en": "https://moravskabouda.cz/en"
  },
  "https://www.resortspindl.cz/cz/aquapark/oteviraci-doba-a-cenik/": {
    "cs": "https://www.resortspindl.cz/cz/aquapark/oteviraci-doba-a-cenik/",
    "en": "https://www.resortspindl.cz/en/aquapark/opening-times-and-price-list/",
    "de": "https://www.resortspindl.cz/de/preise-und-oeffnungszeiten/",
    "pl": "https://www.resortspindl.cz/pl/aquapark/godziny-otwarcia-i-cennik-aquaparku/"
  },
  "https://www.resortspindl.cz/cz/oteviraci-doba-a-cenik/": {
    "cs": "https://www.resortspindl.cz/cz/oteviraci-doba-a-cenik/",
    "en": "https://www.resortspindl.cz/en/opening-times-and-price-list/",
    "de": null,
    "pl": "https://www.resortspindl.cz/pl/cenik/"
  },
  "https://harmonyhotel.cz/cz/wellness/": {
    "cs": "https://harmonyhotel.cz/cz/wellness/",
    "en": "https://harmonyhotel.cz/en/wellness/",
    "de": "https://harmonyhotel.cz/de/wellness/",
    "pl": "https://harmonyhotel.cz/pl/wellness/"
  },
  "https://bedriska.cz/wellness-spindleruv-mlyn/cenik-wellness/": {
    "cs": "https://bedriska.cz/wellness-spindleruv-mlyn/cenik-wellness/",
    "en": "https://bedriska.cz/wellness-spindleruv-mlyn/pricelist/?lang=en"
  },
  "https://www.hotel-windsor.cz/cz/wellness/": {
    "cs": "https://www.hotel-windsor.cz/cz/wellness/",
    "en": "https://www.hotel-windsor.cz/en/wellness-and-relaxation/",
    "de": "https://www.hotel-windsor.cz/de/wellness/",
    "pl": "https://www.hotel-windsor.cz/pl/wellness-and-relaxation_pl/"
  },
  "https://www.spindl-hotelpraha.cz/cs/spindleruv-mlyn-wellness/wellness-verejnost/": {
    "cs": "https://www.spindl-hotelpraha.cz/cs/spindleruv-mlyn-wellness/wellness-verejnost/",
    "en": "https://www.spindl-hotelpraha.cz/en/wellness-for-the-public/",
    "de": null,
    "pl": "https://www.spindl-hotelpraha.cz/pl/wellness-dla-wszystkich/"
  },
  "https://www.sankarska-draha.cz/": {
    "cs": "https://www.sankarska-draha.cz/",
    "en": "https://www.sankarska-draha.cz/?lang=en",
    "de": "https://www.sankarska-draha.cz/?lang=de",
    "pl": "https://www.sankarska-draha.cz/?lang=pl"
  },
  "https://www.sankarska-draha.cz/o-nas/": {
    "cs": "https://www.sankarska-draha.cz/o-nas/",
    "en": "https://www.sankarska-draha.cz/o-nas/?lang=en",
    "de": "https://www.sankarska-draha.cz/o-nas/?lang=de",
    "pl": "https://www.sankarska-draha.cz/o-nas/?lang=pl"
  },
  "https://www.spindleruv-mlyn.com/": {
    "cs": "https://www.spindleruv-mlyn.com/cz/",
    "en": "https://www.spindleruv-mlyn.com/en/",
    "de": "https://www.spindleruv-mlyn.com/de/",
    "pl": "https://www.spindleruv-mlyn.com/pl/"
  },
  "https://idos.cz/": {
    "cs": "https://idos.cz/",
    "en": "https://idos.idnes.cz/en/vlakyautobusymhdvse/spojeni/?L=en",
    "de": "https://idos.idnes.cz/de/vlakyautobusymhdvse/spojeni/?L=DE"
  },
  "https://www.holidayinfo.cz/cs/locgrpinfo/spindl": {
    "cs": "https://www.holidayinfo.cz/cs/locgrpinfo/spindl",
    "en": "https://www.holidayinfo.cz/en/locgrpinfo/spindl",
    "de": "https://www.holidayinfo.cz/de/locgrpinfo/spindl",
    "pl": "https://www.holidayinfo.cz/pl/locgrpinfo/spindl"
  },
  "https://www.skischoolspindleruvmlyn.com/": {
    "cs": "https://snowmonkey.cz/cs/",
    "en": "https://snowmonkey.cz/",
    "de": "https://snowmonkey.cz/de/",
    "pl": "https://snowmonkey.cz/pl/"
  },
  "https://www.spindleruvmlyn.org/volny-cas-a-turistika/verejna-ledova-plocha/": {
    "cs": "https://www.spindleruvmlyn.org/volny-cas-a-turistika/verejna-ledova-plocha/",
    "en": "https://www.mestospindleruvmlyn.cz/en/municipal-ice-skating-place",
    "de": "https://www.mestospindleruvmlyn.cz/de/stadtische-eis-bahn",
    "pl": "https://www.mestospindleruvmlyn.cz/pl/lyzwiarstwo"
  },
  "https://www.spindleruv-mlyn.com/cz/vylety-stare/85-zimni-romanticky-vylet-moravska-bouda-sanky-bezky-pesky/": {
    "cs": "https://www.spindleruv-mlyn.com/cz/vylety-stare/85-zimni-romanticky-vylet-moravska-bouda-sanky-bezky-pesky/",
    "en": "https://www.spindleruv-mlyn.com/en/trips-old/85-experience-a-winter-trip-and-romance-on-the-ridges-of-the-giant-mountains/",
    "de": "https://www.krkonose.eu/de/mit-dem-schlitten-zur-moravska-bouda",
    "pl": "https://www.spindleruv-mlyn.com/pl/wycieczki-old/85-ta-zimowa-wycieczka-to-swietna-propozycja-na-romantyczna-zimowa-turystyke-w-szpindlerowym-mlynie-w-karkonoszach/"
  }
};
const normalize=u=>{try{return new URL(u).href}catch{return u}};
const lookup=new Map();
for(const [key,record] of Object.entries(variants)){
  for(const url of [key,...Object.values(record)])if(url)lookup.set(normalize(url),record);
}
const currentLang=()=>{const l=(document.documentElement.lang||"cs").toLowerCase().split("-")[0];return ["cs","de","pl","en"].includes(l)?l:"cs";};
function localized(url,lang){
 const row=lookup.get(normalize(url));
 if(row)return lang==="cs"?row.cs:row[lang]||row.en||row.cs;
 // Keep map share URLs intact; use explicit locale only on normal map pages.
 try{const u=new URL(url);if((u.hostname==="mapy.com"||u.hostname==="www.mapy.com")&&/^\/(cs|en|de|pl)\//.test(u.pathname)){u.pathname=u.pathname.replace(/^\/(cs|en|de|pl)\//,"/"+lang+"/");return u.href;}}catch{}
 return url;
}
const seen=new WeakMap();
function update(a){
 const href=a.getAttribute("href");if(!href||!/^https?:\/\//i.test(href))return;
 let state=seen.get(a);if(!state||href!==state.last)state={original:href,last:href};
 const next=localized(state.original,currentLang());
 state.last=next;seen.set(a,state);if(href!==next)a.setAttribute("href",next);
}
function refresh(){document.querySelectorAll("a[href]").forEach(update);}
refresh();
new MutationObserver(records=>{
  for(const record of records){
    if(record.attributeName==="lang"){refresh();return;}
    if(record.attributeName==="href" && record.target.matches("a"))update(record.target);
    for(const node of record.addedNodes){
      if(node.nodeType!==1)continue;
      if(node.matches("a[href]"))update(node);
      node.querySelectorAll("a[href]").forEach(update);
    }
  }
}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["href","lang"]});
document.addEventListener("click",e=>{const a=e.target.closest?.("a[href]");if(a)update(a)},true);
})();