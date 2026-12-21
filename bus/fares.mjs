// Služby města, fare sheet from 2022-04-01 linked by the town for winter 2026/27.
// Rows are ordered like the PDF. A blank fare is not a free ride.
const bands = ['2150 2151', '2153', '2154', '2155', '21332', '21333', '21334', '21335 35625', '21336', '21337']
const regular = [
  [],
  [15],
  [20, 15],
  [25, 15, 15],
  [30, 20, 20, 15],
  [30, 25, 25, 25, 15],
  [40, 30, 30, 30, 20, 15],
  [50, 40, 40, 40, 30, 20, 15],
  [60, 60, 60, 60, 40, 30, 25, 15],
  [65, 60, 60, 60, 50, 40, 30, 25, 15]
]
export function price(kind, from, to, tr) {
  if (['ski1', 'ski2', 'ski3'].includes(kind)) return tr('free')
  if (kind === 'city') return tr('unknown')
  if (kind === 'hut') {
    const [a, b] = [from, to].map(id => bands.findIndex(group => group.split(' ').includes(id))).sort((a, b) => a - b)
    const fare = regular[b]?.[a]
    return tr('paid') + (fare ? ' · ' + fare + ' Kč' : '')
  }
  return tr('paid') + ' · ' + tr('unknown')
}
