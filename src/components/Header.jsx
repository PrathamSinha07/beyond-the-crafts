import { ArrowLeft } from 'lucide-react'

export function Wordmark({ onClick, compact = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group -m-2 flex flex-col items-start p-2 text-left"
      aria-label="Beyond the Crafts — go to catalogue"
    >
      <span
        className={`font-serif font-medium uppercase leading-none tracking-[0.14em] text-ink transition-opacity group-hover:opacity-70 ${
          compact ? 'text-[13px] sm:text-[15px]' : 'text-[14px] sm:text-[17px]'
        }`}
      >
        Beyond the Crafts
      </span>
      <span className="mt-1.5 text-[7px] font-medium uppercase tracking-[0.42em] text-ink/50 sm:text-[7.5px]">
        A handmade atlas · India
      </span>
    </button>
  )
}

export default function Header({
  onHome,
  backLabel,
  onBack,
  right,
  step,
  className = '',
}) {
  return (
    <header
      className={`sticky top-0 z-50 border-b border-ink/10 bg-cream/95 backdrop-blur-md ${className}`}
    >
      <div className="container-x flex h-[70px] items-center justify-between gap-4 sm:h-[76px]">
        <Wordmark onClick={onHome} />
        <div className="flex items-center gap-2 sm:gap-5">
          {right}
          {step ? (
            <span className="hidden text-[9px] font-medium uppercase tracking-[0.28em] text-ink/45 lg:inline">
              {step}
            </span>
          ) : null}
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 border border-ink/20 px-3.5 py-2.5 text-[9px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream sm:px-4 sm:text-[10px]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>{backLabel || 'Back'}</span>
            </button>
          ) : null}
        </div>
      </div>
    </header>
  )
}
