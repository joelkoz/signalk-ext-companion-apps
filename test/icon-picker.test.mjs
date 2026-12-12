// Toolbar icon picker: search filter and grid keyboard movement (§8 item 7).

import { test } from 'node:test'
import assert from 'node:assert'
import { filterIconGroups, gridStep } from '../src/web/icon-picker.js'

const groups = [
  [
    'Navigation',
    [
      ['anchor', 'Anchor'],
      ['explore', 'Compass', 'heading bearing']
    ]
  ],
  [
    'Power',
    [
      ['battery_charging_full', 'Battery', 'charging'],
      ['bolt', 'Power']
    ]
  ]
]
const names = (gs) => gs.flatMap(([, icons]) => icons.map(([n]) => n))

test('an empty or blank query keeps everything', () => {
  assert.strictEqual(filterIconGroups(groups, ''), groups)
  assert.strictEqual(filterIconGroups(groups, '   '), groups)
  assert.strictEqual(filterIconGroups(groups, undefined), groups)
})

test('search matches label, name, extra words and group, case-insensitively', () => {
  assert.deepStrictEqual(names(filterIconGroups(groups, 'ANCH')), ['anchor'])
  assert.deepStrictEqual(names(filterIconGroups(groups, 'explore')), ['explore'])
  assert.deepStrictEqual(names(filterIconGroups(groups, 'heading')), ['explore'])
  assert.deepStrictEqual(names(filterIconGroups(groups, 'charging full')), ['battery_charging_full'])
  assert.deepStrictEqual(names(filterIconGroups(groups, 'power')), ['battery_charging_full', 'bolt'])
})

test('every term must match, and empty groups are dropped', () => {
  const out = filterIconGroups(groups, 'power bolt')
  assert.deepStrictEqual(out, [['Power', [['bolt', 'Power']]]])
  assert.deepStrictEqual(filterIconGroups(groups, 'anchor bolt'), [])
})

// A "None" row across the top, then a 3-column grid of 5 icons:
//   0
//   1 2 3
//   4 5
const rects = [
  { left: 0, top: 0 },
  { left: 0, top: 40 },
  { left: 40, top: 40 },
  { left: 80, top: 40 },
  { left: 0, top: 80 },
  { left: 40, top: 80 }
]

test('left and right step through the order, clamped at the ends', () => {
  assert.strictEqual(gridStep(rects, 2, 'ArrowRight'), 3)
  assert.strictEqual(gridStep(rects, 3, 'ArrowRight'), 4)
  assert.strictEqual(gridStep(rects, 5, 'ArrowRight'), 5)
  assert.strictEqual(gridStep(rects, 1, 'ArrowLeft'), 0)
  assert.strictEqual(gridStep(rects, 0, 'ArrowLeft'), 0)
})

test('up and down go to the nearest row, closest column', () => {
  assert.strictEqual(gridStep(rects, 0, 'ArrowDown'), 1)
  assert.strictEqual(gridStep(rects, 2, 'ArrowDown'), 5)
  assert.strictEqual(gridStep(rects, 3, 'ArrowDown'), 5, 'the short last row: nearest column')
  assert.strictEqual(gridStep(rects, 5, 'ArrowDown'), 5)
  assert.strictEqual(gridStep(rects, 4, 'ArrowUp'), 1)
  assert.strictEqual(gridStep(rects, 3, 'ArrowUp'), 0)
  assert.strictEqual(gridStep(rects, 0, 'ArrowUp'), 0)
})

test('home, end and other keys', () => {
  assert.strictEqual(gridStep(rects, 3, 'Home'), 0)
  assert.strictEqual(gridStep(rects, 1, 'End'), 5)
  assert.strictEqual(gridStep(rects, 2, 'a'), 2)
  assert.strictEqual(gridStep([], 0, 'ArrowDown'), 0)
})
