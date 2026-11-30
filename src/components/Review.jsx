import { ArrowRight, BookOpen, Plus } from 'lucide-react'
import Header from './Header'
import ProductCard from './ProductCard'
import { PRODUCTS } from '../data/products'

export default function Review({ selected, selectedCount, onToggle, onOpen, onHome, onBack, onCreate, onAddMore }) {
  const products = PRODUCTS.filter((product) => selected.includes(product.id))

  return (
    <div className="min-h-screen bg-cream pb-28">
      <Header onHome={onHome} onBack={onBack} backLabel="Catalogue" step="03 / Review" />

      <main className="container-x pb-16 pt-10 sm:pt-14">
        <div className="flex flex-col gap-6 border-b border-ink/15 pb-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow flex items-center gap-3 text-ink/45">
              <span className="h-px w-6 bg-brand" aria-hidden="true" />
              Step 03 · Your edit
            </p>
            <h1 className="mt-4 text-[clamp(2.2rem,5vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em] text-ink">
              These are the selected
              <br className="hidden sm:block" /> products <em className="italic text-ink/55">for PDF</em>
            </h1>
            <p className="mt-4 max-w-lg font-sans text-[12.5px] leading-relaxed text-ink/50">
              Uncheck any craft to remove it from your brochure. Your edit is remembered as you move
              between steps.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <div className="text-right">
              <p className="font-serif text-[30px] leading-none text-ink">
                {String(selectedCount).padStart(2, '0')}
                <span className="text-[16px] text-ink/35"> / 06</span>
              </p>
              <p className="mt-1.5 text-[8.5px] uppercase tracking-[0.22em] text-ink/40">
                {selectedCount === 1 ? 'Craft selected' : 'Crafts selected'}
              </p>
            </div>
            <button
              type="button"
              onClick={onAddMore}
              className="inline-flex items-center gap-2 border border-ink/25 px-4 py-3 text-[9px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              Add more
            </button>
          </div>
        </div>

        {products.length > 0 ? (
          <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:mt-12 lg:grid-cols-3 lg:gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                index={PRODUCTS.findIndex((p) => p.id === product.id)}
                selected
                onToggle={onToggle}
                onOpen={() => onOpen(product.id)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 flex flex-col items-center border border-dashed border-ink/25 bg-paper px-6 py-20 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/20">
              <BookOpen className="h-6 w-6 text-ink/40" strokeWidth={1.3} aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-serif text-[26px] italic text-ink">Your edit is empty.</h2>
            <p className="mt-2 max-w-sm font-sans text-[12.5px] leading-relaxed text-ink/50">
              Choose at least one craft from the collection to begin composing your brochure.
            </p>
            <button type="button" onClick={onAddMore} className="btn-dark mt-7">
              Browse the collection
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-3 border-t border-ink/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-[13px] italic text-ink/45">
            A4 · Multi-page · Images, stories, and your details
          </p>
          <button
            type="button"
            onClick={onAddMore}
            className="group inline-flex items-center gap-2 self-start text-[9px] font-medium uppercase tracking-[0.2em] text-ink/50 transition-colors hover:text-ink sm:self-auto"
          >
            Keep browsing
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.6} />
          </button>
        </div>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream/15 bg-brand text-cream">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-4 sm:py-5">
          <div className="flex items-center gap-4">
            <p className="font-serif text-[16px] italic">
              {selectedCount > 0 ? `${selectedCount} ${selectedCount === 1 ? 'craft' : 'crafts'} in your edit` : 'No crafts selected'}
            </p>
            <span className="hidden h-5 w-px bg-cream/25 sm:block" aria-hidden="true" />
            <p className="hidden text-[8.5px] uppercase tracking-[0.2em] text-cream/50 sm:block">
              Ready to compose
            </p>
          </div>
          <button
            type="button"
            onClick={onCreate}
            disabled={selectedCount === 0}
            className="inline-flex items-center gap-2.5 border border-cream bg-cream px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-cream disabled:cursor-not-allowed disabled:border-cream/25 disabled:bg-transparent disabled:text-cream/40"
          >
            Create PDF
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
