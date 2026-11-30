import { Check } from 'lucide-react'

/**
 * A crisp, accessible checkbox square. Rendered as a button with role="checkbox"
 * so it can live as a sibling to a large card link without nesting interactive elements.
 */
export default function SelectBox({
  checked,
  onChange,
  label,
  className = '',
  size = 'md',
  tone = 'light',
}) {
  const dimensions = size === 'sm' ? 'h-5 w-5' : 'h-6 w-6'
  const icon = size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'
  const base =
    tone === 'hero'
      ? 'border-cream/60 bg-cream/10 text-cream hover:bg-cream/25'
      : 'border-white/70 bg-white/95 text-ink shadow-[0_1px_8px_rgba(29,38,37,0.22)] hover:bg-white'

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation()
        onChange(!checked)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') event.stopPropagation()
      }}
      className={`inline-flex shrink-0 items-center justify-center border transition-all duration-200 ${
        checked
          ? 'border-white/80 bg-cream/95 text-ink shadow-[0_1px_8px_rgba(29,38,37,0.22)]'
          : base
      } ${dimensions} ${className}`}
    >
      <Check
        className={`${icon} transition-all duration-200 ${
          checked ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
        strokeWidth={3}
        aria-hidden="true"
      />
    </button>
  )
}
