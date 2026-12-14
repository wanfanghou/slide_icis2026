interface ShortcutOption {
  name?: string
  fn?: () => void
  [key: string]: unknown
}

interface NavOperations {
  next: () => void
  prev: () => void
  nextSlide: () => void
  prevSlide: () => void
}

export default function setupShortcuts(
  nav: NavOperations,
  shortcuts: ShortcutOption[],
) {
  return shortcuts.map((shortcut) => {
    // Make the down arrow advance click-by-click just like the right arrow,
    // instead of jumping directly to the next slide.
    if (shortcut.name === 'next_down')
      return { ...shortcut, fn: nav.next }
    if (shortcut.name === 'prev_up')
      return { ...shortcut, fn: nav.prev }
    return shortcut
  })
}
