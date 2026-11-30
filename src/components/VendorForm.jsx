import { useEffect, useRef, useState } from 'react'
import { Check, FileDown, MapPin, Phone, User } from 'lucide-react'
import Header from './Header'

const FIELDS = [
  {
    key: 'name',
    label: 'Name',
    tab: 'Name',
    icon: User,
    placeholder: 'e.g. Meera Sharma · Meera’s Craft House',
    aria: 'Full name or business name',
  },
  {
    key: 'phone',
    label: 'Phone number',
    tab: 'Phone number',
    icon: Phone,
    placeholder: 'e.g. +91 98765 43210',
    aria: 'Phone number',
    type: 'tel',
  },
  {
    key: 'address',
    label: 'Store address',
    tab: 'Address',
    icon: MapPin,
    placeholder: 'e.g. 14, Craft Lane, Jaipur, Rajasthan 302001',
    aria: 'Store address',
    multiline: true,
  },
]

export default function VendorForm({
  selectedCount,
  products,
  vendor,
  activeField,
  onActiveField,
  onVendorChange,
  onHome,
  onBack,
  onCreate,
  onSkip,
  generationError,
}) {
  const [error, setError] = useState('')
  const refs = useRef({})

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const element = refs.current[activeField]
      if (element) {
        element.focus({ preventScroll: true })
        element.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 80)
    return () => window.clearTimeout(timer)
  }, [activeField])

  const setField = (key, value) => {
    onVendorChange({ ...vendor, [key]: value })
    if (error) setError('')
  }

  const submit = (event) => {
    event.preventDefault()
    const digits = vendor.phone.replace(/\D/g, '')
    if (vendor.phone.trim() && digits.length < 7) {
      setError('Please enter a complete phone number, or leave the field empty.')
      refs.current.phone?.focus()
      return
    }
    onCreate()
  }

  const active = FIELDS.find((field) => field.key === activeField) || FIELDS[0]

  return (
    <div className="min-h-screen bg-cream">
      <Header onHome={onHome} onBack={onBack} backLabel="Personalise" step="05 / Your imprint" />

      <main className="container-x max-w-5xl pb-20 pt-10 sm:pt-14">
        <div className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-ink/45">
            <span className="h-px w-6 bg-brand" aria-hidden="true" />
            Step 05 · Your imprint
          </p>
          <h1 className="mt-4 text-[clamp(2.3rem,5vw,3.8rem)] font-normal leading-[1.02] tracking-[-0.015em] text-ink">
            Add your details,
            <span className="block italic text-ink/50">then bind the book.</span>
          </h1>
          <p className="mt-4 font-sans text-[12.5px] leading-relaxed text-ink/50">
            Choose a detail to edit, or fill all three. These lines will sit on the closing page of
            your PDF — nothing is sent anywhere.
          </p>
        </div>

        <div className="mt-9 grid overflow-hidden border border-ink/15 bg-paper lg:grid-cols-[290px_1fr]">
          <aside className="border-b border-ink/12 bg-cream/60 p-5 sm:p-7 lg:border-b-0 lg:border-r">
            <p className="text-[8.5px] font-medium uppercase tracking-[0.24em] text-ink/40">
              Details to print
            </p>

            <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar lg:flex-col" role="tablist" aria-label="Vendor detail fields">
              {FIELDS.map((field, index) => {
                const Icon = field.icon
                const isActive = field.key === activeField
                const filled = Boolean(vendor[field.key]?.trim())
                return (
                  <button
                    key={field.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onActiveField(field.key)}
                    className={`flex shrink-0 items-center gap-3 border px-3.5 py-3 text-left transition-colors lg:w-full ${
                      isActive
                        ? 'border-brand bg-brand text-cream'
                        : 'border-ink/15 text-ink/65 hover:border-brand/60 hover:bg-cream'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[9px] uppercase tracking-[0.18em]">{field.tab}</span>
                      <span
                        className={`mt-0.5 hidden truncate text-[10px] lg:block ${
                          isActive ? 'text-cream/60' : 'text-ink/35'
                        }`}
                      >
                        {vendor[field.key]?.trim() || (index === 0 ? 'Optional' : 'Optional')}
                      </span>
                    </span>
                    {filled ? <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} /> : null}
                  </button>
                )
              })}
            </div>

            <div className="mt-7 hidden border-t border-ink/10 pt-5 lg:block">
              <p className="text-[8.5px] font-medium uppercase tracking-[0.24em] text-ink/35">
                In this brochure
              </p>
              <p className="mt-2 font-serif text-[13px] italic leading-relaxed text-ink/55">
                {selectedCount} {selectedCount === 1 ? 'craft' : 'crafts'} —{' '}
                {products.map((product) => product.name).join(', ')}.
              </p>
              <p className="mt-4 font-serif text-[11.5px] italic leading-relaxed text-ink/35">
                “Every object here was shaped by a hand that learned the craft from another.”
              </p>
            </div>
          </aside>

          <form onSubmit={submit} className="p-5 sm:p-8 lg:p-10" noValidate>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-brand/40 text-brand">
                {active.key === 'name' ? (
                  <User className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                ) : active.key === 'phone' ? (
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                )}
              </span>
              <span className="tag border-brand/35 text-brand">{active.label}</span>
              <span className="ml-auto text-[8.5px] uppercase tracking-[0.18em] text-ink/30">Optional</span>
            </div>

            <div className="mt-7 space-y-6">
              {FIELDS.map((field) => {
                const isActive = activeField === field.key
                const id = `vendor-${field.key}`
                const value = vendor[field.key]
                return (
                  <div key={field.key}>
                    <div className="mb-2 flex items-baseline justify-between gap-4">
                      <label
                        htmlFor={id}
                        className={`text-[9px] font-medium uppercase tracking-[0.22em] transition-colors ${
                          isActive ? 'text-ink' : 'text-ink/45'
                        }`}
                      >
                        {field.key === 'name'
                          ? 'Enter your name'
                          : field.key === 'phone'
                            ? 'Enter phone number'
                            : 'Enter store address'}
                      </label>
                      <span className="text-[8px] uppercase tracking-[0.16em] text-ink/25">
                        {String(FIELDS.findIndex((f) => f.key === field.key) + 1).padStart(2, '0')}
                      </span>
                    </div>
                    {field.multiline ? (
                      <textarea
                        id={id}
                        ref={(node) => {
                          refs.current[field.key] = node
                        }}
                        rows={3}
                        maxLength={400}
                        value={value}
                        placeholder={field.placeholder}
                        onFocus={() => onActiveField(field.key)}
                        onChange={(event) => setField(field.key, event.target.value)}
                        className={`field resize-none ${
                          isActive ? 'border-brand bg-white' : 'border-brand/30'
                        }`}
                      />
                    ) : (
                      <input
                        id={id}
                        ref={(node) => {
                          refs.current[field.key] = node
                        }}
                        type={field.type || 'text'}
                        inputMode={field.key === 'phone' ? 'tel' : undefined}
                        maxLength={field.key === 'phone' ? 30 : 80}
                        value={value}
                        aria-invalid={field.key === 'phone' && Boolean(error)}
                        placeholder={field.placeholder}
                        onFocus={() => onActiveField(field.key)}
                        onChange={(event) => setField(field.key, event.target.value)}
                        className={`field ${isActive ? 'border-brand bg-white' : 'border-brand/30'}`}
                      />
                    )}
                    {field.key === 'phone' && error ? (
                      <p role="alert" className="mt-2 text-[10.5px] text-red-800">
                        {error}
                      </p>
                    ) : null}
                  </div>
                )
              })}
            </div>

            {generationError ? (
              <p role="alert" className="mt-6 border border-red-900/25 bg-red-50 px-4 py-3 text-[11.5px] leading-relaxed text-red-900">
                {generationError}
              </p>
            ) : null}

            <div className="mt-8 border-t border-ink/12 pt-6">
              <button type="submit" className="btn-brand w-full py-4 sm:w-auto sm:min-w-[240px]">
                <FileDown className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Create PDF
              </button>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[9px] uppercase tracking-[0.18em] text-ink/30">
                  A4 · print-ready · generated in-browser
                </p>
                <button
                  type="button"
                  onClick={onSkip}
                  className="self-start font-serif text-[12px] italic text-ink/50 underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  Skip details &amp; create PDF
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
