import { useEffect, useRef, useCallback } from 'react'

/**
 * Fade-in on scroll. Re-observes when deps change or when new .reveal
 * nodes are mounted (e.g. after async content loads).
 */
export function useReveal(deps = []) {
  const ref = useRef(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return undefined

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    )

    const revealInView = () => {
      root.querySelectorAll('.reveal:not(.visible)').forEach((n) => {
        const rect = n.getBoundingClientRect()
        const inView = rect.top < window.innerHeight * 0.95 && rect.bottom > 0
        if (inView) {
          n.classList.add('visible')
          io.unobserve(n)
        } else {
          io.observe(n)
        }
      })
    }

    revealInView()

    const mo = new MutationObserver(() => {
      revealInView()
    })
    mo.observe(root, { childList: true, subtree: true })

    // Safety: never leave content stuck invisible
    const fallback = window.setTimeout(() => {
      root.querySelectorAll('.reveal:not(.visible)').forEach((n) => {
        n.classList.add('visible')
      })
    }, 2500)

    return () => {
      io.disconnect()
      mo.disconnect()
      window.clearTimeout(fallback)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

export function useDocumentMeta(title, description) {
  useEffect(() => {
    if (title) document.title = title
    if (description) {
      let el = document.querySelector('meta[name="description"]')
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute('name', 'description')
        document.head.appendChild(el)
      }
      el.setAttribute('content', description)
    }
  }, [title, description])
}

export function useBodyScrollLock(locked) {
  useEffect(() => {
    document.body.classList.toggle('menu-open', locked)
    return () => document.body.classList.remove('menu-open')
  }, [locked])
}

export function useSwipe(onSwipeLeft, onSwipeRight) {
  const startX = useRef(0)
  const startY = useRef(0)

  const onTouchStart = useCallback((e) => {
    startX.current = e.touches[0].clientX
    startY.current = e.touches[0].clientY
  }, [])

  const onTouchEnd = useCallback(
    (e) => {
      const dx = e.changedTouches[0].clientX - startX.current
      const dy = e.changedTouches[0].clientY - startY.current
      if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx)) return
      if (dx < 0) onSwipeLeft?.()
      else onSwipeRight?.()
    },
    [onSwipeLeft, onSwipeRight]
  )

  return { onTouchStart, onTouchEnd }
}
