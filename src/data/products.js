export const CATEGORIES = [
  {
    key: 'Textiles',
    label: 'Textiles & Clothing',
    short: 'Textiles',
    color: '#8C0335',
    blurb: 'Woven cloth, dyed yarn, and the looms that carry a region’s memory.',
  },
  {
    key: 'Decorative',
    label: 'Decorative & Models',
    short: 'Decorative',
    color: '#BFB304',
    blurb: 'Metal, wood, and earth shaped by hand into objects of daily ceremony.',
  },
  {
    key: 'Paintings',
    label: 'Paintings & Sculptures',
    short: 'Paintings',
    color: '#F2A341',
    blurb: 'Pigment, line, and story — images made to be lived beside.',
  },
]

export const categoryFor = (key) => CATEGORIES.find((c) => c.key === key)

export const PRODUCTS = [
  {
    id: 'pashmina',
    name: 'Pashmina',
    origin: 'Kashmir, Ladakh',
    category: 'Textiles',
    accentColor: '#8C0335',
    mainImage: '/images/pashmina/pashmina-1.jpg',
    galleryImages: [
      '/images/pashmina/pashmina-1.jpg',
      '/images/pashmina/pashmina-2.jpg',
      '/images/pashmina/pashmina-3.jpg',
      '/images/pashmina/pashmina-4.jpg',
    ],
    shortDescription:
      'A featherlight handwoven shawl spun from the winter undercoat of the Changthangi goat — an heirloom that weighs less than a letter and outlasts a lifetime.',
    detailedStory: {
      origin:
        'High on the Changthang plateau of Ladakh, at altitudes above 4,500 metres, Changpa herders comb the soft winter undercoat from their Changthangi goats each spring. This raw fibre — pashm — travels down through the Kashmir valley, where families of spinners and weavers have turned it into cloth for at least six centuries. A single shawl can carry the work of four pairs of hands across two seasons.',
      craftsmanship:
        'The fleece is dehaired by hand, spun on a wooden charkha, and woven on a pit loom in a twill or kani tapestry technique. In kani weaving, hundreds of tiny wooden bobbins follow a coded talim script, row by row, so that no two shawls are ever quite alike. Finer pieces are then embroidered with sozni needlework, each stitch worked from the reverse so the motif surfaces with a soft, painterly edge. A master weaver may complete only a few centimetres in a day.',
      materials:
        '100% Changthangi pashm (cashmere) in natural undyed tones or with madder, indigo, and walnut-husk dyes. Sozni embroidery is worked in fine silk or pashm thread. No synthetic blends are used in a genuine handwoven piece.',
      care:
        'Dry clean sparingly. Air the shawl in shade, fold it loosely with cedar or neem to deter moths, and never hang it. A true pashmina will feel warm to the touch, spring back when gently stretched, and pass through a wedding ring. Look for the Kashmir GI mark and expect small irregularities — the signature of a human hand at the loom.',
    },
  },
  {
    id: 'bidriware',
    name: 'Bidriware',
    origin: 'Bidar, Karnataka',
    category: 'Decorative',
    accentColor: '#BFB304',
    mainImage: '/images/bidriware/bidriware-1.jpg',
    galleryImages: [
      '/images/bidriware/bidriware-1.jpg',
      '/images/bidriware/bidriware-2.jpg',
      '/images/bidriware/bidriware-3.jpg',
      '/images/bidriware/bidriware-4.jpg',
    ],
    shortDescription:
      'Vessels of matte blackened zinc inlaid with silver — a Deccan craft born in the Bahmani courts, where metal is made to look like moonlight on a night sky.',
    detailedStory: {
      origin:
        'Bidriware takes its name from the town of Bidar in the Deccan, where the craft flourished under the Bahmani sultans from the fourteenth century. Its roots reach further west, to Persian inlay traditions carried by craftsmen into the Deccan. For centuries Bidar’s workshops supplied hookah bases, rosewater sprinklers, ewers, and betel boxes to royal households across India.',
      craftsmanship:
        'The body is cast from an alloy of zinc and copper, then smoothed and engraved with a fine chisel. Silver wire or sheet is hammered into the grooves and filed flush with the surface. The magic happens in the final stage: a paste of soil collected from the Bidar fort — rich in salts and minerals — is packed over the object and left to oxidise. The alloy turns deep, velvety black while the silver stays bright, so the inlay appears to float within the metal.',
      materials:
        'Zinc–copper alloy, pure silver inlay, and the celebrated blackening soil of Bidar fort. Traditional pieces may also use brass for structural elements. Each object is finished by hand with oil and a soft cloth rather than lacquer.',
      care:
        'Keep away from water, perfume, and abrasive cleaners. Dust with a dry, soft cloth and store in a dry cabinet; silver inlay may be buffed very gently with a jeweller’s cloth. A slow, even patina is part of the object’s character. Authenticity lies in the contrast of black body and hand-set silver, and in the slight undulation of a hand-finished surface.',
    },
  },
  {
    id: 'pattachitra',
    name: 'Pattachitra',
    origin: 'Puri, Odisha',
    category: 'Paintings',
    accentColor: '#F2A341',
    mainImage: '/images/pattachitra/pattachitra-1.jpg',
    galleryImages: [
      '/images/pattachitra/pattachitra-1.jpg',
      '/images/pattachitra/pattachitra-2.jpg',
      '/images/pattachitra/pattachitra-3.jpg',
      '/images/pattachitra/pattachitra-4.jpg',
    ],
    shortDescription:
      'Cloth paintings from the temple town of Puri, brushed with stone colours and framed by intricate borders — devotional images made to travel with pilgrims.',
    detailedStory: {
      origin:
        'Pattachitra — from patta, cloth, and chitra, picture — has been practised around the Jagannath Temple in Puri since at least the twelfth century. The Chitrakar families made painted cloth banners and scrolls for temple ritual and for pilgrims to carry home. During the annual Anasara period, when the temple deities are believed to be unwell, painted images of Jagannath, Balabhadra, and Subhadra stand in for them.',
      craftsmanship:
        'A cotton cloth is coated with a paste of tamarind seed and chalk, then rubbed smooth with a stone until it takes on a leather-like finish. The artist sketches with a fine brush made from rodent hair, applies natural pigments in flat, confident fields, and finishes each figure with a crisp black outline. Borders are filled with lotus petals, creepers, and geometric lattices. The palette is restricted and symbolic: white, black, yellow, red, and a green made from leaves.',
      materials:
        'Hand-prepared cotton canvas, tamarind-seed paste, chalk, and mineral and vegetable pigments. Brushes are bound by hand; the black used for outlines is traditionally lamp black. No acrylics or canvas stretchers are used in a traditional piece.',
      care:
        'Frame behind glass with a UV filter and hang away from direct sun and damp. Dust only with a soft dry brush; never wipe with a damp cloth. Store unframed works rolled around a wide tube, painted side out, in acid-free paper. Natural pigments may deepen gently with age — a sign of authenticity, not damage.',
    },
  },
  {
    id: 'banarasi',
    name: 'Banarasi Silk',
    origin: 'Varanasi, Uttar Pradesh',
    category: 'Textiles',
    accentColor: '#8C0335',
    mainImage: '/images/banarasi/banarasi-1.jpg',
    galleryImages: [
      '/images/banarasi/banarasi-1.jpg',
      '/images/banarasi/banarasi-2.jpg',
      '/images/banarasi/banarasi-3.jpg',
      '/images/banarasi/banarasi-4.jpg',
    ],
    shortDescription:
      'Brocaded silk from the ghats of Varanasi, where gold and silver zari are woven into gardens, birds, and rivers of paisley on a pit loom.',
    detailedStory: {
      origin:
        'The weavers of Varanasi have been dressing north India’s weddings and courts since the seventeenth century, when Mughal patronage drew silk brocade makers to the city. The finest kinkhwab — “cloth of gold” — was woven for royalty, while lighter tanchoi and jangla sarees became part of the Banarasi bridal vocabulary. The craft remains a family affair, with weaving knowledge passed from parent to child at the loom.',
      craftsmanship:
        'On a pit loom, warp threads are stretched and the weaver works the weft with a shuttle while lifting pattern threads by hand or with a jacquard mechanism. Zari — flattened silver or gold wire wrapped around silk — is carried across the back and anchored at intervals, creating motifs that seem to glow from within the cloth. A single ornate saree can take anywhere from two weeks to several months. The reverse side of a true Banarasi is almost as tidy as the front.',
      materials:
        'Pure mulberry silk and zari of silver or gold-plated silver wrapped around a silk core. Tested zari carries a Silk Mark; brocades may also use fine cotton for summer weaves. The metallic sheen of real zari softens with age, unlike synthetic imitations.',
      care:
        'Dry clean only, and only when necessary. Wrap the saree in soft muslin or acid-free tissue, refold along different lines once a year, and keep away from direct sunlight. Do not spray perfume directly on the fabric or store it in plastic. Authenticity can be checked at the pallu: real zari has a weight and warmth that metallic yarn cannot imitate.',
    },
  },
  {
    id: 'dhokra',
    name: 'Dhokra Brass Craft',
    origin: 'Bastar, Chhattisgarh',
    category: 'Decorative',
    accentColor: '#BFB304',
    mainImage: '/images/dhokra/dhokra-1.jpg',
    galleryImages: [
      '/images/dhokra/dhokra-1.jpg',
      '/images/dhokra/dhokra-2.jpg',
      '/images/dhokra/dhokra-3.jpg',
      '/images/dhokra/dhokra-4.jpg',
    ],
    shortDescription:
      'Lost-wax brass figures cast by the Dhokra Damar communities of Bastar — each one drawn in beeswax, buried in clay, and born from fire exactly once.',
    detailedStory: {
      origin:
        'Dhokra is one of the oldest continuous metal-casting traditions in the world, with echoes in the bronze dancing girl of Mohenjo-daro. In the forests of Bastar, Dhokra Damar families have long cast brass figures for ritual, trade, and everyday delight: horses, elephants, mother goddesses, oil lamps, and anklets. The name comes from the Dhokra community, and the method has barely changed in four thousand years.',
      craftsmanship:
        'A figure is first modelled in beeswax and tree resin, then coated with fine clay and river sand to form a mould. The wax is melted out through a channel — hence “lost wax” — and molten brass, often recycled from old vessels, is poured into the void. Once cooled, the clay is broken away. The mould is destroyed in the process, so every casting is unique; a pair of figures will always differ in the curve of a trunk or the tilt of a head.',
      materials:
        'Beeswax, forest resin, clay, river sand, and recycled brass. The surface is left with its natural warm patina; some pieces are finished with a light polish. No two castings share identical tool marks or thicknesses.',
      care:
        'Dust with a soft dry cloth. Keep away from moisture and acidic cleaners; a little coconut oil on a cloth can revive the brass’s warmth, but leave the patina in the recesses. Small pits, seams, and uneven edges are evidence of the casting, not flaws. Handle heavier pieces with both hands.',
    },
  },
  {
    id: 'madhubani',
    name: 'Madhubani Painting',
    origin: 'Mithila, Bihar',
    category: 'Paintings',
    accentColor: '#F2A341',
    mainImage: '/images/madhubani/madhubani-1.jpg',
    galleryImages: [
      '/images/madhubani/madhubani-1.jpg',
      '/images/madhubani/madhubani-2.jpg',
      '/images/madhubani/madhubani-3.jpg',
      '/images/madhubani/madhubani-4.jpg',
    ],
    shortDescription:
      'Mithila painting from the mud walls of Bihar — fish, lotus, and peacocks drawn in double lines, filling every inch with fertility, fortune, and story.',
    detailedStory: {
      origin:
        'Madhubani, or Mithila, painting began as wall art made by women of the Mithila region for weddings and festivals. Its subjects are drawn from the Ramayana, from nature, and from the rhythms of domestic life. The tradition entered paper and canvas only in the 1930s and 1960s, after a drought and a devastating earthquake prompted artists to translate wall paintings into portable works. Today it is among India’s most recognised folk art forms.',
      craftsmanship:
        'The distinguishing grammar is line: forms are drawn with a double outline, then filled with flat colour and dense pattern. Backgrounds are rarely left empty — fish, bamboo, lotus, parrots, and tiny geometry fill the space with auspicious abundance. Styles vary by village and family: Bharni is colour-filled, Kachni is line-drawn, Kohbar is made for the bridal chamber, and Godna borrows tattoo motifs. Artists work with twigs, nib pens, and brushes bound from cloth or hair.',
      materials:
        'Handmade paper or cotton canvas, natural pigments from turmeric, indigo, soot, flowers, and clay, bound with gum. Modern works may use poster or acrylic colour, but traditional pieces favour earth and plant dyes and a black outline of soot.',
      care:
        'Frame behind glass and keep out of direct sunlight, which will fade vegetable pigments. Dust the frame, not the painted surface. Hang away from kitchens and damp walls. Double outlines, hand-ruled borders, and the occasional brush wobble are marks of authenticity; a perfectly printed repeat usually is not.',
    },
  },
]

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id)

export const ORIGINS_TICKER = PRODUCTS.map((p) => p.origin.replace(', ', ' · '))
