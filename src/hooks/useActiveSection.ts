import { useEffect, useState } from 'react'

// Returns the id of the section the reader is currently in.
// A section counts as current once its top passes 35% down the screen.
// At the very bottom of the page the last section wins, even if it's short,
// unless the reader just clicked a nav link: then the clicked section wins,
// until they scroll by themselves again.
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    let frame = 0
    let clicked: string | null = null

    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      if (atBottom) current = clicked ?? ids[ids.length - 1]
      setActive(current)
    }

    // Run at most once per frame while scrolling.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    // Remember which section link was clicked.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]')
      const id = link?.getAttribute('href')?.slice(1)
      if (id && ids.includes(id)) {
        clicked = id
        onScroll()
      }
    }

    // The reader scrolling by themselves ends the click's say.
    const onUserScroll = () => {
      clicked = null
    }
    const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']
    const onKey = (e: KeyboardEvent) => {
      if (scrollKeys.includes(e.key)) onUserScroll()
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    document.addEventListener('click', onClick)
    window.addEventListener('wheel', onUserScroll, { passive: true })
    window.addEventListener('touchmove', onUserScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('click', onClick)
      window.removeEventListener('wheel', onUserScroll)
      window.removeEventListener('touchmove', onUserScroll)
      window.removeEventListener('keydown', onKey)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ids])

  return active
}
