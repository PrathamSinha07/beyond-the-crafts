import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PRODUCTS } from './data/products'
import Home from './components/Home'
import Review from './components/Review'
import Confirm from './components/Confirm'
import VendorForm from './components/VendorForm'
import Success from './components/Success'
import ProductDetail from './components/ProductDetail'
import CreditsDialog from './components/CreditsDialog'
import GeneratingOverlay from './components/GeneratingOverlay'

const STORAGE_KEY = 'beyond-the-crafts.v1'
const EMPTY_VENDOR = { name: '', phone: '', address: '' }
const FIELD_KEYS = ['name', 'phone', 'address']

function readStored() {
  if (typeof window === 'undefined') return { selected: [], vendor: EMPTY_VENDOR }
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}')
    const selected = Array.isArray(parsed.selected)
      ? parsed.selected.filter((id) => PRODUCTS.some((product) => product.id === id))
      : []
    const vendor = parsed.vendor && typeof parsed.vendor === 'object' ? parsed.vendor : {}
    return {
      selected: [...new Set(selected)],
      vendor: {
        name: typeof vendor.name === 'string' ? vendor.name : '',
        phone: typeof vendor.phone === 'string' ? vendor.phone : '',
        address: typeof vendor.address === 'string' ? vendor.address : '',
      },
    }
  } catch {
    return { selected: [], vendor: EMPTY_VENDOR }
  }
}

export default function App() {
  const initial = useMemo(readStored, [])
  const [screen, setScreen] = useState('home')
  const [detailId, setDetailId] = useState(null)
  const [selected, setSelected] = useState(initial.selected)
  const [filter, setFilter] = useState('All')
  const [vendor, setVendor] = useState(initial.vendor)
  const [activeField, setActiveField] = useState('name')
  const [creditsOpen, setCreditsOpen] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [generationError, setGenerationError] = useState('')
  const [downloadError, setDownloadError] = useState('')
  const [pdfInfo, setPdfInfo] = useState(null)
  const busyRef = useRef(false)

  const selectedProducts = useMemo(
    () => PRODUCTS.filter((product) => selected.includes(product.id)),
    [selected],
  )
  const selectedCount = selectedProducts.length
  const detailProduct = detailId ? PRODUCTS.find((product) => product.id === detailId) : null

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ selected, vendor }))
    } catch {
      /* private mode — state still lives in memory */
    }
  }, [selected, vendor])

  useEffect(() => {
    if (selectedCount === 0 && (screen === 'confirm' || screen === 'form')) {
      setScreen('review')
    }
  }, [selectedCount, screen])

  // Warm the PDF image cache while the user reviews their edit.
  useEffect(() => {
    if (!selectedProducts.length) return
    if (!['review', 'confirm', 'form'].includes(screen)) return
    let cancelled = false
    import('./lib/pdf')
      .then(({ warmPdfImages }) => {
        if (!cancelled) warmPdfImages(selectedProducts)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [screen, selectedProducts])

  const go = useCallback((next) => {
    setGenerationError('')
    setDownloadError('')
    setScreen(next)
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  const goHome = useCallback(() => {
    setDetailId(null)
    go('home')
  }, [go])

  const toggleSelection = useCallback((id) => {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }, [])

  const openDetail = useCallback((id) => setDetailId(id), [])

  const closeDetail = useCallback(() => setDetailId(null), [])

  const openReview = useCallback(() => {
    setDetailId(null)
    go('review')
  }, [go])

  const startOver = useCallback(() => {
    setSelected([])
    setVendor({ ...EMPTY_VENDOR })
    setFilter('All')
    setDetailId(null)
    setPdfInfo(null)
    setGenerationError('')
    setDownloadError('')
    setScreen('home')
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [])

  const createPdf = useCallback(
    async ({ useVendor = true } = {}) => {
      if (!selectedProducts.length || busyRef.current) return
      busyRef.current = true
      setGenerating(true)
      setGenerationError('')
      setDownloadError('')
      try {
        const { generateBrochurePdf } = await import('./lib/pdf')
        const info = await generateBrochurePdf({
          products: selectedProducts,
          vendor: useVendor ? vendor : EMPTY_VENDOR,
        })
        setPdfInfo(info)
        setScreen('success')
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      } catch (error) {
        console.error('[Beyond the Crafts] PDF generation failed', error)
        setGenerationError(
          'We could not compose the PDF just now. Please check that your browser allows downloads, then try again.',
        )
      } finally {
        busyRef.current = false
        setGenerating(false)
      }
    },
    [selectedProducts, vendor],
  )

  const downloadAgain = useCallback(async () => {
    if (!selectedProducts.length || busyRef.current) return
    busyRef.current = true
    setGenerating(true)
    setDownloadError('')
    try {
      const { generateBrochurePdf } = await import('./lib/pdf')
      const info = await generateBrochurePdf({ products: selectedProducts, vendor })
      setPdfInfo(info)
    } catch (error) {
      console.error('[Beyond the Crafts] PDF download failed', error)
      setDownloadError('The download was blocked. Please allow downloads for this site and try again.')
    } finally {
      busyRef.current = false
      setGenerating(false)
    }
  }, [selectedProducts, vendor])

  const pickField = useCallback(
    (field) => {
      setActiveField(FIELD_KEYS.includes(field) ? field : 'name')
      go('form')
    },
    [go],
  )

  let screenContent = null

  if (screen === 'home') {
    screenContent = (
      <Home
        selected={selected}
        selectedCount={selectedCount}
        filter={filter}
        onFilter={setFilter}
        onToggle={toggleSelection}
        onOpenDetail={openDetail}
        onReview={openReview}
        onHome={goHome}
        onOpenCredits={() => setCreditsOpen(true)}
      />
    )
  } else if (screen === 'review') {
    screenContent = (
      <Review
        selected={selected}
        selectedCount={selectedCount}
        onToggle={toggleSelection}
        onOpen={openDetail}
        onHome={goHome}
        onBack={goHome}
        onCreate={() => go('confirm')}
        onAddMore={goHome}
      />
    )
  } else if (screen === 'confirm') {
    screenContent = (
      <Confirm
        selected={selected}
        selectedCount={selectedCount}
        vendor={vendor}
        onHome={goHome}
        onBack={openReview}
        onPickField={pickField}
        onCreate={() => createPdf({ useVendor: true })}
        onSkip={() => createPdf({ useVendor: false })}
        generationError={generationError}
      />
    )
  } else if (screen === 'form') {
    screenContent = (
      <VendorForm
        selectedCount={selectedCount}
        products={selectedProducts}
        vendor={vendor}
        activeField={activeField}
        onActiveField={setActiveField}
        onVendorChange={setVendor}
        onHome={goHome}
        onBack={() => go('confirm')}
        onCreate={() => createPdf({ useVendor: true })}
        onSkip={() => createPdf({ useVendor: false })}
        generationError={generationError}
      />
    )
  } else if (screen === 'success') {
    screenContent = (
      <Success
        selectedCount={selectedCount}
        vendor={vendor}
        pdfInfo={pdfInfo}
        onHome={startOver}
        onDownloadAgain={downloadAgain}
        downloadError={downloadError}
      />
    )
  }

  return (
    <div className="grain min-h-screen bg-cream">
      {screenContent}

      {detailProduct ? (
        <ProductDetail
          key={detailProduct.id}
          product={detailProduct}
          selected={selected.includes(detailProduct.id)}
          selectedCount={selectedCount}
          onToggle={toggleSelection}
          onClose={closeDetail}
          onOpenReview={openReview}
          onNavigateProduct={openDetail}
        />
      ) : null}

      <CreditsDialog open={creditsOpen} onClose={() => setCreditsOpen(false)} />
      <GeneratingOverlay show={generating} />
    </div>
  )
}
