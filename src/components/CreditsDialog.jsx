import { ExternalLink, X } from 'lucide-react'
import useDialog from '../hooks/useDialog'
import { HERO_CREDIT, PRODUCT_CREDITS } from '../data/credits'

const LABELS = {
  pashmina: 'Pashmina · Kashmir, Ladakh',
  bidriware: 'Bidriware · Bidar, Karnataka',
  pattachitra: 'Pattachitra · Puri, Odisha',
  banarasi: 'Banarasi Silk · Varanasi',
  dhokra: 'Dhokra Brass Craft · Bastar',
  madhubani: 'Madhubani Painting · Mithila',
}

export default function CreditsDialog({ open, onClose }) {
  const ref = useDialog(open, onClose)
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[110] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="credits-title"
        className="max-h-[88vh] w-full max-w-2xl animate-scaleIn overflow-y-auto border border-brand/40 bg-cream"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-ink/12 bg-cream/95 px-5 py-4 backdrop-blur-md sm:px-7 sm:py-5">
          <div>
            <p className="eyebrow text-brand">Colophon</p>
            <h2 id="credits-title" className="mt-1.5 font-serif text-[24px] leading-tight text-ink">
              Image credits
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-autofocus
            aria-label="Close image credits"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink/60 transition-colors hover:border-ink hover:bg-ink hover:text-cream"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="px-5 py-5 sm:px-7 sm:py-6">
          <p className="font-serif text-[13px] italic leading-relaxed text-ink/55">
            This is a concept catalogue. Every photograph comes from Wikimedia Commons and is used
            under the licence noted beside it. Images have been cropped, resized, and re-compressed
            for the web and for the generated brochure.
          </p>

          <div className="mt-5 flex items-center gap-3 border border-ink/12 bg-paper p-3">
            <img src={HERO_CREDIT.src} alt="" className="h-14 w-20 shrink-0 object-cover" />
            <div className="min-w-0">
              <p className="text-[8px] uppercase tracking-[0.2em] text-brand">Cover image</p>
              <p className="mt-1 truncate text-[11.5px] text-ink/70">{HERO_CREDIT.title}</p>
              <CreditLine credit={HERO_CREDIT} />
            </div>
          </div>

          <div className="mt-7 space-y-7">
            {Object.entries(PRODUCT_CREDITS).map(([slug, credits]) => (
              <div key={slug}>
                <p className="text-[8.5px] font-medium uppercase tracking-[0.24em] text-ink/40">
                  {LABELS[slug] || slug}
                </p>
                <ul className="mt-3 divide-y divide-ink/10 border-t border-ink/10">
                  {credits.map((credit) => (
                    <li key={credit.src} className="flex items-center gap-3 py-2.5">
                      <img src={credit.src} alt="" className="h-11 w-11 shrink-0 object-cover" loading="lazy" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11.5px] text-ink/75">{credit.title}</p>
                        <CreditLine credit={credit} />
                      </div>
                      <a
                        href={credit.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 p-1.5 text-ink/30 transition-colors hover:text-ink"
                        aria-label={`View source for ${credit.title} on Wikimedia Commons`}
                      >
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-7 border-t border-ink/12 pt-4 text-[9px] uppercase leading-relaxed tracking-[0.16em] text-ink/30">
            All images via Wikimedia Commons. Product copy is editorial and written for this concept.
          </p>
        </div>
      </div>
    </div>
  )
}

function CreditLine({ credit }) {
  return (
    <p className="mt-0.5 text-[9px] text-ink/40">
      {credit.author} · {credit.license} · Wikimedia Commons
    </p>
  )
}
