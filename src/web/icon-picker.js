// Toolbar-button icon picker helpers (REQUIREMENTS.md §8 item 7), pure: the
// search filter and arrow-key movement in the icon grid. sidepanel.js owns the
// DOM.

/** The text a search matches against: group, label, name and extra words. */
function haystack(group, [name, label, words = '']) {
  return `${group} ${label} ${name.replaceAll('_', ' ')} ${words}`.toLowerCase()
}

/**
 * The groups and icons matching `query`. Every whitespace-separated term must
 * occur somewhere in the icon's group, label, name or extra words. An empty
 * query matches everything; groups left empty are dropped.
 */
export function filterIconGroups(groups, query) {
  const terms = String(query ?? '')
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
  if (!terms.length) return groups
  return groups
    .map(([group, icons]) => [group, icons.filter((icon) => terms.every((t) => haystack(group, icon).includes(t)))])
    .filter(([, icons]) => icons.length)
}

/**
 * Where an arrow key moves focus in a wrapped grid of options, given each
 * option's on-screen `{ left, top }` in display order. Left and Right step
 * through the order; Up and Down go to the nearest row above or below, to the
 * option closest horizontally; Home and End go to the ends. Returns `index`
 * when there is nowhere to go.
 */
export function gridStep(rects, index, key) {
  const last = rects.length - 1
  if (index < 0 || index > last) return index
  if (key === 'ArrowLeft') return Math.max(0, index - 1)
  if (key === 'ArrowRight') return Math.min(last, index + 1)
  if (key === 'Home') return 0
  if (key === 'End') return last
  if (key !== 'ArrowUp' && key !== 'ArrowDown') return index
  const down = key === 'ArrowDown'
  const here = rects[index]
  const rowTops = rects.map((r) => r.top).filter((top) => (down ? top > here.top + 1 : top < here.top - 1))
  if (!rowTops.length) return index
  const rowTop = down ? Math.min(...rowTops) : Math.max(...rowTops)
  let best = index
  let bestDist = Infinity
  rects.forEach((r, i) => {
    if (Math.abs(r.top - rowTop) > 1) return
    const dist = Math.abs(r.left - here.left)
    if (dist < bestDist) {
      best = i
      bestDist = dist
    }
  })
  return best
}
