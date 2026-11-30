import { useEffect, useRef } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../data/products'

export default function FilterMenu({ open, onToggle, onClose, value, onChange }) {
  const panelRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const handlePointer = (event) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        onClose()
      }
    }
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose()
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  const counts = PRODUCTS.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1
    return acc
  }, {})

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-haspopup="true"
        className={`group inline-flex items-center gap-2 py-2 font-serif text-[16px] italic transition-colors sm:text-[17px] ${
          value !== 'All' ? 'text-ink' : 'text-ink/80 hover:text-ink'
        }`}
      >
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <span>filters</span>
        {value !== 'All' ? (
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: CATEGORIES.find((c) => c.key === value)?.color }}
            aria-hidden="true"
          />
        ) : null}
      </button>

      {open ? (
        <div
          ref={panelRef}
          role="menu"
          aria-label="Filter crafts by category"
          className="absolute right-0 top-[calc(100%+14px)] z-50 w-[290px] origin-top-right animate-scaleIn border border-ink/15 bg-paper shadow-float sm:w-[330px]"
        >
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
            <div>
              <p className="eyebrow text-ink/45">Filter the collection</p>
              <p className="mt-1 font-serif text-[17px] italic text-ink">By discipline</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-ink/50 transition-colors hover:text-ink"
              aria-label="Close filters"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="p-2.5">
            <button
              type="button"
              role="menuitemradio"
              aria-checked={value === 'All'}
              onClick={() => {
                onChange('All')
                onClose()
              }}
              className={`flex w-full items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-cream ${
                value === 'All' ? 'bg-cream' : ''
              }`}
            >
              <span className="flex h-6 w-6 items-center justify-center">
                <span className="grid h-3.5 w-3.5 grid-cols-3 overflow-hidden rounded-full">
                  {CATEGORIES.map((c) => (
                    <span key={c.key} style={{ backgroundColor: c.color }} className="h-full w-full" />
                  ))}
                </span>
              </span>
              <span className="flex-1">
                <span className="block font-serif text-[15px] italic text-ink">All crafts</span>
                <span className="mt-0.5 block text-[9px] uppercase tracking-[0.18em] text-ink/45">
                  The complete collection
                </span>
              </span>
              <span className="text-[10px] tabular-nums text-ink/40">0{PRODUCTS.length}</span>
              {value === 'All' ? <Check className="h-3.5 w-3.5 text-ink" strokeWidth={2} /> : <span className="w-3.5" />}
            </button>

            <div className="my-1 h-px bg-ink/8" />

            {CATEGORIES.map((category) => {
              const active = value === category.key
              return (
                <button
                  key={category.key}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    onChange(category.key)
                    onClose()
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-cream ${
                    active ? 'bg-cream' : ''
                  }`}
                >
                  <span
                    className="h-6 w-1 shrink-0"
                    style={{ backgroundColor: category.color }}
                    aria-hidden="true"
                  />
                  <span className="flex-1">
                    <span className="block font-serif text-[15px] italic text-ink">{category.label}</span>
                    <span className="mt-0.5 block text-[9px] uppercase tracking-[0.18em] text-ink/45">
                      {category.key === 'Textiles'
                        ? 'Cloth & couture'
                        : category.key === 'Decorative'
                          ? 'Metal, wood & earth'
                          : 'Line, colour & form'}
                    </span>
                  </span>
                  <span className="text-[10px] tabular-nums text-ink/40">0{counts[category.key] || 0}</span>
                  {active ? (
                    <Check className="h-3.5 w-3.5 text-ink" strokeWidth={2} />
                  ) : (
                    <span className="w-3.5" />
                  )}
                </button>
              )
            })}
          </div>

          <div className="border-t border-ink/10 px-5 py-3.5">
            <p className="font-serif text-[11px] italic leading-relaxed text-ink/50">
              Six crafts. Three disciplines. One living tradition.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  )
}
