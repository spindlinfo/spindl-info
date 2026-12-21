import {
  platforms
} from './platforms.mjs'
// Order along each corridor. Skip over intermediate stops that a trip does not serve.
const valley = '3592 3593 3594 3595 3596 3597 3598 3599 3600 3601 3602 2150 2151 3603'.split(' ')
const hill = '2153 2154 2155 21332 21333 21334 21335 35625 21336 21337'.split(' ')
const estate = '23372 23373 23374 23375 23376'.split(' ')
export function platform(t, i, stops) {
  const id = t.calls[i][0],
    pair = platforms[id],
    base = stops[id]
  if (!pair) return base
  const next = t.calls.slice(i + 1).find(x => x[0] !== id)?.[0]
  const prev = t.calls.slice(0, i).reverse().find(x => x[0] !== id)?.[0]
  const line = t.line.number
  if (valley.includes(id)) {
    if ((id === '3592' || id === '3603') && line !== '690405') return base
    if (id === '2151' && line === '696003') return base
    const forward = valley.includes(next) ? valley.indexOf(next) > valley.indexOf(id) :
      valley.includes(prev) ? valley.indexOf(prev) < valley.indexOf(id) : null
    if (forward == null) return base
    const pt = pair[forward ? 0 : 1]
    return line === '690405' ? pt : ['', pt[1], pt[2]]
  }
  if (hill.includes(id)) {
    if (id === '2153' && line !== '696001') return base
    if (id === '2155' && t.line.kind.startsWith('ski')) return base
    if (hill.includes(next)) return pair[hill.indexOf(next) > hill.indexOf(id) ? 0 : 1]
    if (hill.includes(prev)) return pair[hill.indexOf(prev) < hill.indexOf(id) ? 0 : 1]
  }
  if (id === '23377') return next === '23378' ? pair[0] : prev === '23378' ? pair[1] : base
  if (id === '2152') return next === '2151' ? pair[1] : next === '2153' ? pair[0] : base
  if (estate.includes(id)) {
    if (estate.includes(next)) return pair[estate.indexOf(next) > estate.indexOf(id) ? 0 : 1]
    if (estate.includes(prev)) return pair[estate.indexOf(prev) < estate.indexOf(id) ? 0 : 1]
  }
  return base
}
