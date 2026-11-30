export default function Footer({ onHome, onOpenCredits, onReview, selectedCount, onFilter }) {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="pointer-events-none absolute inset-0 paper-texture opacity-20" />
      <div className="container-x relative pb-8 pt-14 sm:pt-20">
        <div className="grid gap-12 border-b border-cream/15 pb-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:pb-16">
          <div>
            <p className="eyebrow text-cream/40">Beyond the Crafts · Est. in the hand</p>
            <p className="mt-5 max-w-xl font-serif text-[clamp(2rem,4vw,3.2rem)] leading-[1.12] text-cream">
              Made by hand.
              <span className="block italic text-cream/55">Kept by you.</span>
            </p>
            <p className="mt-6 max-w-md font-sans text-[12.5px] leading-relaxed text-cream/45">
              A living catalogue for the artisans, vendors, and shop owners who carry India’s handmade
              traditions into new homes. Select a few crafts, tell us who you are, and leave with a
              print-ready brochure.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-2">
            <div>
              <p className="text-[8.5px] font-medium uppercase tracking-[0.26em] text-cream/35">Explore</p>
              <ul className="mt-4 space-y-2.5 text-[12.5px] text-cream/60">
                <li>
                  <button type="button" onClick={onHome} className="link-underline transition-colors hover:text-cream">
                    The catalogue
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onReview}
                    className="link-underline transition-colors hover:text-cream"
                  >
                    Your selection {selectedCount > 0 ? `(${selectedCount})` : ''}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCredits}
                    className="link-underline transition-colors hover:text-cream"
                  >
                    Image credits
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[8.5px] font-medium uppercase tracking-[0.26em] text-cream/35">Disciplines</p>
              <ul className="mt-4 space-y-2.5 text-[12.5px] text-cream/60">
                {[
                  ['Textiles', 'Textiles & clothing'],
                  ['Decorative', 'Decorative & models'],
                  ['Paintings', 'Paintings & sculptures'],
                ].map(([key, label]) => (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => onFilter(key)}
                      className="link-underline text-left transition-colors hover:text-cream"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 lg:col-span-2 lg:mt-2">
              <p className="text-[8.5px] font-medium uppercase tracking-[0.26em] text-cream/35">A note on the imagery</p>
              <p className="mt-3 max-w-sm font-serif text-[12px] italic leading-relaxed text-cream/40">
                Every photograph is a record of a real craft and, wherever possible, the hands that make it.
                Sources and licences are listed in our image credits.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[8px] uppercase tracking-[0.24em] text-cream/30">
            © {year} Beyond the Crafts · A concept catalogue
          </p>
          <p className="text-[8px] uppercase tracking-[0.24em] text-cream/30">
            Six crafts · Three disciplines · One hand
          </p>
        </div>
      </div>
    </footer>
  )
}
