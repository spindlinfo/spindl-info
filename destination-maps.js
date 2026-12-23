/* Destination-only map links: no fixed departure point, no API key. */
(function(){
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function address(name,location){
    const city="Špindlerův Mlýn";
    const parts=[name];
    for(const part of location.split(" · ")){
      if(part && !parts.join(" ").includes(part))parts.push(part);
    }
    if(!parts.join(" ").includes(city))parts.push(city);
    return parts.join(" ");
  }
  // WGS84, lat/lon. Mapy.com POI review 2026-12-20. Hotel pins identify buildings.
  const positions = {
  "Městské kluziště Bedřichov Špindlerův Mlýn": "50.7258114,15.5940322",
  "Snowtubing Park Horská Špindlerův Mlýn": "50.7272364,15.6006281",
  "Bobová dráha Bedřichov 161 Špindlerův Mlýn": "50.7305950,15.6046575",
  "Monkey Park Bedřichov 161 Špindlerův Mlýn": "50.7296714,15.6044864",
  "Lanovka Svatý Petr Pláň dolní stanice Špindlerův Mlýn": "50.7205353,15.6123506",
  "Lanovka Medvědín dolní stanice Špindlerův Mlýn": "50.7336161,15.6070492",
  "Colorado Ski Rental Medvědín Špindlerův Mlýn": "50.7341033,15.6081353",
  "Felicity Ski Rent autobusové nádraží Bedřichov 92 Špindlerův Mlýn": "50.7241350,15.6041056",
  "M SPORT Špindlerův Mlýn": "50.7261808,15.6100583",
  "MAJA SPORT půjčovna Medvědín Špindlerův Mlýn": "50.7333394,15.6087825",
  "MAJA SPORT půjčovna Svatý Petr Špindlerův Mlýn": "50.7209736,15.6109375",
  "MAJA SPORT půjčovna Labská Špindlerův Mlýn": "50.7137811,15.5801219",
  "Rossi Sport Svatopetrská 278 Špindlerův Mlýn": "50.7250656,15.6090753",
  "Ski Krakonoš Hotel Montana Bedřichov 70 Špindlerův Mlýn": "50.7282803,15.6046753",
  "Ski school VIP Bedřichov 93 Špindlerův Mlýn": "50.7264300,15.5894078",
  "Pension Monika Špindlerův Mlýn": "50.7280108,15.5950919",
  "Snowmonkey Špindlerův Mlýn 168": "50.7272853,15.6073686",
  "Spindl Motion půjčovna Medvědín Špindlerův Mlýn": "50.7333294,15.6069158",
  "Spindl Motion půjčovna Svatý Petr Špindlerův Mlýn": "50.7207094,15.6126569",
  "Spindl Motion půjčovna Hromovka Špindlerův Mlýn": "50.7245133,15.6004956",
  "Spindl Motion půjčovna Horní Mísečky Špindlerův Mlýn": "50.7336153,15.5679736",
  "Spindl Motion půjčovna Hotel Pinia Špindlerův Mlýn": "50.7147269,15.5779417",
  "Yellow Point půjčovna Svatopetrská 125 Špindlerův Mlýn": "50.7249983,15.6076564",
  "Yellow Point půjčovna Aquapark Medvědín Špindlerův Mlýn": "50.7340556,15.6093550",
  "DEMOTEAM.cz Svatopetrská 297 Špindlerův Mlýn": "50.7248169,15.6081411",
  "MAJA SPORT Labská 84 Špindlerův Mlýn": "50.7137811,15.5801219",
  "Ski Krakonoš / SportMixer Bedřichov 70 Hotel Montana Špindlerův Mlýn": "50.7282803,15.6046753",
  "Ski school V.I.P. Bedřichov 93 Hotel Lesana Špindlerův Mlýn": "50.7264300,15.5894078",
  "SKOL MAX Svatopetrská 297 Špindlerův Mlýn": "50.7248169,15.6081411",
  "Yellow Point Svatopetrská 125 Hotel Lomnice Špindlerův Mlýn": "50.7249983,15.6076564",
  "VZ Bedřichov – Vodní ráj Špindlerův Mlýn": "50.7285967,15.5999058",
  "Resort Špindl – Aquapark Špindlerův Mlýn": "50.7340556,15.6093550",
  "Harmony Hotel Špindlerův Mlýn": "50.7302889,15.6013092",
  "Hotel Bedřiška Špindlerův Mlýn": "50.7283806,15.5962456",
  "Hotel Windsor Špindlerův Mlýn": "50.7261953,15.6090386",
  "Hotel Praha Špindlerův Mlýn": "50.7257647,15.6097422",
  "Zotavovna Přední Labská Špindlerův Mlýn": "50.6854344,15.5822756"
};
  function urls(query){
    const value = positions[query] || query;
    const point = /^(50[.]\d+),(15[.]\d+)$/.exec(value);
    return {
      mapy:point ? 'https://mapy.com/fnc/v1/showmap?mapset=outdoor&center='+point[2]+','+point[1]+'&zoom=18&marker=true'
                 : 'https://mapy.com/fnc/v1/search?query='+encodeURIComponent(value),
      google:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(value)
    };
  }
  function pair(query){const u=urls(query);return '<div class="destination-maps"><a class="button btn-map" href="'+escape(u.mapy)+'" target="_blank" rel="noopener noreferrer">📍 Mapy.com</a><a class="button btn-main" href="'+escape(u.google)+'" target="_blank" rel="noopener noreferrer">📍 Google Maps</a></div>';}
  function render(places){return (places||[]).map(p=>{const q=typeof p==="string"?p:p.query;const label=typeof p==="string"?"":p.label;return (label?'<div style="font-size:12px;font-weight:700;color:#555;margin-top:8px;text-align:left">'+escape(label)+'</div>':'')+pair(q);}).join("");}
  window.SpindlMaps={urls,pair,render,address};
})();