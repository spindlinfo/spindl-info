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
  function urls(query){const q=encodeURIComponent(query);return {mapy:"https://mapy.com/fnc/v1/search?query="+q,google:"https://www.google.com/maps/search/?api=1&query="+q};}
  function pair(query){const u=urls(query);return '<div class="destination-maps" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 10px"><a class="button btn-map" style="background:#12b800;color:white;padding:11px 6px;font-size:12px;margin:0" href="'+escape(u.mapy)+'" target="_blank" rel="noopener noreferrer">📍 Mapy.com</a><a class="button btn-main" style="background:#12204a;color:white;padding:11px 6px;font-size:12px;margin:0" href="'+escape(u.google)+'" target="_blank" rel="noopener noreferrer">📍 Google Maps</a></div>';}
  function render(places){return (places||[]).map(p=>{const q=typeof p==="string"?p:p.query;const label=typeof p==="string"?"":p.label;return (label?'<div style="font-size:12px;font-weight:700;color:#555;margin-top:8px;text-align:left">'+escape(label)+'</div>':'')+pair(q);}).join("");}
  window.SpindlMaps={urls,pair,render,address};
})();