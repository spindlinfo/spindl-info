import {
  platform
} from './directions.mjs'
// All timetable values are civil minutes on a Prague service day.
const prague = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Prague',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23'
})
export const clock = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0')
export const minutes = s => Number(s.slice(0, 2)) * 60 + Number(s.slice(3, 5))
export function now(d = new Date()) {
  const [date, time] = prague.format(d).split(' ')
  return {
    date,
    time,
    min: minutes(time)
  }
}
export function epoch(day, m) {
  const utc = Date.parse(day + 'T' + clock(m) + ':00Z')
  // Local service runs outside the missing / repeated DST hour.
  return utc - (now(new Date(utc)).min - m + 1440) % 1440 * 60000
}
export function distance(a, b) {
  return Math.round(111195 * Math.hypot(a[1] - b[1], (a[2] - b[2]) * Math.cos((a[1] + b[1]) * Math.PI / 360)))
}
export const walk = m => Math.ceil(m / 55)
export const legal = (a, b) => a[0] !== b[0] && !(a[3] & 1) && !(b[3] & 2) && ![...a[4]].some(x => b[4].includes(x))
export function planner(db) {
  const {
    stops,
    calendars,
    lines
  } = db
  const all = db.trips.map(([id, line, c, end]) => ({
    id,
    line: lines[line],
    end,
    days: new Set(calendars[c]),
    calls: db.times[id]
  }))
  for (const t of all) t.points = t.calls.map((_, i) => platform(t, i, stops))
  const dates = [...new Set(Object.values(calendars).flat())].sort()
  const nearby = p => Object.keys(stops).map(id => ({
    id,
    m: distance(p, stops[id])
  })).sort((a, b) => a.m - b.m)
  const foot = new Map(Object.entries(stops).map(([id, s]) => [id, nearby(s).filter(a => a.m <= 300)]))

  function dayTrips(date) {
    return all.filter(t => t.days.has(date))
  }

  function index(date) {
    const at = new Map()
    for (const t of dayTrips(date)) t.calls.slice(0, -1).forEach((a, i) => {
      if (a[3] & 1 || !t.calls.slice(i + 1).some(b => legal(a, b))) return
      if (!at.has(a[0])) at.set(a[0], [])
      at.get(a[0]).push({
        t,
        i,
        a,
        dep: a[2]
      })
    })
    return at
  }

  function finish(l, to) {
    const j = l.t.calls.findIndex((b, j) => j > l.i && b[0] === to && legal(l.a, b))
    return j < 0 ? null : {
      ...l,
      j,
      arr: l.t.calls[j][1]
    }
  }

  function search({
    from,
    to,
    date,
    min,
    gps,
    only,
    access = distance, buffer = 0, withinDay = false, board = false
  }) {
    let origins = from ? [{
      id: from,
      m: 0
    }] : gps ? nearby(gps).filter(s => s.m <= 1700) : []
    if (!origins.length) return []
    const checked = new Set()
    for (const d of dates) {
      if (d < date) continue
      if (withinDay && d !== date) break
      const start = d === date ? min : 0
      const signature = start + ':' + dayTrips(d).map(t => t.id).join(',')
      if (checked.has(signature)) continue
      checked.add(signature)
      const at = index(d),
        results = [],
        changes = []
      for (const {
          id,
          m
        }
        of origins) {
        if (id === to) continue
        for (const l of at.get(id) || []) {
          if (only && l.t.line.number !== only || l.dep < start) continue
          const meters = gps && !from ? access(gps, l.t.points[l.i]) : m
          if (meters > 1500) continue
          const first = {
            ...l,
            m: meters,
            late: l.dep < start + walk(meters) + (gps && !from ? buffer : 0)
          }
          if (board) {
            let j = l.t.calls.length - 1
            while (j > l.i && !legal(l.a, l.t.calls[j])) j--
            if (j > l.i) results.push([{
              ...first,
              j,
              arr: l.t.calls[j][1]
            }])
            continue
          }
          if (first.late) continue
          const direct = finish(first, to)
          if (direct) results.push([direct])
          if (only || direct && direct.arr - first.dep <= 10) continue
          for (let j = l.i + 1; j < l.t.calls.length; j++) {
            const b = l.t.calls[j]
            if (!legal(l.a, b) || b[0] === to) continue
            for (const path of foot.get(b[0])) {
              if (path.id === to || path.id === id) continue

              for (const next of at.get(path.id) || []) {
                const between = access(l.t.points[j], next.t.points[next.i])
                const ready = b[1] + 5 + walk(between)
                if (between > 300 || next.t === l.t || next.dep < ready || next.dep - ready > 90) continue
                const second = finish({
                  ...next,
                  m: between
                }, to)
                if (second) changes.push([{
                  ...first,
                  j,
                  arr: b[1]
                }, second])
              }
            }
          }
        }
      }
      for (const pair of changes) {
        const dominated = results.some(p => p[0].dep >= pair[0].dep - 10 &&
          p.at(-1).arr <= pair[1].arr + (p.length === 1 ? 10 : 0))
        if (!dominated) results.push(pair)
      }
      if (!results.length) continue
      results.sort((a, b) => board ? a[0].dep - b[0].dep : a.at(-1).arr - b.at(-1).arr || a.length - b.length || a[0].m - b[0].m || b[0].dep - a[0].dep)
      const seen = new Set()
      return results.filter(p => {
        const last = p.at(-1),
          key = last.t.id + '-' + (board ? last.i : last.j)
        if (seen.has(key)) return false
        seen.add(key);
        return true
      }).map(legs => ({
        date: d,
        legs
      }))
    }
    return []
  }
  return {
    nearby,
    search,
    dayTrips,
    dates
  }
}
