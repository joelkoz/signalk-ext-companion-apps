// The curated toolbar icons (REQUIREMENTS.md §8 item 7): every offered name
// must draw on the host toolbar and in the launcher.

import { test } from 'node:test'
import assert from 'node:assert'
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { BUTTON_ICON_GROUPS, BUTTON_ICONS, RETIRED_ICONS, UI_ICONS } from '../src/web/icon-list.js'

const require = createRequire(import.meta.url)
const { isValidIcon } = require('../plugin/validate.js')

// The ligature names of Freeboard-SK's bundled Material Icons font
// (font_resources/material/MaterialIcons-Regular.ttf), extracted from its GSUB
// table with scripts/font-ligatures.py. A name missing from it draws as text.
const FSK_FONT = new Set(
  readFileSync(new URL('./fixtures/freeboard-material-icons.txt', import.meta.url), 'utf8').split('\n').filter(Boolean)
)
const SVG_DIR = dirname(require.resolve('@material-design-icons/svg/filled/apps.svg'))
const hasSvg = (name) => existsSync(join(SVG_DIR, `${name}.svg`))

const offered = BUTTON_ICONS.map(([n]) => n)
const buttonNames = [...offered, ...RETIRED_ICONS.map(([n]) => n)]

test('the Freeboard-SK font list is the one checked in', () => {
  assert.strictEqual(FSK_FONT.size, 2088)
  assert.ok(FSK_FONT.has('sailing'))
  assert.ok(!FSK_FONT.has('solar_power'), 'a newer name the font lacks')
})

test('every toolbar icon exists in the Freeboard-SK toolbar font', () => {
  const missing = buttonNames.filter((n) => !FSK_FONT.has(n))
  assert.deepStrictEqual(missing, [], 'these names would draw as text on the Freeboard toolbar')
})

test('every icon the launcher draws has a bundled SVG', () => {
  const missing = [...buttonNames, ...UI_ICONS].filter((n) => !hasSvg(n))
  assert.deepStrictEqual(missing, [])
})

test('every toolbar icon passes the entry validation', () => {
  assert.deepStrictEqual(
    buttonNames.filter((n) => !isValidIcon(n)),
    []
  )
})

test('each icon is offered once, with a unique label', () => {
  const dupes = (list) => list.filter((x, i) => list.indexOf(x) !== i)
  assert.deepStrictEqual(dupes(buttonNames), [])
  assert.deepStrictEqual(dupes([...BUTTON_ICONS, ...RETIRED_ICONS].map(([, label]) => label.toLowerCase())), [])
})

test('the main button icon is not offered, and retired icons are not offered', () => {
  assert.ok(!offered.includes('web'))
  for (const [n] of RETIRED_ICONS) assert.ok(!offered.includes(n), n)
})

test('groups are named and non-empty, and BUTTON_ICONS is their concatenation', () => {
  for (const [group, icons] of BUTTON_ICON_GROUPS) {
    assert.ok(group && icons.length, group)
    for (const icon of icons) {
      assert.ok(icon.length === 2 || icon.length === 3, String(icon))
      assert.ok(icon.every((s) => typeof s === 'string' && s), String(icon))
    }
  }
  assert.deepStrictEqual(
    BUTTON_ICONS,
    BUTTON_ICON_GROUPS.flatMap(([, icons]) => icons)
  )
})
