import { useState } from 'react'
import Header from './Header'
import Hero, { ActionBand } from './Hero'
import FilterMenu from './FilterMenu'
import Catalog from './Catalog'
import Footer from './Footer'

export default function Home({
  selected,
  selectedCount,
  filter,
  onFilter,
  onToggle,
  onOpenDetail,
  onReview,
  onHome,
  onOpenCredits,
}) {
  const [filtersOpen, setFiltersOpen] = useState(false)

  const scrollToCollection = () => {
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header
        onHome={onHome}
        right={
          <>
            {selectedCount > 0 ? (
              <button
                type="button"
                onClick={onReview}
                className="hidden items-center gap-2 sm:inline-flex"
                aria-label={`Review ${selectedCount} selected crafts`}
              >
                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-ink px-1.5 text-[9px] font-medium tabular-nums text-cream">
                  {selectedCount}
                </span>
                <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-ink/55">selected</span>
              </button>
            ) : null}
            <FilterMenu
              open={filtersOpen}
              onToggle={() => setFiltersOpen((open) => !open)}
              onClose={() => setFiltersOpen(false)}
              value={filter}
              onChange={(next) => {
                onFilter(next)
                setFiltersOpen(false)
              }}
            />
          </>
        }
      />

      <main>
        <Hero
          selectedCount={selectedCount}
          onCreatePdf={onReview}
          onBrowse={scrollToCollection}
        />

        <ActionBand
          selectedCount={selectedCount}
          onBrowse={scrollToCollection}
          onCreatePdf={onReview}
          disabled={selectedCount === 0}
        />

        <Catalog
          filter={filter}
          onFilterChange={onFilter}
          selected={selected}
          onToggle={onToggle}
          onOpen={onOpenDetail}
        />

        <section className="border-t border-ink/10 bg-paper py-14 sm:py-20">
          <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
            <div>
              <p className="eyebrow text-ink/40">The brochure</p>
              <h2 className="mt-4 font-serif text-[clamp(1.9rem,3.4vw,2.7rem)] leading-[1.08] text-ink">
                Your shop,
                <span className="block italic text-ink/50">bound like a book.</span>
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                ['01', 'Choose your crafts', 'Tick any combination from the six-piece collection. Your edit stays with you as you move through the pages.'],
                ['02', 'Add your imprint', 'Optionally add a name, phone number, or store address. Only what you enter appears in the brochure.'],
                ['03', 'Download the PDF', 'A print-ready A4 brochure is composed in your browser — images, stories, category colours, and all.'],
              ].map(([number, title, copy]) => (
                <div key={number} className="border-t border-ink/15 pt-4">
                  <span className="font-serif text-[12px] italic text-brand">{number}</span>
                  <h3 className="mt-2 font-serif text-[18px] text-ink">{title}</h3>
                  <p className="mt-2 font-sans text-[11.5px] leading-relaxed text-ink/50">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer
        onHome={onHome}
        onOpenCredits={onOpenCredits}
        onReview={selectedCount > 0 ? onReview : scrollToCollection}
        selectedCount={selectedCount}
        onFilter={(key) => {
          onFilter(key)
          scrollToCollection()
        }}
      />
    </div>
  )
}
