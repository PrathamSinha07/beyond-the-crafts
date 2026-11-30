import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react'
import { categoryFor, PRODUCTS } from '../data/products'
import useDialog from '../hooks/useDialog'

const STORY_SECTIONS = [
  { key: 'origin', label: 'Origin & lineage', index: '01' },
  { key: 'craftsmanship', label: 'The making', index: '02' },
  { key: 'materials', label: 'Materials & palette', index: '03' },
  { key: 'care', label: 'Care & authenticity', index: '04' },
]

export default function ProductDetail({
  product,
  selected,
  selectedCount,
  onToggle,
  onClose,
  onOpenReview,
  onNavigateProduct,
}) {
  const [activeImage, setActiveImage] = useState(0)
  const dialogRef = useDialog(true, onClose)

  const category = categoryFor(product.category)
  const images = product.galleryImages?.length ? product.galleryImages : [product.mainImage]
  const index = PRODUCTS.findIndex((p) => p.id === product.id)
  const previous = PRODUCTS[(index - 1 + PRODUCTS.length) % PRODUCTS.length]
  const next = PRODUCTS[(index + 1) % PRODUCTS.length]

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight') setActiveImage((i) => (i + 1) % images.length)
      if (event.key === 'ArrowLeft') setActiveImage((i) => (i - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [images.length])

  return (
    <div
      className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain bg-cream"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      ref={dialogRef}
    >
      <div className="sticky top-0 z-30 border-b border-ink/10 bg-cream/95 backdrop-blur-md">
        <div className="container-x flex h-[64px] items-center justify-between gap-4 sm:h-[72px]">
          <div className="flex items-center gap-4">
            <p className="text-[9px] font-medium uppercase tracking-[0.26em] text-ink/40">
              Catalogue <span className="mx-2 text-ink/25">/</span>
              <span className="text-ink/70">No. {String(index + 1).padStart(2, '0')}</span>
            </p>
            <span
              className="hidden h-4 w-px sm:block"
              style={{ backgroundColor: `${product.accentColor}55` }}
              aria-hidden="true"
            />
            <p className="hidden font-serif text-[13px] italic text-ink/55 sm:block">{product.name}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            data-autofocus
            aria-label="Close product details"
            className="group inline-flex items-center gap-2.5 py-2 text-[9px] font-medium uppercase tracking-[0.2em] text-ink/60 transition-colors hover:text-ink"
          >
            <span className="hidden sm:inline">Close</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 transition-all duration-300 group-hover:rotate-90 group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
              <X className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </button>
        </div>
      </div>

      <div className="container-x pb-16 pt-8 sm:pt-12 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.02fr] lg:gap-14 xl:gap-20">
          {/* Editorial column */}
          <div className="order-2 min-w-0 lg:order-1">
            <div className="flex items-center gap-3">
              <span
                className="inline-flex items-center gap-2 border px-3 py-1.5 text-[8.5px] font-medium uppercase tracking-[0.22em]"
                style={{
                  color: product.accentColor,
                  borderColor: `${product.accentColor}55`,
                  backgroundColor: `${product.accentColor}0F`,
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: product.accentColor }}
                  aria-hidden="true"
                />
                {category.label}
              </span>
              <span className="text-[8.5px] uppercase tracking-[0.2em] text-ink/35">
                {String(index + 1).padStart(2, '0')} / 06
              </span>
            </div>

            <h1
              id="product-detail-title"
              className="mt-5 text-[clamp(2.9rem,7vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.015em] text-ink"
            >
              {product.name}
            </h1>
            <p className="mt-4 font-serif text-[20px] italic text-brand sm:text-[23px]">{product.origin}</p>

            <p className="mt-7 max-w-xl border-l-2 pl-5 font-serif text-[17px] italic leading-[1.6] text-ink/70 sm:text-[18px]"
              style={{ borderColor: product.accentColor }}
            >
              {product.shortDescription}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onToggle(product.id)}
                aria-pressed={selected}
                className="inline-flex items-center justify-center gap-3 border px-5 py-3.5 text-[9.5px] font-medium uppercase tracking-[0.22em] transition-all duration-300"
                style={
                  selected
                    ? {
                        backgroundColor: product.accentColor,
                        borderColor: product.accentColor,
                        color: '#F2EDE4',
                      }
                    : { borderColor: 'rgba(29,38,37,0.28)', color: '#1D2625' }
                }
              >
                <span
                  className="flex h-5 w-5 items-center justify-center border"
                  style={{
                    borderColor: selected ? 'rgba(242,237,228,0.7)' : 'rgba(29,38,37,0.35)',
                    backgroundColor: selected ? 'rgba(242,237,228,0.12)' : 'transparent',
                  }}
                >
                  {selected ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
                </span>
                {selected ? 'Selected for PDF' : 'Select for PDF'}
              </button>

              {selectedCount > 0 ? (
                <button
                  type="button"
                  onClick={onOpenReview}
                  className="group inline-flex items-center gap-2 self-start py-2 text-[9px] font-medium uppercase tracking-[0.2em] text-ink/55 underline-offset-4 transition-colors hover:text-ink hover:underline sm:self-auto"
                >
                  Review {selectedCount} selected
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.6} />
                </button>
              ) : (
                <span className="font-serif text-[12px] italic text-ink/40">
                  Add this craft to your brochure
                </span>
              )}
            </div>

            <div className="mt-10 space-y-9 border-t border-ink/12 pt-9">
              {STORY_SECTIONS.map((section) => (
                <section key={section.key} className="grid gap-3 sm:grid-cols-[130px_1fr] sm:gap-6">
                  <div className="flex items-baseline gap-2.5 sm:block">
                    <span className="text-[8.5px] tabular-nums tracking-[0.15em] text-ink/30">
                      {section.index}
                    </span>
                    <h2 className="mt-0 text-[9px] font-medium uppercase leading-relaxed tracking-[0.2em] text-ink/60 sm:mt-2">
                      {section.label}
                    </h2>
                  </div>
                  <p className="font-serif text-[15.5px] leading-[1.75] text-ink/80 sm:text-[16px]">
                    {product.detailedStory[section.key]}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-10 flex items-center justify-between gap-4 border-t border-ink/12 pt-6">
              <button
                type="button"
                onClick={() => onNavigateProduct(previous.id)}
                className="group inline-flex max-w-[45%] items-center gap-2 text-left text-[9px] font-medium uppercase tracking-[0.18em] text-ink/45 transition-colors hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-1" strokeWidth={1.6} />
                <span className="truncate">{previous.name}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateProduct(next.id)}
                className="group inline-flex max-w-[45%] items-center gap-2 text-right text-[9px] font-medium uppercase tracking-[0.18em] text-ink/45 transition-colors hover:text-ink"
              >
                <span className="truncate">{next.name}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Gallery column */}
          <div className="order-1 min-w-0 lg:order-2">
            <div className="lg:sticky lg:top-[100px]">
              <div className="relative overflow-hidden bg-[#e6ded1]">
                <img
                  key={images[activeImage]}
                  src={images[activeImage]}
                  alt={`${product.name} — view ${activeImage + 1} of ${images.length}`}
                  className="aspect-[4/5] w-full animate-fadeIn object-cover sm:aspect-[5/5] lg:aspect-[4/4.6]"
                />
                <div className="pointer-events-none absolute inset-0 border border-white/20" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                  <span className="bg-ink/55 px-3 py-1.5 text-[8px] uppercase tracking-[0.22em] text-cream/90 backdrop-blur-sm">
                    Detail {String(activeImage + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                  </span>
                  <span className="bg-cream/90 px-3 py-1.5 text-[8px] uppercase tracking-[0.2em] text-ink/70 backdrop-blur-sm">
                    {category.short}
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-3">
                {images.slice(1, 4).map((image, i) => {
                  const imageIndex = i + 1
                  return (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setActiveImage(imageIndex)}
                      aria-label={`View image ${imageIndex + 1} of ${images.length}`}
                      aria-pressed={activeImage === imageIndex}
                      className="group relative block overflow-hidden bg-[#e6ded1] transition-all duration-300"
                      style={{
                        outline: activeImage === imageIndex ? `2px solid ${product.accentColor}` : 'none',
                        outlineOffset: '2px',
                      }}
                    >
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span
                        className={`absolute inset-0 bg-ink/25 transition-opacity duration-300 ${
                          activeImage === imageIndex ? 'opacity-0' : 'group-hover:opacity-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  )
                })}
              </div>

              <div className="mt-4 flex items-center justify-between gap-6">
                <p className="max-w-[70%] font-serif text-[11.5px] italic leading-relaxed text-ink/45">
                  Photography of the craft, its detail, and the hands behind it.
                </p>
                <span className="flex items-center gap-1.5 text-[8px] uppercase tracking-[0.18em] text-ink/30">
                  <span className="h-1 w-1 rounded-full" style={{ backgroundColor: product.accentColor }} />
                  Handmade
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
