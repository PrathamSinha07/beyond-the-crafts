import { ArrowUpRight } from 'lucide-react'
import { categoryFor } from '../data/products'
import SelectBox from './SelectBox'

export default function ProductCard({ product, selected, onToggle, onOpen, index = 0 }) {
  const category = categoryFor(product.category)
  const number = String(index + 1).padStart(2, '0')

  return (
    <article className="group relative flex overflow-hidden border border-ink/12 bg-paper shadow-[0_1px_0_rgba(29,38,37,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
      <span
        className="w-2 shrink-0 sm:w-[9px]"
        style={{ backgroundColor: product.accentColor }}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onOpen}
        className="block min-w-0 flex-1 text-left"
        aria-label={`View ${product.name}, ${product.origin}`}
      >
        <div className="relative overflow-hidden bg-[#e6ded1]">
          <img
            src={product.mainImage}
            alt={`${product.name} — ${product.shortDescription}`}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.045]"
            onError={(event) => {
              event.currentTarget.style.opacity = '0'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/0 to-ink/0 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

          <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 bg-cream/95 px-2.5 py-1.5 backdrop-blur-sm sm:left-4 sm:top-4">
            <span
              className="h-1.5 w-1.5"
              style={{ backgroundColor: product.accentColor }}
              aria-hidden="true"
            />
            <span className="text-[7.5px] font-medium uppercase tracking-[0.22em] text-ink/80">
              {category.short}
            </span>
          </span>

          <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between sm:inset-x-4 sm:bottom-4">
            <span className="font-serif text-[12px] italic text-cream/90">No. {number}</span>
            <span className="flex translate-y-1 items-center gap-1.5 text-[8.5px] font-medium uppercase tracking-[0.2em] text-cream/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-cream/90">
              View the craft
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="bg-brand px-4 py-5 text-center transition-colors duration-300 group-hover:bg-branddark sm:px-5 sm:py-6">
          <h3 className="font-serif text-[21px] italic leading-tight text-cream sm:text-[23px]">
            {product.name}
          </h3>
          <span className="mx-auto mt-2.5 block h-px w-5 bg-cream/30" aria-hidden="true" />
          <p className="mt-2.5 font-serif text-[11.5px] italic tracking-wide text-cream/70 sm:text-[12px]">
            {product.origin}
          </p>
        </div>
      </button>

      <SelectBox
        checked={selected}
        onChange={() => onToggle(product.id)}
        label={`${selected ? 'Remove' : 'Select'} ${product.name} for your PDF`}
        className="absolute right-3.5 top-3.5 z-10 sm:right-4 sm:top-4"
      />
    </article>
  )
}
