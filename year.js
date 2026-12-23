// Language order matches guide.js.
const Year = (() => {
  const groups = {
    wellness: ['🏊','Wellness a bazény','Wellness und Bäder','Wellness i baseny','Wellness and pools'],
    fun: ['🎳','Muzea a zábava','Museen und Freizeit','Muzea i rozrywka','Museums and entertainment'],
    shops: ['🛒','Potraviny a obchody','Lebensmittel und Geschäfte','Żywność i sklepy','Groceries and shops'],
    bread: ['🥐','Pekárny a cukrárny','Bäckereien und Konditoreien','Piekarnie i cukiernie','Bakeries and pastry shops'],
    health: ['🩺','Zdraví a bezpečnost','Gesundheit und Sicherheit','Zdrowie i bezpieczeństwo','Health and safety'],
    services: ['🧰','Ostatní služby','Weitere Dienstleistungen','Pozostałe usługi','Other services'],
    money: ['🏧','Bankomaty a směnárny','Geldautomaten & Wechselstuben','Bankomaty i kantory','ATMs & Currency Exchange'],
    wc: ['🚻','Veřejné toalety','Öffentliche Toiletten','Toalety publiczne','Public toilets'],
    info: ['ℹ️','Informační centra','Infostellen','Centra informacji','Information centres']
  }
  function ui(lang) {
    const i = ['cs','de','pl','en'].indexOf(lang)
    const t = value => Array.isArray(value) ? value[i] : value
    const name = key => groups[key][0]+' '+groups[key][i+1]
    const url = key => (key==='wellness'?'wellness.html?':'rok.html?cat='+key+'&')+'lang='+lang
    return {t,name,url}
  }
  function menu(lang) {
    const {t,name,url} = ui(lang)
    for (const [id,key,category] of [['call-taxi','taxi','services'],['call-info','ic','info']]) {
      const row = Directory.data[category].find(r=>r.web===key)
      document.getElementById(id).href='tel:+420'+row.phone.replaceAll(' ','')
    }
    const year = document.getElementById('sec-year-round')
    year.textContent = '📆 '+t(['CELÝ ROK','GANZJÄHRIG','CAŁY ROK','ALL YEAR ROUND'])
    for(const box of document.querySelectorAll('[data-year]')) {
      const keys = box.dataset.year==='all' ? Object.keys(groups) : box.dataset.year.split(' ')
      box.replaceChildren(...keys.map(key=>{
        const a = document.createElement('a')
        a.className = 'button btn-mlynar'
        if(box.dataset.year==='all' && key==='wellness') a.id='lnk-wellness'
        a.href=url(key)
        a.textContent=name(key)
        return a
      }))
    }
  }
  return {groups,ui,menu}
})()
