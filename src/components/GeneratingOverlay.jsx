export default function GeneratingOverlay({ show, label = 'Composing your brochure' }) {
  if (!show) return null
  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center bg-cream/90 px-6 backdrop-blur-sm"
      role="status"
      aria-live="assertive"
    >
      <div className="w-full max-w-sm text-center">
        <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
          <span className="absolute inset-0 animate-spin rounded-full border border-brand/30 border-t-brand [animation-duration:2.4s]" />
          <span className="absolute inset-3 rounded-full border border-dashed border-ink/15" />
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand font-serif text-[22px] italic text-cream">
            B
          </span>
        </div>
        <p className="mt-7 font-serif text-[26px] italic leading-tight text-ink">{label}</p>
        <p className="mx-auto mt-3 max-w-xs text-[10px] uppercase leading-relaxed tracking-[0.22em] text-ink/40">
          Gathering images · setting type · sealing the pages
        </p>
        <div className="mx-auto mt-6 h-px w-40 overflow-hidden bg-ink/10">
          <span className="block h-full w-1/3 animate-sweep bg-brand" />
        </div>
      </div>
    </div>
  )
}
