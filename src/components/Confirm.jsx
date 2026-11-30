import { ArrowRight, Check, MapPin, Phone, User, FileText } from 'lucide-react'
import Header from './Header'
import { PRODUCTS, categoryFor } from '../data/products'

const FIELDS = [
  {
    key: 'name',
    label: 'Name',
    icon: User,
    hint: 'Your name or the name of your shop',
    prompt: 'Add your name',
  },
  {
    key: 'phone',
    label: 'Phone number',
    icon: Phone,
    hint: 'A number customers can reach you on',
    prompt: 'Add a phone number',
  },
  {
    key: 'address',
    label: 'Address',
    icon: MapPin,
    hint: 'Your store or workshop address',
    prompt: 'Add your address',
  },
]

export default function Confirm({
  selected,
  selectedCount,
  vendor,
  onHome,
  onBack,
  onPickField,
  onCreate,
  onSkip,
  generationError,
}) {
  const products = PRODUCTS.filter((product) => selected.includes(product.id))
  const filledCount = FIELDS.filter((field) => vendor[field.key]?.trim()).length

  return (
    <div className="min-h-screen bg-cream">
      <Header onHome={onHome} onBack={onBack} backLabel="Your edit" step="04 / Personalise" />

      <main className="container-x max-w-5xl pb-20 pt-10 sm:pt-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-3 text-ink/45">
              <span className="h-px w-6 bg-brand" aria-hidden="true" />
              Step 04 · Almost there
            </p>
            <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.8rem)] font-normal leading-[1.03] tracking-[-0.015em] text-ink">
              Creating PDF for{' '}
              <span className="italic text-brand">
                {selectedCount} {selectedCount === 1 ? 'product' : 'products'}
              </span>
            </h1>
            <p className="mt-4 max-w-xl font-sans text-[12.5px] leading-relaxed text-ink/50">
              Your crafts are gathered. Before the pages are composed, you may add a name, phone
              number, or address — a signature on the closing page of your brochure.
            </p>
          </div>
          <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-full border border-brand/40 font-serif text-[13px] italic text-brand sm:flex">
            {String(selectedCount).padStart(2, '0')}
          </div>
        </div>

        <section className="mt-10" aria-labelledby="selection-summary-title">
          <div className="flex items-center justify-between gap-4">
            <h2 id="selection-summary-title" className="text-[9px] font-medium uppercase tracking-[0.24em] text-ink/45">
              In this brochure
            </h2>
            <p className="text-[8.5px] uppercase tracking-[0.2em] text-ink/30">A4 · portrait</p>
          </div>

          <div className="no-scrollbar -mx-5 mt-4 flex gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
            {products.map((product) => {
              const category = categoryFor(product.category)
              return (
                <article
                  key={product.id}
                  className="flex w-[190px] shrink-0 overflow-hidden border border-ink/12 bg-paper sm:w-[200px]"
                >
                  <span className="w-1.5 shrink-0" style={{ backgroundColor: product.accentColor }} aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <img
                      src={product.mainImage}
                      alt=""
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="bg-brand px-3 py-3">
                      <h3 className="truncate font-serif text-[15px] italic text-cream">{product.name}</h3>
                      <p className="mt-0.5 truncate font-serif text-[10px] italic text-cream/60">{product.origin}</p>
                      <p className="mt-2 text-[7px] uppercase tracking-[0.18em] text-cream/55">
                        {category.short}
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section
          className="mt-10 border border-ink/15 bg-paper p-5 sm:mt-12 sm:p-8"
          aria-labelledby="vendor-options-title"
        >
          <div className="flex flex-col gap-2 border-b border-ink/12 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-brand">Your imprint</p>
              <h2 id="vendor-options-title" className="mt-2 font-serif text-[24px] leading-tight text-ink sm:text-[27px]">
                Do you want to add any other details?
              </h2>
            </div>
            <p className="max-w-[260px] font-serif text-[11.5px] italic leading-relaxed text-ink/45 sm:text-right">
              Optional. Only what you enter will appear on the closing page.
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {FIELDS.map((field) => {
              const Icon = field.icon
              const value = vendor[field.key]?.trim()
              const isFilled = Boolean(value)
              return (
                <button
                  key={field.key}
                  type="button"
                  onClick={() => onPickField(field.key)}
                  className={`group flex flex-col items-start border p-4 text-left transition-all duration-300 sm:p-5 ${
                    isFilled
                      ? 'border-brand bg-cream'
                      : 'border-ink/20 bg-transparent hover:-translate-y-0.5 hover:border-brand hover:bg-cream'
                  }`}
                >
                  <span className="flex w-full items-start justify-between gap-2">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                        isFilled
                          ? 'border-brand bg-brand text-cream'
                          : 'border-ink/20 text-ink/55 group-hover:border-brand group-hover:text-brand'
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    {isFilled ? (
                      <Check className="h-4 w-4 text-brand" strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <span className="font-serif text-[18px] leading-none text-ink/30 transition-colors group-hover:text-brand">
                        +
                      </span>
                    )}
                  </span>
                  <span className="mt-4 font-serif text-[19px] text-ink">{field.label}</span>
                  <span className={`mt-1 w-full truncate text-[11px] ${isFilled ? 'text-ink/70' : 'text-ink/40'}`}>
                    {isFilled ? value : field.hint}
                  </span>
                  <span className="mt-4 text-[8px] uppercase tracking-[0.2em] text-brand/70 opacity-0 transition-opacity group-hover:opacity-100">
                    {isFilled ? 'Edit detail' : 'Add detail'} →
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-ink/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10.5px] leading-relaxed text-ink/45">
                {filledCount > 0
                  ? `${filledCount} of 3 details added. They will be printed in your brochure.`
                  : 'No details added yet — your brochure will still be complete.'}
              </p>
              {generationError ? (
                <p role="alert" className="mt-3 border border-red-900/25 bg-red-50 px-3 py-2 text-[10.5px] leading-relaxed text-red-900">
                  {generationError}
                </p>
              ) : null}
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onSkip}
                className="font-serif text-[12px] italic text-ink/50 underline-offset-4 transition-colors hover:text-ink hover:underline"
              >
                Skip &amp; create PDF
              </button>
              <button type="button" onClick={onCreate} className="btn-brand">
                <FileText className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Create PDF
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <div className="mt-8 flex items-center gap-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-ink/20 text-[9px] text-ink/50">
            i
          </span>
          <p className="font-serif text-[12px] italic text-ink/45">
            The PDF is composed in your browser. Nothing you type leaves this device.
          </p>
        </div>
      </main>
    </div>
  )
}
