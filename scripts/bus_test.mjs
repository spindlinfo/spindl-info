import assert from 'node:assert/strict'
import fs from 'node:fs'
import {
  planner,
  legal,
  minutes,
  now,
  walk,
  epoch,
  distance
} from '../bus/engine.mjs'
import {
  price
} from '../bus/fares.mjs'
import {
  dictionary
} from '../bus/text.mjs'
const data = JSON.parse(fs.readFileSync(process.argv[2] || new URL('../bus/data.json', import.meta.url)))
const {
  search,
  dayTrips,
  dates
} = planner(data)
const date = '2026-12-21'

function find(from, to, time, extra = {}) {
  return search({
    from,
    to,
    date,
    min: minutes(time),
    ...extra
  })
}
for (const strings of Object.values(dictionary)) assert.ok(strings.length === 4 && strings.every(Boolean))
assert.equal(new Set(data.trips.map(x => x[0])).size, data.trips.length)
for (const [id, k, c, head] of data.trips) {
  assert.ok(data.lines[k] && head && data.calendars[c].length)
  const a = data.times[id]
  assert.ok(a.length >= 2)
  for (const [i, [stop, arr, dep, flag]] of a.entries()) {
    assert.ok(data.stops[stop] && arr <= dep && arr >= 0 && dep < 1440 && flag >= 0 && flag <= 3)
    if (i) assert.ok(a[i - 1][2] <= arr)
  }
}
if (!process.argv.includes('--snapshot')) {
  console.log('Structure OK', data.trips.length);
  process.exit(0)
}
// IDOS, 21 Dec 2026, first three direct results in each direction/query.
for (const [f, t, time, expected] of [
    ['3592', '3603', '08:00', [
      [518, 541],
      [540, 564],
      [575, 599]
    ]],
    ['3603', '3592', '13:00', [
      [785, 810],
      [820, 843],
      [835, 860]
    ]],
    ['2150', '3603', '09:00', [
      [559, 564],
      [594, 599],
      [647, 652]
    ]],
    ['2155', '21337', '08:00', [
      [515, 532],
      [575, 592],
      [635, 652]
    ]]
  ]) {
  const r = find(f, t, time).slice(0, 3)
  assert.deepEqual(r.map(x => [x.legs[0].dep, x.legs.at(-1).arr]), expected)
  assert.ok(r.every(p => p.date === date && p.legs.length === 1))
}
assert.equal(find('23377', '2155', '08:00')[0].legs[0].dep, 486)
assert.equal(find('2151', '3592', '09:00')[0].legs[0].dep, 581)
for (const [a, b] of [
    ['2150', '23377'],
    ['23377', '2150']
  ]) {
  const [u, v] = find(a, b, '08:00')[0].legs
  assert.ok(v.dep - u.arr >= 5 + walk(v.m))
}
const runs = dayTrips(date)
const loop = runs.find(t => t.id === 'CIST-695901-1-3')
assert.deepEqual(loop.calls.filter(a => a[0] === '23377').map(a => a[2]), [500, 521])
assert.equal(find('23377', '2155', '08:30', {
  only: '695901'
})[0].legs[0].i, 11)
assert.equal(find('2155', '2153', '09:00', {
  only: '696001'
}).length, 0)
assert.equal(find('2150', '2151', '06:00', {
  only: '696002'
})[0].legs[0].dep, 425)
assert.equal(find('21337', '2153', '17:01')[0].date, '2026-12-22')
for (const d of ['2026-12-24', '2026-12-31']) {
  const down = find('21337', '2153', '00:00', {
    date: d
  })
  assert.equal(down.at(-1).legs[0].dep, 960)
  assert.ok(!dayTrips(d).some(t => t.id === 'CIST-696003-1-15'))
}
assert.equal(find('21337', '2153', '00:00')[8].legs[0].dep, 1020)
assert.equal(dayTrips('2027-03-15').filter(t => t.line.kind === 'ski2').length, 0)
assert.equal(dayTrips('2027-03-30').filter(t => t.line.kind === 'hut').length, 0)
assert.ok(dayTrips('2027-07-03').some(t => t.calls.some(a => a[0] === '21337')))
assert.equal(find('3603', '3592', '00:00', {
  date: '2030-01-01'
}).length, 0)
assert.ok(!runs.some(t => t.id === 'CIST-169230-1-51'))
assert.ok(!legal(['a', 0, 0, 0, 'AB'], ['b', 1, 1, 0, 'B']))
assert.ok(!legal(['a', 0, 0, 0, ''], ['b', 1, 1, 2, '']))
const missed = find('', '21337', '08:34', {
  gps: ['', 50.73344, 15.60848],
  only: '696001'
})
assert.ok(missed.every(p => p.legs[0].dep >= 514 + walk(p.legs[0].m)))
assert.ok(find('', '21337', '08:00', {
  gps: data.stops['3603'],
  only: '696001'
})[0].legs[0].a[0] !== '3603')
const east = find('2150', '3603', '09:00')[0].legs[0],
  west = find('2150', '3592', '09:00')[0].legs[0]
assert.ok(distance(east.t.points[east.i], west.t.points[west.i]) > 20)
assert.equal(price('city', '2150', '2151', s => s), 'unknown')
assert.equal(price('hut', '2155', '21337', s => s), 'paid · 60 Kč')
for (const d of ['2026-12-24', '2027-03-28', '2027-10-31']) {
  const time = now(new Date(epoch(d, 515)));
  assert.equal(time.min, 515);
  assert.equal(time.date, d)
}
console.log('Snapshot OK: 12 IDOS matches, routing, restrictions, walking, fares, seasons, DST and holidays')
