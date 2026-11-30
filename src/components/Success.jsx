import { ArrowRight, Check, Download, FileText, Home } from 'lucide-react'
import Header from './Header'

export default function Success({
  selectedCount,
  vendor,
  pdfInfo,
  onHome,
  onDownloadAgain,
  downloadError,
}) {
  const preparedFor = vendor.name?.trim()
  const pages = pdfInfo?.pageCount || selectedCount + 2
  const fileName = pdfInfo?.fileName || 'beyond-the-crafts-brochure.pdf'

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Header onHome={onHome} step="06 / Ready" />

      <main className="container-x flex flex-1 items-center justify-center py-12 sm:py-16">
        <div className="w-full max-w-2xl animate-fadeUp">
          <div className="relative overflow-hidden border border-brand/55 bg-paper">
            <div className="h-1.5 w-full bg-brand" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-0 paper-texture opacity-40" aria-hidden="true" />

            <div className="relative px-5 py-10 text-center sm:px-12 sm:py-14">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-brand/30">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-cream shadow-[0_8px_24px_-8px_rgba(140,107,79,0.9)]">
                  <Check className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                </div>
              </div>

              <p className="mt-7 text-[8.5px] font-medium uppercase tracking-[0.3em] text-brand">
                Step 06 · Your brochure is ready
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.4rem,6vw,3.6rem)] font-normal leading-none tracking-[-0.015em] text-ink">
                PDF Downloaded
              </h1>
              <p className="mx-auto mt-5 max-w-md font-sans text-[12.5px] leading-relaxed text-ink/55">
                {selectedCount} {selectedCount === 1 ? 'craft' : 'crafts'} across {pages} pages, composed
                with their stories, origins, and category colours. A copy has been saved to your
                downloads.
              </p>

              <div className="mx-auto mt-7 flex max-w-md items-center justify-between gap-4 border border-ink/12 bg-cream px-4 py-3 text-left">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink/15 bg-paper">
                    <FileText className="h-4 w-4 text-brand" strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[10.5px] font-medium text-ink/70">{fileName}</p>
                    <p className="mt-0.5 text-[8px] uppercase tracking-[0.16em] text-ink/35">
                      A4 · {pages} pages · PDF
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-brand/30 px-2 py-1 text-[7.5px] uppercase tracking-[0.16em] text-brand">
                  Saved
                </span>
              </div>

              <dl className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden border border-ink/12 bg-ink/10 text-left sm:grid-cols-3">
                <div className="bg-cream px-4 py-3">
                  <dt className="text-[7.5px] uppercase tracking-[0.18em] text-ink/35">Crafts</dt>
                  <dd className="mt-1 font-serif text-[18px] text-ink">{String(selectedCount).padStart(2, '0')}</dd>
                </div>
                <div className="bg-cream px-4 py-3">
                  <dt className="text-[7.5px] uppercase tracking-[0.18em] text-ink/35">Pages</dt>
                  <dd className="mt-1 font-serif text-[18px] text-ink">{String(pages).padStart(2, '0')}</dd>
                </div>
                <div className="col-span-2 bg-cream px-4 py-3 sm:col-span-1">
                  <dt className="text-[7.5px] uppercase tracking-[0.18em] text-ink/35">Prepared for</dt>
                  <dd className="mt-1 break-words font-serif text-[18px] italic leading-snug text-ink">
                    {preparedFor || 'A discerning home'}
                  </dd>
                </div>
              </dl>

              {preparedFor || vendor.phone?.trim() || vendor.address?.trim() ? (
                <div className="mx-auto mt-6 max-w-md border-t border-ink/12 pt-5 text-left">
                  <p className="text-[7.5px] uppercase tracking-[0.2em] text-ink/35">Printed in the footer</p>
                  <p className="mt-2 font-serif text-[14px] leading-relaxed text-ink/70">
                    {[preparedFor, vendor.phone, vendor.address].filter(Boolean).join(' · ')}
                  </p>
                </div>
              ) : null}

              {downloadError ? (
                <p role="alert" className="mx-auto mt-5 max-w-md border border-red-900/25 bg-red-50 px-3 py-2 text-[11px] text-red-900">
                  {downloadError}
                </p>
              ) : null}

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button type="button" onClick={onDownloadAgain} className="btn-outline w-full sm:w-auto">
                  <Download className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  Download again
                </button>
                <button type="button" onClick={onHome} className="btn-brand w-full sm:w-auto">
                  <Home className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  Go back to home page
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                </button>
              </div>

              <p className="mt-6 font-serif text-[11px] italic text-ink/35">
                If the automatic download was blocked, use “Download again”.
              </p>
            </div>
          </div>

          <p className="mt-6 text-center text-[8.5px] uppercase tracking-[0.24em] text-ink/30">
            Beyond the Crafts · Living artifacts of India
          </p>
        </div>
      </main>
    </div>
  )
}
