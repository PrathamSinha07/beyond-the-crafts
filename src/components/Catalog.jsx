import { X } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../data/products'
import ProductCard from './ProductCard'

export default function Catalog({ filter, onFilterChange, selected, onToggle, onOpen }) {
  const visible = filter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)
  const activeCategory = CATEGORIES.find((c) => c.key === filter)

  return (
    <section id="collection" className="scroll-mt-24 bg-cream py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-7 border-b border-ink/15 pb-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3 text-ink/45">
              <span className="h-px w-6 bg-brand" aria-hidden="true" />
              The collection
            </p>
            <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.35rem)] font-normal leading-[1.05] tracking-[-0.01em] text-ink">
              Six crafts. Six horizons.
              <span className="mt-1 block font-serif italic text-ink/55">Choose what travels with you.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-end">
            <p className="max-w-sm font-sans text-[12.5px] leading-relaxed text-ink/55 lg:text-right">
              Each piece begins in a village workshop and passes through more than one pair of hands.
              Tick the crafts you want to carry into your brochure.
            </p>
            <div className="flex items-center gap-3">
              {activeCategory ? (
                <span
                  className="inline-flex items-center gap-2 border bg-cream px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-ink/75"
                  style={{ borderColor: `${activeCategory.color}66` }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: activeCategory.color }}
                    aria-hidden="true"
                  />
                  {activeCategory.label}
                  <button
                    type="button"
                    onClick={() => onFilterChange('All')}
                    className="ml-0.5 text-ink/40 transition-colors hover:text-ink"
                    aria-label="Clear category filter"
                  >
                    <X className="h-3 w-3" strokeWidth={2} />
                  </button>
                </span>
              ) : null}
              <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-ink/40">
                {String(visible.length).padStart(2, '0')} {visible.length === 1 ? 'craft' : 'crafts'}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:mt-12 lg:grid-cols-3 lg:gap-8">
          {visible.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={PRODUCTS.findIndex((p) => p.id === product.id)}
              selected={selected.includes(product.id)}
              onToggle={onToggle}
              onOpen={() => onOpen(product.id)}
            />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ink/15 pt-6 sm:flex-row sm:items-center">
          <p className="font-serif text-[13.5px] italic text-ink/50">
            “The hand remembers what the machine forgets.”
          </p>
          <p className="text-[9px] uppercase tracking-[0.22em] text-ink/35">
            Curated from six living traditions
          </p>
        </div>
      </div>
    </section>
  )
}
