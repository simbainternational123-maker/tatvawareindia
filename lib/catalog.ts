// Central catalog of categories and products derived from the company product list.
// This is the single source of truth used by the home page, products listings,
// category pages, product detail pages, and the navbar.
export interface CatalogSpec {
  label: string;
  value: string;
}

export interface CatalogProduct {
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  specifications: CatalogSpec[];
  features: string[];
  sizes: string[];
  customizable: boolean;
  emoji?: string;
  image?: string;
}

export interface CatalogCategory {
  name: string;
  slug: string;
  shortDescription: string;
  icon: string;
  image?: string;
  products: CatalogProduct[];
}

const stdMoq = (n: string = "5,000 units"): CatalogSpec => ({ label: "MOQ", value: n });
const customSpec: CatalogSpec = { label: "Customization", value: "Logo, color, size on request" };
const leadTime: CatalogSpec = { label: "Lead Time", value: "7–15 working days" };

// Common product highlights shared across paper-based beverage products.
const paperHighlights = [
  "Food safe",
  "Premium paper",
  "Food-grade coating",
  "Leak-proof construction",
  "Custom branding available",
];

export const catalog: CatalogCategory[] = [
  // ─── 1. Beverages ─────────────────────────────────────────────────────────
  {
    name: "Beverages",
    slug: "beverages",
    shortDescription:
      "Paper cups, plastic glasses, glass delivery trays, lids, cup holders and straws.",
    image: "/images/beverage-packaging.jpg",
    icon: "☕",
    products: [
      {
        name: "Single Wall Paper Cups",
        slug: "single-wall-paper-cups",
        shortDescription:
          "Lightweight food-grade paper cups for hot and cold beverages.",
        description:
          "Single wall paper cups crafted from premium food-grade paperboard with a food-grade barrier coating. Ideal for offices, events, juice corners and tea stalls.",
        specifications: [
          { label: "Material", value: "Food-grade virgin paperboard" },
          { label: "Wall Type", value: "Single wall" },
          { label: "Usage", value: "Hot & cold beverages" },
          stdMoq(),
          customSpec,
          leadTime,
        ],
        features: paperHighlights,
        sizes: ["100ml", "150ml", "210ml", "250ml", "350ml", "450ml"],
        customizable: true,
        emoji: "☕",
        image: "/images/beveragePackagingProducts/single-wall-paper-cups.jpg",
      },
      {
        name: "Double Wall Paper Cups",
        slug: "double-wall-paper-cups",
        shortDescription:
          "Insulated double wall cups for cafés and specialty coffee.",
        description:
          "Double wall paper cups with two layers of paperboard for superior insulation — your hands stay cool while the drink stays hot, no sleeve required.",
        specifications: [
          { label: "Material", value: "2-ply food-grade paperboard" },
          { label: "Wall Type", value: "Double wall" },
          { label: "Usage", value: "Hot beverages" },
          stdMoq(),
          customSpec,
          leadTime,
        ],
        features: paperHighlights,
        sizes: ["180ml", "250ml", "350ml", "450ml"],
        customizable: true,
        emoji: "☕",
        image: "/images/beveragePackagingProducts/double-wall-paper-cups.jpg",
      },
      {
        name: "Ripple Wall Coffee Cups",
        slug: "ripple-wall-coffee-cups",
        shortDescription:
          "Ripple-textured cups with superior grip and heat resistance.",
        description:
          "Ripple wall coffee cups feature an outer ripple-corrugated layer that locks in heat and provides a premium tactile feel. Air pockets deliver heat resistance comparable to a separate sleeve.",
        specifications: [
          { label: "Material", value: "3-ply paperboard with ripple liner" },
          { label: "Wall Type", value: "Ripple wall" },
          { label: "Usage", value: "Hot beverages" },
          stdMoq(),
          customSpec,
          leadTime,
        ],
        features: paperHighlights,
        sizes: ["180ml", "250ml", "350ml", "450ml", "550ml"],
        customizable: true,
        emoji: "🥤",
        image: "/images/beveragePackagingProducts/ripple-wall-coffee-cups.jpg",
      },
      {
        name: "Plastic Glasses",
        slug: "plastic-glasses",
        shortDescription:
          "Premium-grade plastic glasses for cold beverages in multiple designs.",
        description:
          "Premium-grade plastic glasses for cold drinks, juices, mocktails and shakes. Available across a wide capacity range and in multiple designs — write to us for the complete design library.",
        specifications: [
          { label: "Material", value: "Premium-grade food-safe plastic" },
          { label: "Usage", value: "Cold beverages" },
          { label: "Designs", value: "Multiple — click for more designs" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Crystal-clear visibility",
          "Shatter-resistant",
          "Multiple design library",
          "Custom branding available",
          "Stackable",
        ],
        sizes: [
          "200ml",
          "250ml",
          "300ml",
          "350ml",
          "400ml",
          "500ml",
          "620ml",
        ],
        customizable: true,
        emoji: "🥃",
        image: "/images/beveragePackagingProducts/plastic-glasses.jpg",
      },
      {
        name: "Glass Delivery Trays",
        slug: "glass-delivery-trays",
        shortDescription:
          "Cardboard carriers to deliver one or two glasses safely.",
        description:
          "Sturdy cardboard delivery trays designed to carry filled cups/glasses without spillage. Available in one-glass and two-glass formats for cafés, juice corners and dessert shops.",
        specifications: [
          { label: "Material", value: "Corrugated paperboard" },
          { label: "Usage", value: "Single & paired glass delivery" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Spill-resistant snug fit",
          "Lightweight & stackable",
          "Custom brand printing",
          "Eco-friendly material",
          "Quick-fold construction",
        ],
        sizes: ["1-glass tray", "2-glass tray"],
        customizable: true,
        emoji: "🥤",
        image: "/images/beveragePackagingProducts/glass-delivery-trays.jpg",
      },
      {
        name: "Cup Lids",
        slug: "cup-lids",
        shortDescription:
          "Lids in plastic, sugarcane and paper — sipper, dome and centre-hole designs.",
        description:
          "Cup lids across three materials (plastic, sugarcane and paper) and three design styles (sipper, dome and centre hole). Compatible with 80mm and 90mm cup mouths.",
        specifications: [
          { label: "Materials", value: "Plastic / Sugarcane / Paper" },
          { label: "Designs", value: "Sipper, Dome, Centre hole" },
          { label: "Compatibility", value: "80mm and 90mm cups" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Sipper, dome and centre-hole designs",
          "Three material options",
          "Tight snap-fit seal",
          "Eco-friendly options",
          "Stackable",
        ],
        sizes: [
          "Sugarcane — 80mm",
          "Sugarcane — 90mm",
          "Dome — 80mm",
          "Dome — 90mm",
          "Paper — 80mm",
          "Paper — 90mm",
        ],
        customizable: true,
        emoji: "🥤",
        image: "/images/beveragePackagingProducts/cup-lids.jpg",
      },
      {
        name: "Cup Holders",
        slug: "cup-holders",
        shortDescription:
          "Multi-cup carrier trays for takeaway and delivery.",
        description:
          "Cardboard cup holders that carry one, two or four filled cups securely. Perfect for café delivery, takeaway counters and event catering.",
        specifications: [
          { label: "Material", value: "Corrugated paperboard" },
          { label: "Capacity", value: "Single / Double / 4-cup" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Spill-resistant snug fit",
          "Stackable when empty",
          "Custom brand printing",
          "Eco-friendly material",
          "Quick-fold construction",
        ],
        sizes: ["Single cup", "Double cup", "4-cup holder"],
        customizable: true,
        emoji: "🥤",
        image: "/images/beveragePackagingProducts/cup-holders.jpg",
      },
      {
        name: "Straws",
        slug: "straws",
        shortDescription:
          "Paper, rice husk and PLA straws in multiple diameters.",
        description:
          "Eco-friendly drinking straws available in three materials — paper, rice husk and PLA — across four diameter options for cold drinks, juices, milkshakes and bubble tea.",
        specifications: [
          { label: "Materials", value: "Paper / Rice husk / PLA" },
          { label: "Diameters", value: "6 / 8 / 10 / 12 mm" },
          stdMoq("10,000 units"),
          customSpec,
        ],
        features: [
          "Three material options",
          "Multiple diameter options",
          "Plastic-free alternatives",
          "Custom printing on paper straws",
          "Food-safe certified",
        ],
        sizes: ["6mm dia", "8mm dia", "10mm dia", "12mm dia"],
        customizable: true,
        emoji: "🧉",
        image: "/images/beveragePackagingProducts/straws.jpg",
      },
    ],
  },

  // ─── 2. Paper Containers ──────────────────────────────────────────────────
  {
    name: "Paper Containers",
    slug: "paper-containers",
    shortDescription:
      "Round, rectangular and square paper containers for hot meals and curries.",
    image: "/images/takeaway-paper-containers.jpg",
    icon: "🥡",
    products: [
      {
        name: "Round Paper Containers",
        slug: "round-paper-containers",
        shortDescription:
          "Round paper containers in white and kraft — same designs and sizes across both.",
        description:
          "Sturdy round paper containers available in both white and kraft finishes (same designs and sizes). PE-coated for leak resistance, ideal for curries, dals, chutneys and gravies. Compatible with paper or plastic lids.",
        specifications: [
          { label: "Material", value: "Food-grade paperboard with PE liner" },
          { label: "Finishes", value: "White / Kraft" },
          { label: "Lid Type", value: "Paper or plastic compatible" },
          stdMoq(),
          customSpec,
          leadTime,
        ],
        features: [
          "Available in white & kraft finishes",
          "PE-coated leak-proof",
          "Wide capacity range",
          "Lid options included",
          "Custom branded prints",
        ],
        sizes: [
          "40ml",
          "100ml",
          "150ml",
          "180ml",
          "250ml",
          "300ml",
          "350ml",
          "500ml",
          "700ml",
          "750ml",
          "900ml",
          "1000ml",
          "1200ml",
          "1500ml",
          "2000ml",
          "2500ml",
        ],
        customizable: true,
        emoji: "🥣",
        image: "/images/paperContainers/round-paper-containers.jpg",
      },
      {
        name: "Rectangular Paper Containers",
        slug: "rectangular-paper-containers",
        shortDescription:
          "Rectangular paper containers with lid for full meals.",
        description:
          "Rectangular paper containers built for full meals — biryani, rice bowls, noodles and combination meals. Compatible with paper or plastic lids.",
        specifications: [
          { label: "Material", value: "Food-grade paperboard with PE liner" },
          { label: "Lid Type", value: "Paper or plastic compatible" },
          stdMoq(),
          customSpec,
          leadTime,
        ],
        features: [
          "PE-coated leak-proof",
          "Full-meal capacity",
          "Lid options included",
          "Custom branded prints",
          "Stackable",
        ],
        sizes: ["450ml", "650ml", "750ml", "1000ml", "1500ml"],
        customizable: true,
        emoji: "🥡",
        image: "/images/paperContainers/rectangular-paper-containers.jpg",
      },
      {
        name: "Square Paper Containers",
        slug: "square-paper-containers",
        shortDescription:
          "Square paper containers with snap-on lid.",
        description:
          "Square paper containers with snap-on lids. Useful for desserts, salads and dry-snack portions.",
        specifications: [
          { label: "Material", value: "Food-grade paperboard with PE liner" },
          { label: "Lid Type", value: "Snap-on" },
          stdMoq(),
          customSpec,
          leadTime,
        ],
        features: [
          "PE-coated leak-proof",
          "Snap-fit lid",
          "Stackable",
          "Eco-friendly",
          "Custom branded prints",
        ],
        sizes: ["250ml", "500ml", "750ml", "1000ml"],
        customizable: true,
        emoji: "🍱",
        image: "/images/paperContainers/square-paper-containers.jpg",
      },
    ],
  },

  // ─── 3. Premium Plastic Containers ────────────────────────────────────────
  {
    name: "Premium Plastic Containers",
    slug: "premium-plastic-containers",
    shortDescription:
      "Plastic takeaway containers — RO/RE series, round, rectangular and tamper-proof.",
    image: "/images/takeaway-plastic-containers.jpg",
    icon: "🍱",
    products: [
      {
        name: "Plastic Takeaway — RO Series",
        slug: "plastic-ro-series",
        shortDescription:
          "Round plastic takeaway containers in the popular RO Series.",
        description:
          "Round plastic takeaway containers in the RO Series — wide capacity range with tight-fit lids included.",
        specifications: [
          { label: "Series", value: "RO (Round)" },
          { label: "Material", value: "Food-grade plastic" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Leak-proof tight-fit lid",
          "Microwave-safe",
          "Stackable",
          "Custom branded prints",
          "Multiple capacities",
        ],
        sizes: ["RE", "16 Oz", "24 Oz", "32 Oz", "40 Oz", "48 Oz"],
        customizable: true,
        emoji: "🍲",
        image: "/images/premiumPlasticContainers/plastic-ro-series.jpg",
      },
      {
        name: "Plastic Takeaway — RE Series",
        slug: "plastic-re-series",
        shortDescription:
          "Rectangular plastic takeaway containers in the RE Series.",
        description:
          "Rectangular plastic takeaway containers in the RE Series — full-meal capacities with snug-fit lids.",
        specifications: [
          { label: "Series", value: "RE (Rectangular)" },
          { label: "Material", value: "Food-grade plastic" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Leak-proof tight-fit lid",
          "Microwave-safe",
          "Stackable",
          "Custom branded prints",
          "Multiple capacities",
        ],
        sizes: ["12 Oz", "16 Oz", "24 Oz", "28 Oz", "32 Oz", "38 Oz"],
        customizable: true,
        emoji: "🥡",
        image: "/images/premiumPlasticContainers/plastic-re-series.jpg",
      },
      {
        name: "Round Plastic Containers",
        slug: "round-plastic-containers",
        shortDescription:
          "Standalone round plastic containers across a wide capacity range.",
        description:
          "Round plastic containers in a wide range of capacities — ideal for dals, gravies, curries and chutneys.",
        specifications: [
          { label: "Shape", value: "Round" },
          { label: "Material", value: "Food-grade plastic" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Microwave-safe",
          "Leak-proof",
          "Stackable",
          "Custom branded",
          "Multiple capacities",
        ],
        sizes: ["2", "4", "8", "10", "16", "20", "25", "34", "50"],
        customizable: true,
        emoji: "🥣",
        image: "/images/premiumPlasticContainers/round-plastic-containers.jpg",
      },
      {
        name: "Rectangular Plastic Containers",
        slug: "rectangular-plastic-containers",
        shortDescription:
          "Rectangular plastic containers from 500ml to 1500ml.",
        description:
          "Rectangular plastic containers from 500ml to 1500ml — for biryanis, noodles, full meals and combinations.",
        specifications: [
          { label: "Shape", value: "Rectangular" },
          { label: "Material", value: "Food-grade plastic" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Microwave-safe",
          "Leak-proof",
          "Stackable",
          "Custom branded",
          "Multiple capacities",
        ],
        sizes: ["500ml", "600ml", "650ml", "750ml", "1000ml", "1500ml"],
        customizable: true,
        emoji: "🥡",
        image: "/images/premiumPlasticContainers/rectangular-plastic-containers.jpg",
      },
      {
        name: "Tamper-Proof — RO Series",
        slug: "tamper-proof-ro-series",
        shortDescription:
          "Round tamper-evident plastic containers for delivery.",
        description:
          "Round plastic containers with break-away tab seals — once opened, the seal is destroyed, giving customers full confidence the food was not tampered with during delivery.",
        specifications: [
          { label: "Series", value: "RO (Round)" },
          { label: "Security", value: "Break-away tab" },
          { label: "Material", value: "Food-grade plastic" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Visible tamper evidence",
          "Strong leak-proof seal",
          "Microwave-safe",
          "Custom branded",
          "Stackable",
        ],
        sizes: ["16 Oz", "24 Oz", "32 Oz"],
        customizable: true,
        emoji: "🔒",
        image: "/images/premiumPlasticContainers/tamper-proof-ro-series.jpg",
      },
      {
        name: "Tamper-Proof — RE Series",
        slug: "tamper-proof-re-series",
        shortDescription:
          "Rectangular tamper-evident plastic containers for delivery.",
        description:
          "Rectangular plastic containers with break-away tab seals for tamper-evident delivery — ideal for cloud kitchens and online food brands.",
        specifications: [
          { label: "Series", value: "RE (Rectangular)" },
          { label: "Security", value: "Break-away tab" },
          { label: "Material", value: "Food-grade plastic" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Visible tamper evidence",
          "Strong leak-proof seal",
          "Microwave-safe",
          "Custom branded",
          "Stackable",
        ],
        sizes: ["16 Oz", "24 Oz", "28 Oz", "32 Oz"],
        customizable: true,
        emoji: "🔒",
        image: "/images/premiumPlasticContainers/tamper-proof-re-series.jpg",
      },
    ],
  },

  // ─── 4. Bakery Packaging ──────────────────────────────────────────────────
  {
    name: "Bakery Packaging",
    slug: "bakery-packaging",
    shortDescription:
      "Cake boxes, pastry trays, cookie boxes, dessert jars and brownie boxes.",
    image: "/images/bakery-packaging.jpg",
    icon: "🎂",
    products: [
      {
        name: "Cake Boxes",
        slug: "cake-boxes",
        shortDescription:
          "Tall, sturdy cake boxes that protect tiered and decorated cakes.",
        description:
          "Tall, sturdy cake boxes engineered to protect tiered, decorated and frosted cakes during transit. Reinforced base prevents collapse.",
        specifications: [
          { label: "Material", value: "Coated paperboard / Corrugated" },
          { label: "Window", value: "PET window option" },
          stdMoq("3,000 units"),
          customSpec,
        ],
        features: [
          "Strong reinforced base",
          "Window display option",
          "Custom branded prints",
          "Easy assembly",
          "Stackable",
        ],
        sizes: ["6\"x6\"", "8\"x8\"", "10\"x10\"", "12\"x12\""],
        customizable: true,
        emoji: "🎂",
        // image: "/images/products/cake-boxes.jpg",
      },
      {
        name: "Cake Slice Boxes",
        slug: "cake-slice-boxes",
        shortDescription:
          "Wedge-shaped boxes for individual cake slices with secure closure.",
        description:
          "Wedge-shaped boxes designed for individual cake slices. Secure closure plus optional window keeps the slice fresh and visible.",
        specifications: [
          { label: "Shape", value: "Wedge" },
          { label: "Window", value: "Optional PET window" },
          stdMoq("3,000 units"),
          customSpec,
        ],
        features: [
          "Tailored slice shape",
          "Window display option",
          "Custom branding",
          "Eco-friendly",
          "Easy carry handle option",
        ],
        sizes: ["Standard slice"],
        customizable: true,
        emoji: "🍰",
        // image: "/images/products/cake-slice-boxes.jpg",
      },
      {
        name: "Pastry Boxes",
        slug: "pastry-boxes",
        shortDescription: "Premium pastry boxes for cupcakes and pastries.",
        description:
          "Premium pastry boxes with optional window panels — perfect for cupcakes, eclairs, cheesecakes and patisserie items.",
        specifications: [
          { label: "Material", value: "Premium coated paperboard" },
          { label: "Window", value: "PET window optional" },
          stdMoq("3,000 units"),
          customSpec,
        ],
        features: [
          "Premium finish",
          "Window display options",
          "Custom branded prints",
          "Multiple compartment options",
          "Easy assembly",
        ],
        sizes: ["1pc", "2pc", "4pc", "6pc"],
        customizable: true,
        emoji: "🧁",
        // image: "/images/products/pastry-boxes.jpg",
      },
      {
        name: "Pastry Trays",
        slug: "pastry-trays",
        shortDescription:
          "Open trays for pastry display and counter-service serving.",
        description:
          "Open trays designed for pastry display and counter-service serving — easy access while keeping pastries presentable.",
        specifications: [
          { label: "Material", value: "Food-grade paperboard" },
          { label: "Style", value: "Open tray" },
          stdMoq("3,000 units"),
          customSpec,
        ],
        features: [
          "Counter-friendly design",
          "Easy plating",
          "Custom branded options",
          "Eco-friendly",
          "Stackable",
        ],
        sizes: ["Small", "Medium", "Large"],
        customizable: true,
        emoji: "🥐",
        // image: "/images/products/pastry-trays.jpg",
      },
      {
        name: "Cupcake Boxes",
        slug: "cupcake-boxes",
        shortDescription:
          "Window-front boxes that hold cupcakes upright with paired inserts.",
        description:
          "Window-front boxes that hold cupcakes upright — supplied with matching inserts to prevent toppling during delivery.",
        specifications: [
          { label: "Window", value: "PET front window" },
          { label: "Inserts Included", value: "Yes" },
          stdMoq("3,000 units"),
          customSpec,
        ],
        features: [
          "Cupcake-safe inserts",
          "Window display",
          "Custom branding",
          "Multiple cupcake counts",
          "Easy assembly",
        ],
        sizes: ["1pc", "2pc", "4pc", "6pc", "12pc"],
        customizable: true,
        emoji: "🧁",
        // image: "/images/products/cupcake-boxes.jpg",
      },
      {
        name: "Cupcake Inserts",
        slug: "cupcake-inserts",
        shortDescription: "Replacement paperboard inserts for cupcake boxes.",
        description:
          "Replacement paperboard inserts for cupcake boxes. Holds 1, 2, 4, 6 or 12 cupcakes securely in their compartments.",
        specifications: [
          { label: "Material", value: "Paperboard" },
          { label: "Capacity", value: "1 / 2 / 4 / 6 / 12 cups" },
          stdMoq("5,000 units"),
        ],
        features: [
          "Tight cupcake fit",
          "Reusable",
          "Multiple capacities",
          "Lightweight",
          "Eco-friendly",
        ],
        sizes: ["1", "2", "4", "6", "12"],
        customizable: false,
        emoji: "📐",
        // image: "/images/products/cupcake-inserts.jpg",
      },
      {
        name: "Macaron Boxes",
        slug: "macaron-boxes",
        shortDescription: "Premium boxes designed for fragile macarons.",
        description:
          "Premium presentation boxes with custom inserts to keep delicate macarons aligned and undamaged.",
        specifications: [
          { label: "Inserts", value: "Yes — fitted" },
          { label: "Material", value: "Premium coated paperboard" },
          stdMoq("3,000 units"),
          customSpec,
        ],
        features: [
          "Macaron-shaped inserts",
          "Premium presentation",
          "Custom branding",
          "Window option",
          "Easy assembly",
        ],
        sizes: ["6pc", "12pc", "24pc"],
        customizable: true,
        emoji: "🍪",
        // image: "/images/products/macaron-boxes.jpg",
      },
      {
        name: "Cookie Boxes",
        slug: "cookie-boxes",
        shortDescription: "Sturdy boxes that protect cookies from breaking.",
        description:
          "Sturdy cookie boxes available in multiple shapes with optional window. Holds cookies securely without crumbling.",
        specifications: [
          { label: "Material", value: "Coated paperboard" },
          { label: "Window", value: "Optional" },
          stdMoq("3,000 units"),
          customSpec,
        ],
        features: [
          "Cookie-safe construction",
          "Custom branding",
          "Window display option",
          "Eco-friendly",
          "Stackable",
        ],
        sizes: ["Small", "Medium", "Large"],
        customizable: true,
        emoji: "🍪",
        // image: "/images/products/cookie-boxes.jpg",
      },
      {
        name: "Chocolate Boxes",
        slug: "chocolate-boxes",
        shortDescription: "Luxury chocolate boxes with premium finishes.",
        description:
          "Luxury chocolate boxes featuring foil stamping, embossing and matte/gloss finishes. Custom inserts available for assortment trays.",
        specifications: [
          { label: "Material", value: "Premium rigid paperboard" },
          { label: "Finishes", value: "Foil / Emboss / Matte / Gloss" },
          stdMoq("2,000 units"),
          customSpec,
        ],
        features: [
          "Luxury finishes",
          "Custom inserts",
          "Magnetic closures available",
          "Premium gift presentation",
          "Custom branding",
        ],
        sizes: ["6pc", "12pc", "24pc"],
        customizable: true,
        emoji: "🍫",
        // image: "/images/products/chocolate-boxes.jpg",
      },
      {
        name: "Dessert Jars",
        slug: "dessert-jars",
        shortDescription:
          "Clear plastic or glass jars showcasing layered desserts.",
        description:
          "Clear plastic or glass jars perfect for showcasing layered desserts, mousses, parfaits and trifles.",
        specifications: [
          { label: "Material", value: "PET / Glass" },
          { label: "Lid", value: "Snap-fit / screw cap" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Crystal clear visibility",
          "Tight seal lid",
          "Stackable",
          "Custom labels",
          "Reusable glass option",
        ],
        sizes: ["120ml", "200ml", "350ml"],
        customizable: true,
        emoji: "🍮",
        // image: "/images/products/dessert-jars.jpg",
      },
      {
        name: "Donut Boxes",
        slug: "donut-boxes",
        shortDescription:
          "Wide flat boxes designed to hold a half-dozen or dozen donuts.",
        description:
          "Wide flat boxes designed to hold half-dozen or dozen donuts without overlap. Window options for visual appeal.",
        specifications: [
          { label: "Capacity", value: "6 / 12 donuts" },
          { label: "Window", value: "Optional" },
          stdMoq("3,000 units"),
          customSpec,
        ],
        features: [
          "Wide flat design",
          "Window display option",
          "Custom branding",
          "Easy assembly",
          "Stackable",
        ],
        sizes: ["6pc", "12pc"],
        customizable: true,
        emoji: "🍩",
        // image: "/images/products/donut-boxes.jpg",
      },
      {
        name: "Brownie Boxes",
        slug: "brownie-boxes",
        shortDescription:
          "Compact boxes for brownie squares, blondies and bar bakes.",
        description:
          "Compact boxes sized for brownie squares, blondies and bar bakes — protects the topping while presenting it elegantly.",
        specifications: [
          { label: "Material", value: "Coated paperboard" },
          { label: "Window", value: "Optional" },
          stdMoq("3,000 units"),
          customSpec,
        ],
        features: [
          "Brownie-square fit",
          "Window display option",
          "Custom branding",
          "Eco-friendly",
          "Stackable",
        ],
        sizes: ["1pc", "2pc", "4pc"],
        customizable: true,
        emoji: "🍫",
        // image: "/images/products/brownie-boxes.jpg",
      },
    ],
  },

  // ─── 5. Fast Food Packaging ───────────────────────────────────────────────
  {
    name: "Fast Food Packaging",
    slug: "fast-food-packaging",
    shortDescription:
      "Burger boxes, sandwich wraps, pizza boxes, fries cones and meal combos.",
    image: "/images/fast-food-packaging.jpg",
    icon: "🍔",
    products: [
      {
        name: "Burger Boxes",
        slug: "burger-boxes",
        shortDescription:
          "Insulated burger boxes that keep buns soft and fillings warm.",
        description:
          "Insulated burger boxes that maintain temperature while preventing soggy buns. Hinged single-piece design speeds up service.",
        specifications: [
          { label: "Material", value: "Coated paperboard" },
          { label: "Style", value: "Hinged clamshell" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Heat retention",
          "Vented lid options",
          "Custom branding",
          "Eco-friendly",
          "One-piece design",
        ],
        sizes: ["Small", "Regular", "Large"],
        customizable: true,
        emoji: "🍔",
        // image: "/images/products/burger-boxes.jpg",
      },
      {
        name: "Sandwich Boxes",
        slug: "sandwich-boxes",
        shortDescription:
          "Triangular and rectangular boxes for sandwiches and sub-rolls.",
        description:
          "Triangular and rectangular boxes designed to fit standard sandwiches and sub-rolls. Window options showcase fillings.",
        specifications: [
          { label: "Style", value: "Triangle / Rectangle" },
          { label: "Window", value: "Optional" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Sandwich-fit design",
          "Window display option",
          "Custom branding",
          "Grease-resistant",
          "Eco-friendly",
        ],
        sizes: ["Small", "Regular", "Sub"],
        customizable: true,
        emoji: "🥪",
        // image: "/images/products/sandwich-boxes.jpg",
      },
      {
        name: "Hot Dog Trays",
        slug: "hot-dog-trays",
        shortDescription:
          "Open boat-style trays sized for hot dogs and sausage rolls.",
        description:
          "Open boat-style trays sized for hot dogs and sausage rolls. Single-piece quick-fold construction.",
        specifications: [
          { label: "Style", value: "Open boat" },
          { label: "Material", value: "Coated paperboard" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Hot-dog fit",
          "Quick fold design",
          "Custom branding",
          "Grease-resistant",
          "Eco-friendly",
        ],
        sizes: ["Small", "Regular", "Jumbo"],
        customizable: true,
        emoji: "🌭",
        // image: "/images/products/hot-dog-trays.jpg",
      },
      {
        name: "Wrap / Roll Packaging",
        slug: "wrap-roll-packaging",
        shortDescription:
          "Foil-laminated wraps and tube boxes for shawarmas and frankies.",
        description:
          "Foil-laminated wraps, paper sleeves and tube boxes for shawarmas, frankies, kathi rolls and tortilla wraps.",
        specifications: [
          { label: "Material", value: "Foil laminate / Paper sleeve" },
          { label: "Style", value: "Sleeve / Wrap / Tube" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Heat retention",
          "Grease-proof",
          "Custom branding",
          "Easy unwrap design",
          "Eco-friendly options",
        ],
        sizes: ["Standard", "Large", "Jumbo"],
        customizable: true,
        emoji: "🌯",
        // image: "/images/products/wrap-roll-packaging.jpg",
      },
      {
        name: "French Fries Boxes",
        slug: "french-fries-boxes",
        shortDescription:
          "Open-top boxes and cones designed for French fries.",
        description:
          "Open-top fries boxes and cones perfect for QSR menus, food courts and street food carts.",
        specifications: [
          { label: "Style", value: "Box / Cone / Cup" },
          { label: "Material", value: "Coated paperboard" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Multiple form factors",
          "Custom branding",
          "Grease-resistant",
          "Eco-friendly",
          "Stackable",
        ],
        sizes: ["Small", "Medium", "Large"],
        customizable: true,
        emoji: "🍟",
        // image: "/images/products/french-fries-boxes.jpg",
      },
      {
        name: "Chicken Bucket Boxes",
        slug: "chicken-bucket-boxes",
        shortDescription:
          "KFC-style buckets for fried chicken and family meals.",
        description:
          "Heavy-duty paperboard buckets in classic chicken-bucket form. Available with paper or plastic lids.",
        specifications: [
          { label: "Style", value: "Bucket with lid" },
          { label: "Material", value: "Heavy-duty paperboard" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Heavy-duty walls",
          "Lid included",
          "Custom branding",
          "Stackable",
          "Eco-friendly",
        ],
        sizes: ["6pc", "9pc", "12pc"],
        customizable: true,
        emoji: "🍗",
        // image: "/images/products/chicken-bucket-boxes.jpg",
      },
      {
        name: "Popcorn Buckets",
        slug: "popcorn-buckets",
        shortDescription:
          "Cinema-style popcorn buckets in classic stripe prints or custom branding.",
        description:
          "Cinema-style popcorn buckets perfect for theatres, cinemas, kids parties and event catering.",
        specifications: [
          { label: "Style", value: "Open bucket" },
          { label: "Material", value: "Coated paperboard" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Classic cinema look",
          "Custom branding",
          "Grease-resistant interior",
          "Eco-friendly",
          "Stackable",
        ],
        sizes: ["Small", "Medium", "Large"],
        customizable: true,
        emoji: "🍿",
        // image: "/images/products/popcorn-buckets.jpg",
      },
      {
        name: "Meal Combo Boxes",
        slug: "meal-combo-boxes",
        shortDescription:
          "Multi-compartment combo boxes for burger+fries+drink meals.",
        description:
          "Multi-compartment combo boxes that hold a burger, fries, drink and dip in one carry-friendly tray.",
        specifications: [
          { label: "Style", value: "Multi-compartment carry tray" },
          { label: "Material", value: "Coated paperboard" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "All-in-one solution",
          "Sturdy carry handle",
          "Custom branding",
          "Eco-friendly",
          "Easy assembly",
        ],
        sizes: ["Small Combo", "Family Combo"],
        customizable: true,
        emoji: "🍔",
        // image: "/images/products/meal-combo-boxes.jpg",
      },
      {
        name: "Pizza Boxes",
        slug: "pizza-boxes",
        shortDescription:
          "Corrugated pizza boxes in 7\", 9\", 12\" and 16\" sizes.",
        description:
          "Corrugated pizza boxes engineered for heat retention, grease resistance and stackability — the standard for pizzeria delivery.",
        specifications: [
          { label: "Material", value: "Corrugated kraft" },
          { label: "Style", value: "Auto-lock pizza box" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Heat retention",
          "Stackable design",
          "Custom branding",
          "Eco-friendly",
          "Auto-lock construction",
        ],
        sizes: ["7\"", "9\"", "12\"", "16\""],
        customizable: true,
        emoji: "🍕",
        // image: "/images/products/pizza-boxes.jpg",
      },
      {
        name: "Pizza Slice Boxes",
        slug: "pizza-slice-boxes",
        shortDescription:
          "Single-slice pizza boxes for grab-and-go counters.",
        description:
          "Single-slice pizza boxes designed for grab-and-go counters and food courts. Wedge-shaped to fit one slice perfectly.",
        specifications: [
          { label: "Shape", value: "Wedge / Triangle" },
          { label: "Material", value: "Corrugated paperboard" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Single slice fit",
          "Quick service",
          "Custom branding",
          "Grease-resistant",
          "Eco-friendly",
        ],
        sizes: ["Standard slice"],
        customizable: true,
        emoji: "🍕",
        // image: "/images/products/pizza-slice-boxes.jpg",
      },
    ],
  },

  // ─── 6. Meal Trays and Combo Boxes ────────────────────────────────────────
  {
    name: "Meal Trays and Combo Boxes",
    slug: "meal-trays-combo-boxes",
    shortDescription:
      "Multi-compartment meal trays in plastic, sugarcane and corn starch.",
    image: "/images/bowls-and-plates.jpg",
    icon: "🍽️",
    products: [
      {
        name: "Plastic Meal Trays",
        slug: "plastic-meal-trays",
        shortDescription:
          "Multi-compartment plastic meal trays with lid.",
        description:
          "Multi-compartment plastic meal trays — 2 to 8 compartments with matching lids. Built for combination meals, thalis and ready-to-eat formats.",
        specifications: [
          { label: "Material", value: "Food-grade plastic" },
          { label: "Compartments", value: "2 / 3 / 4 / 5 / 8" },
          { label: "Lid", value: "Included" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Multiple compartment counts",
          "Lid included",
          "Microwave-safe",
          "Stackable",
          "Custom branded",
        ],
        sizes: ["2CP", "3CP", "4CP", "5CP", "8CP with lid"],
        customizable: true,
        emoji: "🍱",
        image: "/images/mealTraysandComboBoxes/plastic-meal-trays.jpg",
      },
      {
        name: "Sugarcane Meal Trays",
        slug: "sugarcane-meal-trays",
        shortDescription:
          "Compostable sugarcane meal trays in 2 to 8 compartments.",
        description:
          "Multi-compartment meal trays made from bagasse (sugarcane fibre) — 100% compostable. Suitable for hot meals, biryanis and combos.",
        specifications: [
          { label: "Material", value: "Bagasse (sugarcane fibre)" },
          { label: "Compartments", value: "2 / 3 / 4 / 5 / 6 / 8" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "100% compostable",
          "Multiple compartment counts",
          "Microwave-safe",
          "Hot-meal stable",
          "Eco-friendly",
        ],
        sizes: ["2CP", "3CP", "4CP", "5CP", "6CP", "8CP"],
        customizable: true,
        emoji: "🌱",
        image: "/images/mealTraysandComboBoxes/sugarcane-meal-trays.jpg",
      },
      {
        name: "Corn Starch Meal Trays",
        slug: "corn-starch-meal-trays",
        shortDescription:
          "Biodegradable corn starch meal trays.",
        description:
          "Meal trays made from biodegradable corn starch — a plastic-free, plant-based alternative for combination meals and ready-to-eat dishes.",
        specifications: [
          { label: "Material", value: "Corn starch (PLA blend)" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Plant-based material",
          "Biodegradable",
          "Microwave-safe",
          "Eco-friendly",
          "Custom branded",
        ],
        sizes: ["Standard sizes"],
        customizable: true,
        emoji: "🌽",
        image: "/images/mealTraysandComboBoxes/corn-starch-meal-trays.jpg",
      },
    ],
  },

  // ─── 7. Premium Aluminum Containers ───────────────────────────────────────
  {
    name: "Premium Aluminum Containers",
    slug: "premium-aluminum-containers",
    shortDescription:
      "Square, rectangular and round premium aluminum containers for hot meals.",
    image: "/images/alluminum-packaging.jpg",
    icon: "🍱",
    products: [
      {
        name: "Square Aluminum Containers",
        slug: "square-aluminum-containers",
        shortDescription:
          "Premium square aluminum containers in three capacities.",
        description:
          "Premium square aluminum containers designed for hot meals, gravies and curries. Sturdy walls, heat-resistant and freezer-safe.",
        specifications: [
          { label: "Shape", value: "Square" },
          { label: "Material", value: "Food-grade aluminum" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Heat-resistant",
          "Freezer-safe",
          "Oven-safe",
          "Recyclable",
          "Premium build",
        ],
        sizes: ["220ml", "300ml", "420ml"],
        customizable: true,
        emoji: "🟦",
        image: "/images/premiumAluminumContainers/square-aluminum-containers.jpg",
      },
      {
        name: "Rectangular Aluminum Containers",
        slug: "rectangular-aluminum-containers",
        shortDescription:
          "Premium rectangular aluminum containers in 11 sizes (345–4670 ml).",
        description:
          "Rectangular aluminum containers across a wide capacity range — from small portions to bulk catering trays. Strong, leak-resistant and freezer-to-oven safe.",
        specifications: [
          { label: "Shape", value: "Rectangular" },
          { label: "Material", value: "Food-grade aluminum" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Wide capacity range",
          "Freezer-to-oven safe",
          "Leak-resistant rolled rim",
          "Recyclable",
          "Premium build",
        ],
        sizes: [
          "345ml",
          "475ml",
          "580ml",
          "680ml",
          "750ml",
          "930ml",
          "1050ml",
          "1580ml",
          "2200ml",
          "3500ml",
          "4670ml",
        ],
        customizable: true,
        emoji: "🟧",
        image: "/images/premiumAluminumContainers/rectangular-aluminum-containers.jpg",
      },
      {
        name: "Round Aluminum Containers",
        slug: "round-aluminum-containers",
        shortDescription:
          "Premium round aluminum containers in 11 sizes (420–4000 ml).",
        description:
          "Round aluminum containers from small dessert portions to large catering bowls. Premium build with full freezer-to-oven range.",
        specifications: [
          { label: "Shape", value: "Round" },
          { label: "Material", value: "Food-grade aluminum" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Wide capacity range",
          "Freezer-to-oven safe",
          "Leak-resistant",
          "Recyclable",
          "Premium build",
        ],
        sizes: [
          "420ml",
          "450ml",
          "520ml",
          "620ml",
          "630ml",
          "825ml",
          "960ml",
          "1370ml",
          "1700ml",
          "2500ml",
          "4000ml",
        ],
        customizable: true,
        emoji: "⚪",
        image: "/images/premiumAluminumContainers/round-aluminum-containers.jpg",
      },
    ],
  },

  // ─── 8. Food Wrapping Material ────────────────────────────────────────────
  {
    name: "Food Wrapping Material",
    slug: "food-wrapping-materials",
    shortDescription: "Butter paper, cling film and silver foil for food wrapping.",
    image: "/images/food-wrapping-materials.jpg",
    icon: "📜",
    products: [
      {
        name: "Butter Paper",
        slug: "butter-paper",
        shortDescription:
          "Food-grade butter paper — available in cut sheets and roll form.",
        description:
          "Premium food-grade butter paper for wrapping sandwiches, burgers, parathas and bakery items. Supplied in both pre-cut sheets and continuous roll form.",
        specifications: [
          { label: "Form", value: "Cut sheets / Roll" },
          { label: "Material", value: "Food-grade greaseproof paper" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Greaseproof",
          "Cut & roll formats",
          "Food-safe",
          "Custom printing on sheets",
          "Eco-friendly",
        ],
        sizes: ["Cut sheets", "Roll"],
        customizable: true,
        emoji: "🧈",
        // image: "/images/products/butter-paper.jpg",
      },
      {
        name: "Cling Film",
        slug: "cling-film",
        shortDescription:
          "Food-grade cling film for sealing trays, bowls and produce.",
        description:
          "Food-grade transparent cling film for sealing trays, bowls and fresh produce. Tight stretch and clean cling without residue.",
        specifications: [
          { label: "Material", value: "Food-grade PE / PVC" },
          { label: "Form", value: "Roll" },
          stdMoq("Bulk roll"),
        ],
        features: [
          "Strong cling",
          "Food-safe",
          "Multiple widths",
          "Clean tear-off cutter",
          "Microwave-safe",
        ],
        sizes: ["Standard roll", "Catering roll"],
        customizable: false,
        emoji: "🍱",
        // image: "/images/products/cling-film.jpg",
      },
      {
        name: "Silver Foil",
        slug: "silver-foil",
        shortDescription:
          "Aluminum (silver) foil rolls in catering and household widths.",
        description:
          "Aluminum (silver) foil rolls for wrapping rotis, kebabs and hot food. Available in household and catering widths.",
        specifications: [
          { label: "Material", value: "Food-grade aluminum foil" },
          { label: "Form", value: "Roll" },
          stdMoq("Bulk roll"),
        ],
        features: [
          "Heat-resistant",
          "Freezer-safe",
          "Multiple widths",
          "Heavy-duty options",
          "Food-safe",
        ],
        sizes: ["Household", "Catering", "Heavy-duty"],
        customizable: false,
        emoji: "🥡",
        // image: "/images/products/silver-foil.jpg",
      },
    ],
  },

  // ─── 9. Carry Bags ────────────────────────────────────────────────────────
  {
    name: "Carry Bags",
    slug: "carry-bags",
    shortDescription:
      "Paper bags with handle, SOS bags, premium carry bags and insulated carry bags.",
    image: "/images/bags-and-carry.jpg",
    icon: "🛍️",
    products: [
      {
        name: "Paper Bags with Handle",
        slug: "paper-bags-with-handle",
        shortDescription:
          "Kraft paper bags with twisted or flat handles.",
        description:
          "Paper carry bags with twisted or flat handles — durable, comfortable to carry and recyclable. Perfect for boutique retail and takeaway.",
        specifications: [
          { label: "Material", value: "Kraft / Coated paper" },
          { label: "Handle", value: "Twisted or flat" },
          stdMoq("3,000 units"),
          customSpec,
        ],
        features: [
          "Strong handle attachment",
          "Custom branded prints",
          "Multiple sizes",
          "Eco-friendly",
          "Reinforced base",
        ],
        sizes: ["Small", "Medium", "Large", "XL"],
        customizable: true,
        emoji: "🛍️",
        image: "/images/carryBags/paper-bags-with-handle.jpg",
      },
      {
        name: "SOS Bags (without handle)",
        slug: "sos-bags",
        shortDescription:
          "Self-Opening Square (SOS) bags without handles for takeaway counters.",
        description:
          "Self-Opening Square (SOS) kraft bags with flat bottom — stand upright on their own. Without handles, perfect for QSR takeaway and grocery bagging.",
        specifications: [
          { label: "Material", value: "Kraft paper" },
          { label: "Style", value: "SOS — flat bottom, no handle" },
          stdMoq("5,000 units"),
          customSpec,
        ],
        features: [
          "Stands upright unfilled",
          "Flat strong base",
          "Custom branding",
          "Eco-friendly",
          "Multiple sizes",
        ],
        sizes: ["Small", "Medium", "Large"],
        customizable: true,
        emoji: "📦",
        image: "/images/carryBags/sos-bags.jpg",
      },
      {
        name: "Premium Carry Bags",
        slug: "premium-carry-bags",
        shortDescription:
          "Premium printed carry bags for boutique brands and gifting.",
        description:
          "Premium carry bags with thick paperboard, ribbon or rope handles and brand-grade finishes (matte, gloss, foil). For boutique brands, gifting and luxury retail.",
        specifications: [
          { label: "Material", value: "Premium coated paperboard" },
          { label: "Handle", value: "Ribbon / Rope" },
          { label: "Finishes", value: "Matte / Gloss / Foil / Spot UV" },
          stdMoq("1,000 units"),
          customSpec,
        ],
        features: [
          "Luxury finishes",
          "Ribbon or rope handles",
          "Custom brand printing",
          "Reinforced base",
          "Foil & emboss options",
        ],
        sizes: ["Small", "Medium", "Large"],
        customizable: true,
        emoji: "🎁",
        image: "/images/carryBags/premium-carry-bags.jpg",
      },
      {
        name: "Insulated Carry Bags",
        slug: "insulated-carry-bags",
        shortDescription:
          "Thermal-lined carry bags for hot or cold food delivery.",
        description:
          "Insulated carry bags with thermal foil lining — maintains hot or cold temperatures during delivery and pick-up. Reusable for delivery riders and catering.",
        specifications: [
          { label: "Material", value: "Non-woven / Thermal foil lined" },
          { label: "Closure", value: "Velcro / Zipper" },
          { label: "MOQ", value: "500 units" },
        ],
        features: [
          "Thermal foil lining",
          "Reusable",
          "Strong carry handle",
          "Custom logo printing",
          "Multiple sizes",
        ],
        sizes: ["Small", "Medium", "Large catering"],
        customizable: true,
        emoji: "🛵",
        image: "/images/carryBags/insulated-carry-bags.jpg",
      },
    ],
  },

  // ─── 10. Cutlery ──────────────────────────────────────────────────────────
  {
    name: "Cutlery",
    slug: "cutlery",
    shortDescription:
      "Wooden and cornstarch cutlery sets, chopsticks, stirrers, toothpicks and satay sticks.",
    image: "/images/cutlery-accessories.jpg",
    icon: "🍴",
    products: [
      {
        name: "Wooden Spoon, Fork & Knife Set",
        slug: "wooden-cutlery-set",
        shortDescription:
          "Wooden spoon, fork and knife — supplied together as a set.",
        description:
          "Wooden disposable cutlery set — spoon, fork and knife — supplied together. Sturdy, food-safe and biodegradable.",
        specifications: [
          { label: "Material", value: "Birchwood" },
          { label: "Set Contents", value: "Spoon + Fork + Knife" },
          { label: "Lengths", value: "14cm / 16cm" },
          stdMoq("10,000 units"),
        ],
        features: [
          "Biodegradable wood",
          "Strong & splinter-free",
          "Two length options",
          "Heat-stable",
          "Eco-friendly",
        ],
        sizes: ["14cm", "16cm"],
        customizable: false,
        emoji: "🥄",
        // image: "/images/products/wooden-cutlery-set.jpg",
      },
      {
        name: "Chopsticks",
        slug: "chopsticks",
        shortDescription:
          "Disposable bamboo/wooden chopsticks in 21cm and 23cm.",
        description:
          "Disposable bamboo/wooden chopsticks for Asian cuisine, sushi and noodle bowls. Smooth-finished, splinter-free.",
        specifications: [
          { label: "Material", value: "Bamboo / Birch" },
          { label: "Lengths", value: "21cm / 23cm" },
          stdMoq("10,000 pairs"),
        ],
        features: [
          "Splinter-free smooth finish",
          "Hygienically paper-wrapped",
          "Two length options",
          "Strong build",
          "Eco-friendly",
        ],
        sizes: ["21cm", "23cm"],
        customizable: false,
        emoji: "🥢",
        // image: "/images/products/chopsticks.jpg",
      },
      {
        name: "Coffee Stirrer",
        slug: "coffee-stirrer",
        shortDescription:
          "Wooden coffee stirrers in 4.5\", 5.5\" and 6.5\" lengths.",
        description:
          "Wooden coffee stirrers — splinter-free, smooth finish. Available in three lengths for espresso, americano and large to-go cups.",
        specifications: [
          { label: "Material", value: "Birchwood" },
          { label: "Lengths", value: "4.5\" / 5.5\" / 6.5\"" },
          stdMoq("10,000 units"),
        ],
        features: [
          "Splinter-free",
          "Three length options",
          "Heat-stable",
          "Eco-friendly",
          "Bulk pack",
        ],
        sizes: ["4.5\"", "5.5\"", "6.5\""],
        customizable: false,
        emoji: "🥢",
        // image: "/images/products/coffee-stirrer.jpg",
      },
      {
        name: "Toothpicks",
        slug: "toothpicks",
        shortDescription: "Regular wooden toothpicks for restaurants and homes.",
        description:
          "Regular wooden toothpicks for restaurants, catering and household use. Sharp, splinter-free and individually wrapped on request.",
        specifications: [
          { label: "Material", value: "Birchwood" },
          { label: "Type", value: "Regular" },
          stdMoq("100,000 units"),
        ],
        features: [
          "Sharp tips",
          "Splinter-free",
          "Optional individual wraps",
          "Bulk pack",
          "Eco-friendly",
        ],
        sizes: ["Regular"],
        customizable: false,
        emoji: "🦷",
        // image: "/images/products/toothpicks.jpg",
      },
      {
        name: "Satay Sticks",
        slug: "satay-sticks",
        shortDescription:
          "Bamboo satay/skewer sticks for kebabs, tikka and street food.",
        description:
          "Bamboo satay sticks for kebabs, paneer tikka, satay and street food. Strong and sharp, food-safe finish.",
        specifications: [
          { label: "Material", value: "Bamboo" },
          stdMoq("10,000 units"),
        ],
        features: [
          "Strong & sharp",
          "Heat-stable",
          "Multiple lengths on request",
          "Eco-friendly",
          "Bulk pack",
        ],
        sizes: ["Standard lengths"],
        customizable: false,
        emoji: "🍢",
        // image: "/images/products/satay-sticks.jpg",
      },
      {
        name: "Cutlery Wrapper",
        slug: "cutlery-wrapper",
        shortDescription:
          "Custom wrappers/sleeves to pack cutlery sets hygienically.",
        description:
          "Custom-size paper wrappers/sleeves to pack cutlery sets hygienically. Size is built to suit the cutlery being packed.",
        specifications: [
          { label: "Material", value: "Food-grade paper" },
          { label: "Size", value: "Custom — built to suit cutlery" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Custom-fit sizing",
          "Hygienic single-use seal",
          "Custom brand printing",
          "Eco-friendly",
          "Bulk pack",
        ],
        sizes: ["As per cutlery being packed"],
        customizable: true,
        emoji: "📜",
        // image: "/images/products/cutlery-wrapper.jpg",
      },
      {
        name: "Cornstarch Spoon, Fork & Knife Set",
        slug: "cornstarch-cutlery-set",
        shortDescription:
          "Cornstarch spoon, fork and knife — supplied together.",
        description:
          "Plant-based disposable cutlery set made from cornstarch — spoon, fork and knife supplied together. Heat-stable up to 80°C, biodegradable.",
        specifications: [
          { label: "Material", value: "Corn starch (PLA blend)" },
          { label: "Set Contents", value: "Spoon + Fork + Knife" },
          { label: "Lengths", value: "14cm / 16cm" },
          stdMoq("10,000 units"),
        ],
        features: [
          "Plant-based material",
          "Biodegradable",
          "Heat-stable up to 80°C",
          "Two length options",
          "Eco-friendly",
        ],
        sizes: ["14cm", "16cm"],
        customizable: false,
        emoji: "🌽",
        // image: "/images/products/cornstarch-cutlery-set.jpg",
      },
    ],
  },

  // ─── 11. Sustainable Sugarcane Containers ─────────────────────────────────
  {
    name: "Sustainable Sugarcane Containers",
    slug: "sustainable-sugarcane-containers",
    shortDescription:
      "Compostable sugarcane bagasse containers in premium and standard ranges.",
    image: "/images/sugarcane.jpg",
    icon: "🌿",
    products: [
      {
        name: "Premium Round Sugarcane Containers",
        slug: "premium-round-sugarcane",
        shortDescription:
          "Premium round sugarcane bagasse containers — 500, 750, 1000 ml.",
        description:
          "Premium round sugarcane bagasse containers in three capacities. Sturdy walls, smooth finish — compostable and food-safe.",
        specifications: [
          { label: "Material", value: "Sugarcane bagasse" },
          { label: "Range", value: "Premium" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Premium finish",
          "Compostable",
          "Microwave-safe",
          "Hot-meal stable",
          "Custom branded",
        ],
        sizes: ["500ml", "750ml", "1000ml"],
        customizable: true,
        emoji: "🌿",
        image: "/images/sustainableSugarcaneContainers/premium-round-sugarcane.jpg",
      },
      {
        name: "Premium Rectangular Sugarcane Containers",
        slug: "premium-rectangular-sugarcane",
        shortDescription:
          "Premium rectangular sugarcane bagasse containers — 500–1000 ml.",
        description:
          "Premium rectangular sugarcane bagasse containers for full meals — biryani, noodles and rice bowls. Premium feel, compostable.",
        specifications: [
          { label: "Material", value: "Sugarcane bagasse" },
          { label: "Range", value: "Premium" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Premium finish",
          "Compostable",
          "Microwave-safe",
          "Hot-meal stable",
          "Custom branded",
        ],
        sizes: ["500ml", "650ml", "750ml", "1000ml"],
        customizable: true,
        emoji: "🌿",
        image: "/images/sustainableSugarcaneContainers/premium-rectangular-sugarcane.jpg",
      },
      {
        name: "Standard Round Sugarcane Containers",
        slug: "standard-round-sugarcane",
        shortDescription:
          "Standard round sugarcane containers — 350 ml to 2500 ml.",
        description:
          "Standard round sugarcane bagasse containers across a wide capacity range. Everyday compostable packaging for curries, dals, gravies and bulk service.",
        specifications: [
          { label: "Material", value: "Sugarcane bagasse" },
          { label: "Range", value: "Standard" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Wide capacity range",
          "Compostable",
          "Microwave-safe",
          "Hot-meal stable",
          "Custom branded",
        ],
        sizes: [
          "350ml",
          "500ml",
          "750ml",
          "1000ml",
          "1250ml",
          "1500ml",
          "2000ml",
          "2500ml",
        ],
        customizable: true,
        emoji: "🌿",
        image: "/images/sustainableSugarcaneContainers/standard-round-sugarcane.jpg",
      },
      {
        name: "Standard Rectangular Sugarcane Containers",
        slug: "standard-rectangular-sugarcane",
        shortDescription:
          "Standard rectangular sugarcane containers — 550–1000 ml.",
        description:
          "Standard rectangular sugarcane bagasse containers for full meals — biryanis, noodles, rice bowls and combos. Compostable everyday packaging.",
        specifications: [
          { label: "Material", value: "Sugarcane bagasse" },
          { label: "Range", value: "Standard" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Compostable",
          "Microwave-safe",
          "Hot-meal stable",
          "Stackable",
          "Custom branded",
        ],
        sizes: ["550ml", "650ml", "750ml", "1000ml"],
        customizable: true,
        emoji: "🌿",
        image: "/images/sustainableSugarcaneContainers/standard-rectangular-sugarcane.jpg",
      },
      {
        name: "Standard Oval Sugarcane Containers",
        slug: "standard-oval-sugarcane",
        shortDescription:
          "Standard oval sugarcane containers including a 2-compartment variant.",
        description:
          "Oval sugarcane bagasse containers — including a 2-compartment 850ml variant for combo meals. Compostable, hot-meal stable.",
        specifications: [
          { label: "Material", value: "Sugarcane bagasse" },
          { label: "Range", value: "Standard" },
          stdMoq(),
          customSpec,
        ],
        features: [
          "Oval shape",
          "2-compartment option",
          "Compostable",
          "Hot-meal stable",
          "Custom branded",
        ],
        sizes: ["500ml", "700ml", "850ml", "850ml — 2CP"],
        customizable: true,
        emoji: "🌿",
        image: "/images/sustainableSugarcaneContainers/standard-oval-sugarcane.jpg",
      },
    ],
  },

  // ─── 12. Tin Containers ───────────────────────────────────────────────────
  {
    name: "Tin Containers",
    slug: "tin-containers",
    shortDescription:
      "Premium metal tins for coffee, tea, masala, food-grade and bakery products.",
    image: "/images/tin-containers.jpg",
    icon: "🥫",
    products: [
      {
        name: "Coffee Tin Container",
        slug: "coffee-tin-container",
        shortDescription:
          "Durable metal tins for premium coffee packaging.",
        description:
          "Hard-shell metal containers offering ultimate protection and a luxury feel for premium coffee brands.",
        specifications: [
          { label: "Material", value: "Food-grade Tinplate" },
          { label: "Type", value: "Airtight lid" },
          { label: "MOQ", value: "3,000 units" },
        ],
        features: [
          "Luxury brand presentation",
          "100% recyclable metal",
          "Light & airtight seal",
          "Durable & reusable",
          "Full-color litho printing",
        ],
        sizes: ["250g", "500g"],
        customizable: true,
        emoji: "☕",
        // image: "/images/products/coffee-tin-container.jpg",
      },
      {
        name: "Tea Tin Container",
        slug: "tea-tin-container",
        shortDescription:
          "Classic metal canisters for tea storage.",
        description:
          "Elegant tin containers preserving tea quality — collectible items that double as packaging.",
        specifications: [
          { label: "Material", value: "Tinplate" },
          { label: "Internal Coating", value: "Food-grade lacquer" },
          { label: "MOQ", value: "3,000 units" },
        ],
        features: [
          "Timeless aesthetic",
          "UV protection",
          "Round / Square shapes",
          "Embossing & debossing",
          "Eco-friendly",
        ],
        sizes: ["100g", "250g"],
        customizable: true,
        emoji: "🍵",
        // image: "/images/products/tea-tin-container.jpg",
      },
      {
        name: "Masala Tin Container",
        slug: "masala-tin-container",
        shortDescription:
          "Industrial and retail tins for bulk spices.",
        description:
          "Robust tin containers suited to long-term storage of spices and spice blends.",
        specifications: [
          { label: "Material", value: "Food-grade Tin" },
          { label: "Lid Style", value: "Slip lid / Lever lid" },
          { label: "MOQ", value: "3,000 units" },
        ],
        features: [
          "Keeps spices dry & potent",
          "Rust-resistant finish",
          "Stackable design",
          "Easy clean & reuse",
          "High impact resistance",
        ],
        sizes: ["250g", "500g", "1kg"],
        customizable: true,
        emoji: "🌶️",
        // image: "/images/products/masala-tin-container.jpg",
      },
      {
        name: "Food Grade Tin",
        slug: "food-grade-tin",
        shortDescription:
          "Universal food-grade tins for various edible items.",
        description:
          "Versatile tin containers certified for direct food contact — for a wide range of dry food products.",
        specifications: [
          { label: "Certifications", value: "FDA / FSSAI compliant material" },
          { label: "Material", value: "Premium Tinplate" },
          { label: "MOQ", value: "3,000 units" },
        ],
        features: [
          "Direct food contact safe",
          "Odorless & non-toxic",
          "Superior barrier properties",
          "Custom brand colors",
          "Sustainable choice",
        ],
        sizes: ["Customizable"],
        customizable: true,
        emoji: "🥫",
        // image: "/images/products/food-grade-tin.jpg",
      },
      {
        name: "Bakery Tin Container",
        slug: "bakery-tin-container",
        shortDescription:
          "Specially sized tins for cookies, biscuits and cakes.",
        description:
          "Decorative and functional tins designed to keep bakery items fresh and prevent breakage — perfect for gifting.",
        specifications: [
          { label: "Material", value: "Food-grade Tinplate" },
          { label: "Design", value: "Decorative holiday/themed options" },
          { label: "MOQ", value: "3,000 units" },
        ],
        features: [
          "Ideal for gifting & retail",
          "Keeps products crisp",
          "Wide easy-access opening",
          "High-gloss finish",
          "Highly durable",
        ],
        sizes: ["Small Round", "Large Square", "Cookie size"],
        customizable: true,
        emoji: "🍪",
        // image: "/images/products/bakery-tin-container.jpg",
      },
    ],
  },

  // ─── 13. Standy Pouches ───────────────────────────────────────────────────
  {
    name: "Standy Pouches",
    slug: "standy-pouches",
    shortDescription:
      "High-barrier stand-up pouches for coffee, tea and masala brands.",
    image: "/images/standy-pouches.jpg",
    icon: "📦",
    products: [
      {
        name: "Coffee Standy Pouch",
        slug: "coffee-standy-pouch",
        shortDescription:
          "Premium pouches for coffee beans and ground coffee.",
        description:
          "Stand-up pouches designed specifically for coffee — degassing valves preserve aroma and freshness.",
        specifications: [
          { label: "Material", value: "Kraft / Foil laminate" },
          { label: "Special Feature", value: "One-way degassing valve" },
          { label: "MOQ", value: "10,000 units" },
        ],
        features: [
          "Maintains aroma & flavor",
          "Stand-up shelf-friendly design",
          "Resealable zipper",
          "High moisture barrier",
          "Premium matte finish options",
        ],
        sizes: ["250g", "500g", "1kg"],
        customizable: true,
        emoji: "☕",
        // image: "/images/products/coffee-standy-pouch.jpg",
      },
      {
        name: "Tea Standy Pouch",
        slug: "tea-standy-pouch",
        shortDescription:
          "Protective pouches for loose-leaf tea and tea bags.",
        description:
          "Pouches designed to shield tea from light and moisture — preserves the delicate tea profile.",
        specifications: [
          { label: "Material", value: "High-barrier laminate" },
          { label: "Seal", value: "Zip-lock" },
          { label: "MOQ", value: "10,000 units" },
        ],
        features: [
          "Aroma-lock technology",
          "Light-proof barrier",
          "Easy-tear notch",
          "Retail-ready aesthetics",
          "Food-grade certified",
        ],
        sizes: ["100g", "250g", "500g"],
        customizable: true,
        emoji: "🍵",
        // image: "/images/products/tea-standy-pouch.jpg",
      },
      {
        name: "Masala Standy Pouch",
        slug: "masala-standy-pouch",
        shortDescription:
          "Grease-proof pouches for spices and masalas.",
        description:
          "Durable pouches designed for fine spices and masalas — leak-proof construction with vibrant brand printing.",
        specifications: [
          { label: "Material", value: "Multi-layer PET/PE" },
          { label: "Barrier", value: "Odor & oil resistant" },
          { label: "MOQ", value: "10,000 units" },
        ],
        features: [
          "Leak-proof construction",
          "Vibrant brand printing",
          "Moisture-proof lining",
          "Strong seals for fine powders",
          "Hang-hole options",
        ],
        sizes: ["50g", "100g", "200g", "500g"],
        customizable: true,
        emoji: "🌶️",
        // image: "/images/products/masala-standy-pouch.jpg",
      },
    ],
  },

  // ─── 14. Tissues and Napkins ──────────────────────────────────────────────
  {
    name: "Tissues and Napkins",
    slug: "tissues-and-napkins",
    shortDescription:
      "Soft, absorbent tissues and napkins for dining, kitchen and hospitality use.",
    icon: "🧻",
    image: "/images/tissues-napkins.jpg",
    products: [
      {
        name: "Paper Napkins",
        slug: "paper-napkins",
        shortDescription:
          "Single, double, 3-ply and 4-ply paper napkins in multiple sizes.",
        description:
          "Soft, absorbent paper napkins ideal for restaurants, cafés, events and everyday use — available in single lay, double ply, 3 ply and 4 ply variants.",
        specifications: [
          { label: "Material", value: "Virgin tissue paper" },
          { label: "Ply Options", value: "Single lay, Double ply, 3 ply, 4 ply" },
          { label: "MOQ", value: "On request" },
        ],
        features: [
          "Soft and highly absorbent",
          "Multiple ply options",
          "Food-grade safe",
          "Custom printing available",
          "Suitable for HoReCa and retail",
        ],
        sizes: ["23x23", "30x30", "33x33", "43x43"],
        customizable: true,
        emoji: "🧻",
        image: "/images/tissues-napkins.jpg",
      },
      {
        name: "Kitchen HRT Roll",
        slug: "kitchen-hrt-roll",
        shortDescription:
          "Heavy-duty kitchen tissue rolls for absorbing spills and grease.",
        description:
          "High-absorbency kitchen HRT (Hand & Roll Towel) rolls designed for daily kitchen and hospitality use — strong, durable and ideal for wiping spills, drying hands and cleaning surfaces.",
        specifications: [
          { label: "Material", value: "Virgin tissue paper" },
          { label: "Type", value: "Kitchen HRT Roll" },
          { label: "MOQ", value: "On request" },
        ],
        features: [
          "High absorbency",
          "Strong wet & dry strength",
          "Perforated sheets",
          "Food-safe paper",
          "Suitable for kitchens, restaurants and households",
        ],
        sizes: [],
        customizable: true,
        emoji: "🧴",
        // image: "/images/products/kitchen-hrt-roll.jpg",
      },
      {
        name: "M Fold Napkins",
        slug: "m-fold-napkins",
        shortDescription:
          "M-fold hand towel napkins for washrooms and dispensers.",
        description:
          "Interfolded M-fold paper napkins designed for use in standard washroom dispensers — soft, absorbent and economical for high-traffic areas.",
        specifications: [
          { label: "Material", value: "Virgin tissue paper" },
          { label: "Fold", value: "M-Fold (Multifold)" },
          { label: "MOQ", value: "On request" },
        ],
        features: [
          "Dispenser-friendly fold",
          "Soft and absorbent",
          "Hygienic single-sheet dispensing",
          "Food-grade safe",
          "Ideal for washrooms and hospitality",
        ],
        sizes: [],
        customizable: true,
        emoji: "🧻",
        // image: "/images/products/m-fold-napkins.jpg",
      },
    ],
  },

  // ─── 15. Gift and Hard Boxes ──────────────────────────────────────────────
  {
    name: "Gift and Hard Boxes",
    slug: "gift-and-hard-boxes",
    shortDescription:
      "Premium gift boxes and rigid hard boxes — details coming soon.",
    icon: "🎁",
    image: "/images/gift-and-boxes.jpg",
    products: [],
  },

  // ─── 16. Other Products / Embellishments ──────────────────────────────────
  {
    name: "Other Products / Embellishments",
    slug: "other-products-embellishments",
    shortDescription:
      "Custom embellishments and other packaging extras — details coming soon.",
    icon: "✨",
    products: [],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getCategoryBySlug(slug: string): CatalogCategory | undefined {
  return catalog.find((c) => c.slug === slug);
}

export function getProductBySlug(
  slug: string
): { product: CatalogProduct; category: CatalogCategory } | undefined {
  for (const category of catalog) {
    const product = category.products.find((p) => p.slug === slug);
    if (product) return { product, category };
  }
  return undefined;
}

export function getAllProducts(): Array<
  CatalogProduct & { categoryName: string; categorySlug: string }
> {
  return catalog.flatMap((c) =>
    c.products.map((p) => ({
      ...p,
      categoryName: c.name,
      categorySlug: c.slug,
    }))
  );
}
