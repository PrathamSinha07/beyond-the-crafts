import { jsPDF } from 'jspdf'
import { categoryFor } from '../data/products'

const PAGE = { w: 595.28, h: 841.89 }
const C = {
  cream: [242, 237, 228],
  paper: [248, 244, 236],
  brand: [140, 107, 79],
  ink: [29, 38, 37],
  slate: [94, 119, 140],
  line: [210, 202, 188],
}

const imageCache = new Map()

function sanitize(value = '') {
  return String(value)
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u00b7/g, '-')
    .replace(/\u20b9/g, 'Rs. ')
    .replace(/[^\x09\x0A\x0D\x20-\xFF]/g, '')
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.decoding = 'async'
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error(`Could not load ${src}`))
    image.src = src
  })
}

/** Crop an image to an exact aspect ratio and return a compressed JPEG data URL. */
async function imageData(src, width, height, quality = 0.84) {
  if (!src) return null
  const key = `${src}|${Math.round(width)}x${Math.round(height)}`
  if (imageCache.has(key)) return imageCache.get(key)

  try {
    const image = await loadImage(src)
    const scale = Math.min(3, 1200 / width)
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(2, Math.round(width * scale))
    canvas.height = Math.max(2, Math.round(height * scale))
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#E6DED1'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    const sourceRatio = image.width / image.height
    const targetRatio = width / height
    let sx = 0
    let sy = 0
    let sw = image.width
    let sh = image.height

    if (sourceRatio > targetRatio) {
      sw = image.height * targetRatio
      sx = (image.width - sw) / 2
    } else {
      sh = image.width / targetRatio
      sy = (image.height - sh) / 2
    }

    ctx.drawImage(image, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height)
    const data = canvas.toDataURL('image/jpeg', quality)
    imageCache.set(key, data)
    return data
  } catch (error) {
    console.warn('[PDF] image skipped:', src, error)
    return null
  }
}

/** Warm the cache so the Create PDF action feels immediate. */
export async function warmPdfImages(products) {
  await Promise.all(
    products.flatMap((product) => [
      imageData(product.mainImage, 240, 300),
      imageData(product.galleryImages?.[1] || product.mainImage, 240, 140),
      imageData(product.mainImage, 158, 100),
    ]),
  ).catch(() => {})
}

function setType(doc, family, style, size, color = C.ink) {
  doc.setFont(family, style)
  doc.setFontSize(size)
  doc.setTextColor(color[0], color[1], color[2])
}

function letterspaced(doc, text, x, y, space = 1.4, options) {
  doc.setCharSpace(space)
  doc.text(sanitize(text), x, y, options)
  doc.setCharSpace(0)
}

function textWidth(doc, text, space = 0) {
  return doc.getStringUnitWidth(text) * doc.getFontSize() + space * Math.max(0, text.length - 1)
}

/** Trim a line with an ellipsis so it never runs into neighbouring furniture. */
function clampText(doc, text, maxWidth, space = 0) {
  const value = String(text || '')
  if (textWidth(doc, value, space) <= maxWidth) return value
  let cut = value
  while (cut.length > 1 && textWidth(doc, `${cut}...`, space) > maxWidth) {
    cut = cut.slice(0, -1)
  }
  return `${cut.trimEnd()}...`
}

function rule(doc, x1, y1, x2, y2, color = C.line, width = 0.6) {
  doc.setDrawColor(color[0], color[1], color[2])
  doc.setLineWidth(width)
  doc.line(x1, y1, x2, y2)
}

function placeholder(doc, x, y, w, h, accent, label = 'BEYOND THE CRAFTS') {
  doc.setFillColor(accent[0], accent[1], accent[2])
  doc.rect(x, y, w, h, 'F')
  setType(doc, 'times', 'italic', Math.min(16, h / 5), C.cream)
  doc.text(sanitize(label), x + w / 2, y + h / 2, { align: 'center' })
}

function hexToRgb(hex) {
  const value = hex.replace('#', '')
  return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)]
}

function drawSection(doc, title, body, x, y, width, size, accent) {
  setType(doc, 'helvetica', 'bold', 6.6, C.ink)
  letterspaced(doc, title.toUpperCase(), x, y, 1.3)
  doc.setFillColor(accent[0], accent[1], accent[2])
  doc.rect(x, y + 4, 14, 1.2, 'F')

  setType(doc, 'times', 'normal', size, [58, 64, 62])
  const lines = doc.splitTextToSize(sanitize(body), width)
  let cursor = y + 13
  const lineHeight = size * 1.42
  lines.forEach((line) => {
    doc.text(line, x, cursor)
    cursor += lineHeight
  })
  return cursor
}

function measureSections(doc, story, width, size) {
  const order = ['origin', 'craftsmanship', 'materials', 'care']
  return order.reduce((total, key) => {
    doc.setFont('times', 'normal')
    doc.setFontSize(size)
    const lines = doc.splitTextToSize(sanitize(story[key]), width)
    return total + 13 + lines.length * size * 1.42 + 16
  }, 0)
}

function drawCover(doc, products, images, vendor) {
  doc.setFillColor(...C.cream)
  doc.rect(0, 0, PAGE.w, PAGE.h, 'F')

  // Brand band
  doc.setFillColor(...C.brand)
  doc.rect(0, 0, PAGE.w, 84, 'F')
  setType(doc, 'times', 'normal', 13, C.cream)
  letterspaced(doc, 'BEYOND THE CRAFTS', 48, 40, 2.2)
  setType(doc, 'helvetica', 'normal', 6.4, [232, 222, 208])
  letterspaced(doc, 'A HANDMADE ATLAS - INDIA', 48, 55, 1.6)
  setType(doc, 'helvetica', 'normal', 6.4, [232, 222, 208])
  letterspaced(doc, 'PRIVATE CATALOGUE', 547, 40, 1.6, { align: 'right' })
  setType(doc, 'times', 'italic', 8.5, [235, 226, 212])
  doc.text('Vol. 01', 547, 55, { align: 'right' })

  // Title
  setType(doc, 'helvetica', 'bold', 7, [120, 110, 96])
  letterspaced(doc, 'INDIA, COLLECTED', 48, 124, 2.1)

  setType(doc, 'times', 'normal', 44, C.ink)
  doc.text('Living artifacts', 47, 178)
  setType(doc, 'times', 'italic', 44, C.ink)
  doc.text('of India.', 47, 227)

  setType(doc, 'times', 'italic', 13, [96, 102, 99])
  doc.text('Gather your crafts. Carry their stories.', 48, 256)

  rule(doc, 48, 278, 547, 278, C.line, 0.8)

  const catalogueLabel = `A PRIVATE CATALOGUE OF ${products.length} HANDMADE ${products.length === 1 ? 'CRAFT' : 'CRAFTS'}`
  setType(doc, 'helvetica', 'bold', 6.6, [120, 110, 96])
  letterspaced(doc, catalogueLabel, 48, 298, 1.5)
  setType(doc, 'helvetica', 'normal', 6.6, [120, 110, 96])
  const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  letterspaced(doc, date.toUpperCase(), 547, 298, 1.5, { align: 'right' })

  // Product thumbnails
  const cols = 3
  const gap = 12
  const cardW = (499 - gap * 2) / 3
  const imageH = 100
  const rowGap = 18
  const startY = 318

  products.forEach((product, index) => {
    const col = index % cols
    const row = Math.floor(index / cols)
    const x = 48 + col * (cardW + gap)
    const y = startY + row * (imageH + 26 + rowGap)
    const accent = hexToRgb(product.accentColor)
    const data = images[product.id]?.thumb

    if (data) doc.addImage(data, 'JPEG', x, y, cardW, imageH)
    else placeholder(doc, x, y, cardW, imageH, accent, product.name)

    doc.setFillColor(...accent)
    doc.rect(x, y, 3, imageH, 'F')

    doc.setFillColor(...C.brand)
    doc.rect(x, y + imageH, cardW, 30, 'F')
    setType(doc, 'times', 'italic', 9.4, C.cream)
    doc.text(sanitize(product.name), x + 8, y + imageH + 13)
    setType(doc, 'times', 'italic', 6.8, [226, 216, 201])
    doc.text(sanitize(product.origin), x + 8, y + imageH + 23)
  })

  // Footer / vendor block
  const hasVendor = Boolean(vendor.name || vendor.phone || vendor.address)
  const footerTop = 644
  rule(doc, 48, footerTop, 547, footerTop, C.line, 0.8)

  if (hasVendor) {
    setType(doc, 'helvetica', 'bold', 6.2, [130, 118, 100])
    letterspaced(doc, 'PRESENTED BY', 48, footerTop + 24, 1.6)
    let y = footerTop + 44
    if (vendor.name) {
      setType(doc, 'times', 'normal', 17, C.ink)
      doc.text(clampText(doc, sanitize(vendor.name), 400), 48, y)
      y += 19
    }
    setType(doc, 'helvetica', 'normal', 8.4, [90, 96, 93])
    if (vendor.phone) {
      doc.text(sanitize(vendor.phone), 48, y)
      y += 13
    }
    if (vendor.address) {
      const lines = doc.splitTextToSize(sanitize(vendor.address), 300)
      lines.slice(0, 3).forEach((line) => {
        doc.text(line, 48, y)
        y += 12
      })
    }
  } else {
    setType(doc, 'times', 'italic', 17, [80, 86, 83])
    doc.text('A private edit of living Indian crafts.', 48, footerTop + 34)
    setType(doc, 'times', 'italic', 10, [130, 120, 104])
    doc.text('Selected by hand, gathered for the page.', 48, footerTop + 52)
  }

  setType(doc, 'times', 'italic', 20, C.brand)
  doc.text('B', 547, footerTop + 42, { align: 'right' })
  setType(doc, 'helvetica', 'normal', 6, [140, 130, 114])
  letterspaced(doc, 'BEYOND THE CRAFTS', 547, footerTop + 56, 1.2, { align: 'right' })

  // Bottom band
  doc.setFillColor(...C.brand)
  doc.rect(0, PAGE.h - 36, PAGE.w, 36, 'F')
  setType(doc, 'helvetica', 'normal', 6.3, [238, 229, 214])
  letterspaced(doc, 'HANDMADE IN INDIA', 48, PAGE.h - 15, 1.7)
  setType(doc, 'times', 'italic', 8.2, [238, 229, 214])
  doc.text('Living artifacts of India.', 547, PAGE.h - 14, { align: 'right' })
}

function drawProductPage(doc, product, images, index, total, vendor) {
  const accent = hexToRgb(product.accentColor)
  const category = categoryFor(product.category)
  doc.addPage()
  doc.setFillColor(...C.cream)
  doc.rect(0, 0, PAGE.w, PAGE.h, 'F')

  // Category accent edge
  doc.setFillColor(...accent)
  doc.rect(0, 0, 8, PAGE.h, 'F')

  // Header
  setType(doc, 'times', 'normal', 7.6, [110, 100, 88])
  letterspaced(doc, 'BEYOND THE CRAFTS', 48, 42, 1.8)
  setType(doc, 'helvetica', 'bold', 6.4, [120, 110, 96])
  letterspaced(doc, `CRAFT ${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`, 547, 42, 1.5, {
    align: 'right',
  })
  rule(doc, 48, 54, 547, 54, C.line, 0.7)

  // Images
  const main = images[product.id]?.main
  if (main) doc.addImage(main, 'JPEG', 48, 76, 240, 300)
  else placeholder(doc, 48, 76, 240, 300, accent, product.name)

  const detail = images[product.id]?.detail
  if (detail) doc.addImage(detail, 'JPEG', 48, 402, 240, 142)
  else placeholder(doc, 48, 402, 240, 142, accent, category.short)

  setType(doc, 'helvetica', 'bold', 6.1, [128, 118, 102])
  letterspaced(doc, 'PLATE 01', 48, 392, 1.4)
  letterspaced(doc, 'PLATE 02 - THE DETAIL', 48, 560, 1.4)

  // Category + title
  doc.setFillColor(...accent)
  doc.rect(320, 78, 5, 5, 'F')
  setType(doc, 'helvetica', 'bold', 6.6, accent)
  letterspaced(doc, category.label.toUpperCase(), 332, 82.5, 1.4)

  setType(doc, 'helvetica', 'normal', 6.4, [130, 120, 104])
  letterspaced(doc, 'HANDMADE IN INDIA', 547, 82.5, 1.4, { align: 'right' })

  const titleSize = product.name.length > 18 ? 24 : 27
  setType(doc, 'times', 'normal', titleSize, C.ink)
  doc.text(sanitize(product.name), 318, 122)

  setType(doc, 'times', 'italic', 11.2, C.brand)
  doc.text(sanitize(product.origin), 319, 142)

  rule(doc, 319, 158, 547, 158, C.line, 0.7)

  setType(doc, 'times', 'italic', 10.4, [72, 78, 75])
  const lede = doc.splitTextToSize(sanitize(product.shortDescription), 228)
  let cursor = 180
  lede.slice(0, 6).forEach((line) => {
    doc.text(line, 319, cursor)
    cursor += 14.6
  })

  // Story sections, auto-fit
  const storyTop = Math.max(cursor + 14, 276)
  const story = product.detailedStory
  let size = 9.2
  const maxY = 776
  for (let attempt = 0; attempt < 6; attempt += 1) {
    if (storyTop + measureSections(doc, story, 228, size) <= maxY) break
    size -= 0.35
  }

  cursor = storyTop
  const sections = [
    ['Origin & lineage', story.origin],
    ['The making', story.craftsmanship],
    ['Materials', story.materials],
    ['Care & authenticity', story.care],
  ]
  sections.forEach(([label, body]) => {
    const next = drawSection(doc, label, body, 319, cursor, 228, size, accent)
    cursor = next + 14
  })

  // Pull quote / stamp
  const stampY = Math.min(Math.max(cursor + 14, 700), 760)
  rule(doc, 319, stampY - 14, 547, stampY - 14, C.line, 0.7)
  setType(doc, 'times', 'italic', 9.4, [120, 110, 96])
  doc.text('Made by hand. Kept by you.', 319, stampY + 2)

  setType(doc, 'times', 'italic', 20, accent)
  doc.text(String(index + 1).padStart(2, '0'), 547, stampY + 6, { align: 'right' })

  // Footer
  rule(doc, 48, 800, 547, 800, C.line, 0.7)
  setType(doc, 'helvetica', 'normal', 6.1, [140, 130, 114])
  letterspaced(doc, 'BEYOND THE CRAFTS', 48, 814, 1.5)
  if (vendor.name) {
    setType(doc, 'helvetica', 'normal', 6.1, [140, 130, 114])
    const prefix = 'PRESENTED BY '
    const space = 1.1
    const available = 200
    const room = available - textWidth(doc, prefix, space)
    const fullName = sanitize(vendor.name).toUpperCase()
    let name = fullName
    if (textWidth(doc, prefix + fullName, space) > available) {
      // Prefer the first part of a combined personal/shop name over an ellipsis.
      const firstPart = fullName.split(/\s+[-|/]\s+/)[0].trim()
      name =
        firstPart && textWidth(doc, prefix + firstPart, space) <= available
          ? firstPart
          : clampText(doc, fullName, room, space)
    }
    letterspaced(doc, `${prefix}${name}`, 300, 814, space)
  }
  setType(doc, 'helvetica', 'bold', 6.1, [140, 130, 114])
  letterspaced(doc, `${String(index + 2).padStart(2, '0')} / ${String(total + 2).padStart(2, '0')}`, 547, 814, 1.2, {
    align: 'right',
  })
}

function drawClosingPage(doc, products, vendor, total) {
  doc.addPage()
  doc.setFillColor(...C.cream)
  doc.rect(0, 0, PAGE.w, PAGE.h, 'F')

  doc.setFillColor(...C.brand)
  doc.rect(0, 0, PAGE.w, 240, 'F')

  setType(doc, 'times', 'normal', 12, C.cream)
  letterspaced(doc, 'BEYOND THE CRAFTS', 48, 52, 2.1)
  setType(doc, 'times', 'italic', 40, C.cream)
  doc.text('With compliments,', 47, 132)
  setType(doc, 'times', 'italic', 40, [232, 222, 206])
  doc.text('from the hand.', 47, 177)
  setType(doc, 'helvetica', 'normal', 7, [232, 222, 206])
  letterspaced(doc, 'A BROCHURE OF LIVING INDIAN CRAFTS', 48, 214, 1.6)

  // Optional vendor block
  const hasVendor = Boolean(vendor.name || vendor.phone || vendor.address)
  let cursor = 300

  if (hasVendor) {
    setType(doc, 'helvetica', 'bold', 6.5, [125, 113, 96])
    letterspaced(doc, 'YOUR DETAILS', 48, cursor, 1.8)
    cursor += 26

    if (vendor.name) {
      setType(doc, 'times', 'normal', 25, C.ink)
      doc.text(clampText(doc, sanitize(vendor.name), 470), 48, cursor + 12)
      cursor += 42
    }
    if (vendor.phone) {
      setType(doc, 'helvetica', 'normal', 10.4, [70, 76, 73])
      doc.text(`Phone  ${sanitize(vendor.phone)}`, 48, cursor)
      cursor += 22
    }
    if (vendor.address) {
      setType(doc, 'helvetica', 'normal', 10.4, [70, 76, 73])
      const lines = doc.splitTextToSize(sanitize(vendor.address), 320)
      lines.forEach((line, index) => {
        doc.text(index === 0 ? `Address  ${line}` : line, 48, cursor)
        cursor += 16
      })
    }

    rule(doc, 48, cursor + 20, 547, cursor + 20, C.line, 0.7)
    cursor += 48
  } else {
    setType(doc, 'times', 'normal', 22, C.ink)
    doc.text('A brochure made for a discerning home.', 48, cursor)
    setType(doc, 'times', 'italic', 12, [100, 106, 102])
    doc.text('Each craft in these pages was selected by you, and shaped by hand.', 48, cursor + 24)
    cursor += 78
    rule(doc, 48, cursor, 547, cursor, C.line, 0.7)
    cursor += 32
  }

  // Craft index
  setType(doc, 'helvetica', 'bold', 6.5, [125, 113, 96])
  letterspaced(doc, 'IN THIS EDITION', 48, cursor, 1.8)
  cursor += 22

  products.forEach((product, index) => {
    const accent = hexToRgb(product.accentColor)
    const y = cursor + index * 28
    doc.setFillColor(...accent)
    doc.rect(48, y - 6, 4, 12, 'F')
    setType(doc, 'times', 'italic', 12, C.ink)
    doc.text(sanitize(product.name), 62, y + 2)
    setType(doc, 'times', 'italic', 9, [120, 112, 98])
    doc.text(sanitize(product.origin), 250, y + 2)
    setType(doc, 'helvetica', 'normal', 6, [150, 140, 124])
    letterspaced(doc, String(index + 1).padStart(2, '0'), 547, y + 2, 1.2, { align: 'right' })
  })

  cursor += products.length * 28 + 24

  setType(doc, 'times', 'italic', 10.2, [105, 110, 106])
  const note = doc.splitTextToSize(
    'This brochure was composed in the browser. The crafts within it remain the work of individual artisans, whose names are often absent from the objects we admire. Buy handmade; ask who made it.',
    430,
  )
  note.forEach((line, i) => doc.text(line, 48, cursor + i * 14))

  // Closing footer band
  doc.setFillColor(...C.brand)
  doc.rect(0, PAGE.h - 64, PAGE.w, 64, 'F')
  setType(doc, 'times', 'italic', 12.5, C.cream)
  doc.text('Gather your crafts. Carry their stories.', 48, PAGE.h - 34)
  setType(doc, 'helvetica', 'normal', 6, [232, 222, 206])
  letterspaced(doc, 'BEYOND THE CRAFTS', 547, PAGE.h - 34, 1.5, { align: 'right' })
  setType(doc, 'helvetica', 'normal', 6, [232, 222, 206])
  letterspaced(doc, `${String(total + 2).padStart(2, '0')} / ${String(total + 2).padStart(2, '0')}`, 547, PAGE.h - 20, 1.2, {
    align: 'right',
  })
}

export async function generateBrochurePdf({ products, vendor = {} }) {
  if (!products?.length) throw new Error('Choose at least one craft before creating a PDF.')

  const cleanVendor = {
    name: (vendor.name || '').trim(),
    phone: (vendor.phone || '').trim(),
    address: (vendor.address || '').trim(),
  }

  const doc = new jsPDF({
    unit: 'pt',
    format: 'a4',
    orientation: 'portrait',
    compress: true,
  })

  doc.setProperties({
    title: 'Beyond the Crafts - A Curated Brochure',
    subject: `${products.length} handmade Indian crafts, gathered for the page`,
    author: cleanVendor.name || 'Beyond the Crafts',
    creator: 'Beyond the Crafts',
    keywords: 'Indian handicrafts, handmade, artisan, catalogue, brochure',
  })

  // Prepare all imagery first; missing images fall back to a typographic plate.
  const images = {}
  await Promise.all(
    products.map(async (product) => {
      const [main, detail, thumb] = await Promise.all([
        imageData(product.mainImage, 240, 300),
        imageData(product.galleryImages?.[1] || product.mainImage, 240, 142),
        imageData(product.mainImage, 158, 100),
      ])
      images[product.id] = { main, detail, thumb }
    }),
  )

  drawCover(doc, products, images, cleanVendor)

  products.forEach((product, index) => {
    drawProductPage(doc, product, images, index, products.length, cleanVendor)
  })

  drawClosingPage(doc, products, cleanVendor, products.length)

  const fileName = 'beyond-the-crafts-brochure.pdf'
  doc.save(fileName)

  return {
    fileName,
    pageCount: products.length + 2,
    generatedAt: new Date().toISOString(),
  }
}
