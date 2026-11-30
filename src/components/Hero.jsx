import { ArrowRight, ArrowUpRight } from 'lucide-react'

export default function Hero({ selectedCount, onCreatePdf, onBrowse }) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src="/images/hero.jpg"
          alt="An atmospheric still life of Indian brassware, woven textiles and hand-painted craft"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/60 to-navy/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-navy/40" />
        <div className="pointer-events-none absolute inset-0 mix-blend-soft-light paper-texture opacity-40" />

        <div className="container-x relative flex min-h-[620px] flex-col justify-end pb-48 pt-20 sm:min-h-[660px] sm:justify-center sm:pb-32 sm:pt-24 lg:min-h-[720px]">
          <div className="max-w-3xl animate-fadeUp">
            <p className="eyebrow text-cream/60">India, collected · Vol. 01</p>
            <h1 className="mt-6 font-serif text-[clamp(3.2rem,8.6vw,7.2rem)] font-normal leading-[0.92] tracking-[-0.01em] text-cream sm:mt-8">
              Living <em className="font-normal italic">artifacts</em>
              <br />
              of India.
            </h1>
            <p className="mt-7 max-w-md font-serif text-[19px] italic leading-relaxed text-cream/75 sm:mt-8 sm:text-[22px]">
              Gather your crafts. Carry their stories.
            </p>

            <div className="mt-10 flex items-center gap-4 sm:mt-14">
              <span className="h-px w-10 bg-cream/35" aria-hidden="true" />
              <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-cream/50">
                Six crafts · Six regions · One hand
              </p>
            </div>
          </div>
        </div>

        <div className="container-x pointer-events-none absolute inset-x-0 bottom-5 sm:bottom-8">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={selectedCount > 0 ? onCreatePdf : onBrowse}
              className="pointer-events-auto group w-full max-w-[360px] border border-white/40 bg-cream p-5 text-left text-ink shadow-float transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_30px_70px_-20px_rgba(1,17,38,0.7)] sm:p-6"
            >
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-[8.5px] font-medium uppercase tracking-[0.28em] text-ink/45">
                    {selectedCount > 0 ? `${selectedCount} selected · ready` : 'Compile your own brochure'}
                  </p>
                  <p className="mt-2.5 font-serif text-[23px] leading-none tracking-tight sm:text-[26px]">
                    Create your PDF <span aria-hidden="true">→</span>
                  </p>
                  <p className="mt-2 font-serif text-[12.5px] italic text-ink/55">
                    Select the products you’d like to add
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-ink/12 pt-3.5">
                <span className="h-1 w-1 rounded-full bg-brand" aria-hidden="true" />
                <span className="text-[8.5px] uppercase tracking-[0.2em] text-ink/45">
                  A4 · print-ready · multi-page
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      <Ticker />
    </>
  )
}

function Ticker() {
  const items = [
    'Kashmir',
    'Bidar',
    'Puri',
    'Varanasi',
    'Bastar',
    'Mithila',
    'Handloom',
    'Lost-wax brass',
    'Mineral pigment',
  ]
  const Run = ({ hidden = false }) => (
    <div className="flex items-center gap-7 pr-7" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex items-center gap-7">
          <span className="font-serif text-[13px] italic tracking-wide text-ink/65">{item}</span>
          <span className="text-[9px] text-brand" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  )
  return (
    <div className="overflow-hidden border-b border-ink/10 bg-cream py-3.5">
      <div className="flex w-max animate-ticker motion-reduce:animate-none">
        <Run />
        <Run hidden />
      </div>
    </div>
  )
}

export function ActionBand({ selectedCount, onCreatePdf, onBrowse, disabled = false }) {
  return (
    <section className="relative overflow-hidden bg-brand text-cream">
      <div className="pointer-events-none absolute inset-0 paper-texture opacity-25" />
      <div className="container-x relative py-5 sm:py-6">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 sm:grid sm:grid-cols-3">
          <button
            type="button"
            onClick={onBrowse}
            className="group inline-flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.24em] text-cream/85 transition-colors hover:text-cream"
          >
            Products
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </button>

          <div className="hidden justify-center sm:flex">
            <p
              aria-live="polite"
              className={`font-serif text-[14px] italic transition-all duration-300 ${
                selectedCount > 0 ? 'text-cream' : 'text-cream/55'
              }`}
            >
              {selectedCount > 0
                ? `(${selectedCount} Selected)`
                : 'No crafts selected yet'}
            </p>
          </div>

          <div className="ml-auto flex items-center gap-4">
            <span className="hidden text-right text-[8.5px] uppercase leading-[1.6] tracking-[0.18em] text-cream/50 lg:block">
              Craft your
              <br />
              own brochure
            </span>
            <button
              type="button"
              onClick={onCreatePdf}
              disabled={disabled || selectedCount === 0}
              aria-disabled={disabled || selectedCount === 0}
              title={selectedCount === 0 ? 'Select at least one craft to continue' : undefined}
              className="inline-flex items-center gap-2.5 border border-cream/80 bg-cream px-5 py-3 text-[9.5px] font-medium uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:bg-ink hover:text-cream disabled:border-cream/25 disabled:bg-transparent disabled:text-cream/45 sm:px-6 sm:py-3.5 sm:text-[10px]"
            >
              Create your PDF
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="mt-3 text-[9px] uppercase tracking-[0.2em] text-cream/45 sm:hidden">
          {selectedCount > 0 ? `(${selectedCount} Selected)` : 'Select a craft to begin'}
        </p>
      </div>
    </section>
  )
}
