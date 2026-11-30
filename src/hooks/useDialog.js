import { useEffect, useRef } from 'react'

/**
 * Locks scrolling, traps focus, and restores focus/scroll on close.
 * Attach the returned ref to the dialog panel.
 */
export default function useDialog(open, onClose) {
  const ref = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const scrollY = window.scrollY
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    const { style } = document.body
    const previousStyles = {
      position: style.position,
      top: style.top,
      width: style.width,
      paddingRight: style.paddingRight,
      overflow: style.overflow,
    }

    style.position = 'fixed'
    style.top = `-${scrollY}px`
    style.width = '100%'
    style.overflow = 'hidden'
    if (scrollbar > 0) style.paddingRight = `${scrollbar}px`

    const focusTimer = window.setTimeout(() => {
      const target =
        ref.current?.querySelector('[data-autofocus]') ||
        ref.current?.querySelector('button, [href], input, textarea, [tabindex]:not([tabindex="-1"])')
      target?.focus?.({ preventScroll: true })
    }, 40)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeRef.current?.()
        return
      }
      if (event.key !== 'Tab' || !ref.current) return
      const nodes = Array.from(
        ref.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null)
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      Object.assign(style, previousStyles)
      window.scrollTo(0, scrollY)
      if (previous && previous.focus) previous.focus({ preventScroll: true })
    }
  }, [open])

  return ref
}
