export type ProjectOrientation = "portrait" | "landscape";

export type Project = {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  summary: string;
  image: { src: string; alt: string; width: number; height: number };
  orientation: ProjectOrientation;
  discipline: string[];
  overview: string[];
  direction: Array<{ title: string; text: string }>;
};

/**
 * Selected work — brand, packaging, campaign, illustration and print projects.
 * Ordered as they appear in the home page deck (and the /work index).
 */
export const PROJECTS: Project[] = [
  {
    slug: "markkito",
    title: "Markkito",
    category: "Brand identity",
    tagline:
      "A safe, secure digital marketplace that turns local shops into digital shops.",
    summary:
      "Brand identity for Markkito, a digital marketplace app that helps local shops sell online — built around a friendly green mark and an approachable visual voice.",
    image: {
      src: "/assets/projects/markkito.webp",
      alt: "Delivery rider in a green uniform carrying a box of fresh groceries against a green background",
      width: 1600,
      height: 896,
    },
    orientation: "landscape",
    discipline: ["Brand identity", "Logo design", "App UI", "Art direction"],
    overview: [
      "Markkito is a safe and secure digital marketplace app that transforms local shops into digital shops, helping neighbourhood stores sell online. The identity needed to feel local and trustworthy while still reading as a modern technology product.",
      "The mark is a rounded, organic “M” that also reads as a shopkeeper’s basket, paired with a bright market green, clean sans-serif typography and the line “Beyond the market”. The system carries across the app interface, packaging and delivery uniforms.",
    ],
    direction: [
      {
        title: "The mark",
        text: "A rounded “M” built from a soft, basket-like silhouette — happy as a small app icon and just as strong as a bold stamp on packaging.",
      },
      {
        title: "The palette",
        text: "A fresh market green set against clean whites and warm neutrals, chosen to feel healthy, friendly and dependable across screen and print.",
      },
      {
        title: "The voice",
        text: "Short, confident lines — “Beyond the market” — with a warm, approachable tone carried through the app and delivery touchpoints.",
      },
    ],
  },
  {
    slug: "delone",
    title: "Delone",
    category: "Brand identity",
    tagline:
      "Letter D plus connection — an identity for a mobile accessories manufacturer.",
    summary:
      "Brand identity for Delone, a UAE manufacturer of mobile accessories and electronics — a confident monogram built from the letter D and a sign of connectivity.",
    image: {
      src: "/assets/projects/delone.webp",
      alt: "Two Delone Bluetooth car charger boxes on a desk, showing the white and black packaging and the charger inside",
      width: 1600,
      height: 1205,
    },
    orientation: "landscape",
    discipline: ["Brand identity", "Logo design", "Packaging", "Signage"],
    overview: [
      "Delone is a leading manufacturer of mobile accessories and electronic products in the United Arab Emirates. The identity proposal set out to create a unique design around the letter “D” and a sign of connectivity — “Letter D + Connection = Delone”.",
      "The result is a monogram that reads as both a letterform and a linked connection, supported by a restrained black-and-white palette, Bank Gothic Light and American Typewriter typefaces, and the line “Serving Ideas”. It scales from product packaging and in-store signage to the devices themselves.",
    ],
    direction: [
      {
        title: "The monogram",
        text: "A single “D” form that folds into a connection symbol, giving the brand one memorable silhouette across every application.",
      },
      {
        title: "The type",
        text: "Bank Gothic Light paired with American Typewriter — technical enough for electronics, warm enough for everyday accessories.",
      },
      {
        title: "The applications",
        text: "A monochrome system applied to packaging, signage and product photography so the hardware always stays the hero.",
      },
    ],
  },
  {
    slug: "nutritree",
    title: "Nutritree",
    category: "Brand identity & packaging",
    tagline:
      "Back to nature — a fresh identity for pure, cold-pressed coconut oil.",
    summary:
      "Brand identity and packaging for Nutritree, a Pune-based health and nutrition brand bringing 100% pure, cold-pressed coconut oil back to nature.",
    image: {
      src: "/assets/projects/nutritree.webp",
      alt: "Nutritree bottle of 100% pure cold-pressed virgin coconut oil on a wooden tray with fresh coconuts and a white flower",
      width: 1600,
      height: 1018,
    },
    orientation: "landscape",
    discipline: ["Brand identity", "Logo design", "Packaging", "Product mockups"],
    overview: [
      "Nutritree is a young enterprise from Pune whose story begins with nature: 100% pure, natural, cold-pressed coconut oil carefully extracted from fresh coconut milk. The brand needed an identity that preserved that purity and authenticity.",
      "The logo draws directly from the name — Nutri + Tree — with a bright green-and-orange tree mark and the line “Back To Nature”. The palette pairs fresh green and orange with the warm tones of the product photography, while a rounded wordmark gives the brand a friendly, modern shelf presence.",
    ],
    direction: [
      {
        title: "The tree",
        text: "A leaf-built tree growing up through the wordmark, making nature the central symbol of the brand.",
      },
      {
        title: "The palette",
        text: "Green and orange, extended with the soft earth tones of coconut shell and timber.",
      },
      {
        title: "The shelf",
        text: "Packaging and stationery designed to feel as pure and bright as the oil itself.",
      },
    ],
  },
  {
    slug: "hayya",
    title: "Hayya",
    category: "Brand identity",
    tagline:
      "Together + teeth + care — a warm, welcoming dental clinic identity.",
    summary:
      "Brand identity for Hayya, a multi-specialty dental care clinic in Kerala, built on the meaning of its name — better together.",
    image: {
      src: "/assets/projects/hayya.webp",
      alt: "Round Hayya Dent Care sign resting on green fern leaves",
      width: 1600,
      height: 886,
    },
    orientation: "landscape",
    discipline: ["Brand identity", "Logo design", "Signage", "Clinic collateral"],
    overview: [
      "Hayya is a startup multi-specialty dental care clinic in Kerala. The name means “better together”, which became the concept for the whole identity: “Together + Teeth + Care = Hayya”.",
      "The mark brings two figures together inside the outline of a tooth — one adult, one child — drawn in a calm green and beige palette. The system extends to clinic signage, stationery and a set of line illustrations that keep the tone gentle and approachable.",
    ],
    direction: [
      {
        title: "The equation",
        text: "Together, teeth and care combined into a single mark — the brand idea stated at a glance.",
      },
      {
        title: "The palette",
        text: "Green and beige, chosen to feel calm and welcoming for patients of every age.",
      },
      {
        title: "The system",
        text: "Line-art variations of the mark and a sturdy display face that keeps signage readable from across the street.",
      },
    ],
  },
  {
    slug: "one-touch-supply",
    title: "One Touch Supply",
    category: "Brand identity",
    tagline:
      "Everything in one touch — a bright identity for a Dubai hotel supplier.",
    summary:
      "Brand identity for One Touch Supply, a Dubai hotel supplies company serving the UAE, Qatar and China — the letter O and a hand joined into a single mark.",
    image: {
      src: "/assets/projects/one-touch-supply.webp",
      alt: "One Touch Supply identity tiles — a blue line icon and a blue hand mark on black with the wordmark",
      width: 1600,
      height: 898,
    },
    orientation: "landscape",
    discipline: ["Brand identity", "Logo design", "Print collateral", "Signage"],
    overview: [
      "One Touch Supply is a leading hotel supplies provider based in Dubai, offering amenity kits, toiletries, linens and room essentials to hospitality businesses across the UAE, Qatar and China.",
      "The concept joins the letter “O” with a hand — “Letter O + Hand = One Touch Supply” — producing a bright blue mark that feels service-minded and modern. The identity extends across stationery, brochures, storefront signage and a supporting blue palette.",
    ],
    direction: [
      {
        title: "The hand",
        text: "An “O” that doubles as a hand — a simple, friendly gesture of service and care.",
      },
      {
        title: "The blues",
        text: "A sky-blue family that speaks to fresh linen, clean water and hospitality.",
      },
      {
        title: "The collateral",
        text: "Business cards, letterheads and brochures built around a single oversized mark.",
      },
    ],
  },
  {
    slug: "bennett-designs",
    title: "Bennett Designs",
    category: "Brand identity",
    tagline:
      "A home-shaped identity for an interior design company.",
    summary:
      "Brand identity for Bennett Designs, an interior design studio — the letter B and a house combined in warm terracotta tones.",
    image: {
      src: "/assets/projects/bennett-designs.webp",
      alt: "Warm interior corner with a brown leather chair, carved wooden sideboard and leather poufs against a cinnamon wall",
      width: 1600,
      height: 1002,
    },
    orientation: "landscape",
    discipline: ["Brand identity", "Logo design", "Signage", "Interior styling"],
    overview: [
      "Bennett Designs is an interior design company whose identity begins with two simple ingredients: the letter B and a house. Combined, they form a monogram that reads as both a wordmark and a roof.",
      "The system is set in Gotham across a palette of terracotta, burnt orange and soft neutrals drawn from the materials and finishes found in the studio’s interiors. Monograms, signage and decorative marks share the same geometric language.",
    ],
    direction: [
      {
        title: "The monogram",
        text: "A “B” with a house tucked inside its curve — home and brand in one shape.",
      },
      {
        title: "The warmth",
        text: "A terracotta-to-sand palette picked to match timber, leather and plaster.",
      },
      {
        title: "The marks",
        text: "Flat icons of furniture and objects — bowls, lamps, sofas — used as secondary graphic elements.",
      },
    ],
  },
  {
    slug: "glam-allore",
    title: "Glam Allore",
    category: "Brand identity & retail",
    tagline:
      "Dress your beauty — an elegant identity for a modest fashion store.",
    summary:
      "Brand identity for Glam Allore, a women’s fashion store and destination for modest clothing in the Middle East.",
    image: {
      src: "/assets/projects/glam-allore.webp",
      alt: "Three women wearing modest dresses in deep purple, blue and embroidered black",
      width: 1600,
      height: 1001,
    },
    orientation: "landscape",
    discipline: ["Brand identity", "Logo design", "Store graphics", "Packaging"],
    overview: [
      "Glam Allore is a women’s fashion store positioning itself as the best destination for modest clothes in the Middle East. The brand needed to feel elegant, feminine and confident without losing a sense of restraint.",
      "A calligraphic floral emblem sits above the wordmark, framed by a deep burgundy and blush palette with gold accents and the line “Dress your beauty”. The identity moves from store interiors to shopping bags, stickers, stationery and garment tags.",
    ],
    direction: [
      {
        title: "The emblem",
        text: "A fine-lined floral mark that reads as a crest, a crown and a bloom all at once.",
      },
      {
        title: "The palette",
        text: "Burgundy, dusty rose and gold — rich, modest and quietly luxurious.",
      },
      {
        title: "The experience",
        text: "From the shopfront and interior signage to packaging, tags and a thank-you card that thanks customers for shopping with the store.",
      },
    ],
  },
  {
    slug: "mister-basket",
    title: "Mister Basket",
    category: "Social campaign",
    tagline:
      "Premium curated hampers, told as an Instagram and Reels campaign.",
    summary:
      "An Instagram and Reels campaign for Mister Basket, a UAE gift hamper store — deep teal, gold ribbons and a story in every box.",
    image: {
      src: "/assets/projects/mister-basket.webp",
      alt: "Hands tying a gold ribbon around a dark teal gift box",
      width: 1600,
      height: 1002,
    },
    orientation: "landscape",
    discipline: ["Social campaign", "Art direction", "Copywriting", "Content design"],
    overview: [
      "Mister Basket is an online store for premium curated gift hampers in the UAE. The campaign was designed for Instagram and Reels — a grid of posts and short videos that present each hamper as a considered, personal gift.",
      "The art direction stays consistent: dark teal boxes, gold ribbons, warm skin tones and short copy lines such as “Every ribbon holds a reason, every box holds a feeling” and “Looking for the perfect premium gift hamper in UAE?”. The result reads as one coherent feed rather than a series of adverts.",
    ],
    direction: [
      {
        title: "The grid",
        text: "A repeating palette of teal, gold and cream so the feed feels curated at a glance.",
      },
      {
        title: "The copy",
        text: "Short, warm lines that carry a feeling in a glance — written for captions, Reels and on-image type.",
      },
      {
        title: "The product",
        text: "Macro shots of ribbon, jars and boxes that make the hamper feel as good to give as to receive.",
      },
    ],
  },
  {
    slug: "hilli",
    title: "Hilli",
    category: "Packaging & mockups",
    tagline:
      "A bright shelf identity for frozen fruit and vegetables.",
    summary:
      "Packaging and mockup design for Hilli, a frozen food range — a red hexagon mark and colour-coded pouches for every fruit and vegetable.",
    image: {
      src: "/assets/projects/hilli.webp",
      alt: "Hilli frozen food pouches — strawberry and green peas flavours on a bright yellow-green field",
      width: 1600,
      height: 810,
    },
    orientation: "landscape",
    discipline: ["Packaging design", "Label design", "Food styling", "Mockups"],
    overview: [
      "Hilli is a frozen food range of fruits, vegetables and pulp pouches. Each product needed its own shelf personality while clearly belonging to one family — from strawberry and green peas to alphonso mango pulp, guava pulp, pomegranate, sweet corn, totapuri mango and sapota slices.",
      "The design is built around a red hexagonal badge, bold Latin and Arabic product names, and generous colour fields that echo the contents of each pouch. Bright yellow and green environments plus fresh ingredient photography give the range an appetising, market-fresh energy.",
    ],
    direction: [
      {
        title: "The badge",
        text: "A red hexagon holding the Hilli script — a constant across every pouch in the range.",
      },
      {
        title: "The colour",
        text: "Each pack takes the colour of what is inside, then places it on a vivid field for contrast.",
      },
      {
        title: "The range",
        text: "One system, many flavours — the shelf reads as a family at a distance and a product up close.",
      },
    ],
  },
  {
    slug: "al-galilee",
    title: "Al Galilee",
    category: "Print & brochure",
    tagline:
      "A modular brochure system built from the company’s logo pattern.",
    summary:
      "Brochure design for Al Galilee Technical Contracting LLC — a modular A4 system for an MEP and HVAC contractor, patterned from the logo.",
    image: {
      src: "/assets/projects/al-galilee.webp",
      alt: "Al Galilee brochure spread with the services list and a photo of an engineer working on a control panel",
      width: 1600,
      height: 1000,
    },
    orientation: "landscape",
    discipline: ["Brochure design", "Editorial layout", "Print production", "Art direction"],
    overview: [
      "Al Galilee Technical Contracting LLC is one of the industry’s leading names for MEP and HVAC requirements. The project set out to design an A4 brochure system that could present the company’s capabilities clearly to clients and consultants.",
      "The pages are built on a repeating geometric triangle pattern drawn from the logo, using a cool blue palette with white type and blue-tinted documentary photography. The format stays consistent across introduction, vision and mission, services and cover spreads.",
    ],
    direction: [
      {
        title: "The pattern",
        text: "A geometric triangle motif derived from the logo, used at different scales across every spread.",
      },
      {
        title: "The grid",
        text: "A calm, structured A4 layout that gives long service lists room to breathe.",
      },
      {
        title: "The imagery",
        text: "Blue-monochrome photography of engineers, equipment and sites that keeps the focus on the company’s technical work.",
      },
    ],
  },
  {
    slug: "pink-month",
    title: "Pink Month",
    category: "Illustration",
    tagline:
      "Awareness through visual storytelling.",
    summary:
      "An illustration and mobile blog concept for Pink Month — a breast cancer awareness platform built on soft blush tones, bold magenta and expressive illustration.",
    image: {
      src: "/assets/projects/pink-month.webp",
      alt: "Pink Month illustration scene with women, a smartphone blog mockup and six illustrated story tiles",
      width: 1600,
      height: 1000,
    },
    orientation: "landscape",
    discipline: ["Illustration", "Digital design", "Mobile UI", "Art direction"],
    overview: [
      "Pink Month is an awareness initiative designed to educate, inform and empower. The concept pairs a mobile-friendly blog with a set of bold, expressive illustrations that place real women at the centre of the story.",
      "The visual identity combines soft blush backgrounds with bold magenta accents and a pink-to-crimson palette. Six illustrated topics structure the content — About Pink, Prevention, Inspiration, Symptoms, Mamogram and Pinkart — each with its own characterful illustration.",
    ],
    direction: [
      {
        title: "The characters",
        text: "A cast of illustrated women of different ages and skin tones, drawn in flat, confident shapes.",
      },
      {
        title: "The palette",
        text: "Soft blush grounds the illustrations while magenta and deep red carry the message.",
      },
      {
        title: "The format",
        text: "The blog is designed mobile-first, so the story reads comfortably in a hand.",
      },
    ],
  },
  {
    slug: "harvos",
    title: "Harvos",
    category: "Packaging & label",
    tagline:
      "A decorative pickle label with a fiery, ornamental voice.",
    summary:
      "Packaging and label design for Harvos pickles — Hot Pepper and Cherry Pepper jars dressed in forest green, chilli red and ornamental florals.",
    image: {
      src: "/assets/projects/harvos.webp",
      alt: "Harvos Hot Pepper pickle jar with an illustrated chilli and floral label on a pale green background",
      width: 1600,
      height: 999,
    },
    orientation: "landscape",
    discipline: ["Packaging design", "Label design", "Illustration", "Product mockups"],
    overview: [
      "Harvos is a pickle brand with two signature products: Hot Pepper and Cherry Pepper. Each jar needed a label that felt bold and traditional yet clean enough to stand out on a modern shelf.",
      "The design pairs a deep forest-green label with red accents and delicate floral, leaf and chilli illustrations that wrap around the jar. A small gold ornament sits above the Harvos wordmark, with matching colour-coded caps and a pale grey-green backdrop for the product shots.",
    ],
    direction: [
      {
        title: "The label",
        text: "Dark green grounds the illustration while red lettering and accents carry the heat.",
      },
      {
        title: "The ornament",
        text: "Hand-drawn chillies, cherries and curling vines frame the jar and continue the band around the neck.",
      },
      {
        title: "The system",
        text: "Two flavours, one framework — the same layout shifts hue and motif for Hot Pepper and Cherry Pepper.",
      },
    ],
  },
  {
    slug: "alcazar",
    title: "Alcazar",
    category: "Print & brochure",
    tagline:
      "A story-led brochure for a Sharjah bakery since 1975.",
    summary:
      "Brochure design for Al Cazar Bakery, one of the oldest confectioneries in Sharjah — a warm, craft-focused layout showcasing its iconic bakes and pastries.",
    image: {
      src: "/assets/projects/alcazar.webp",
      alt: "Al Cazar Bakery brochure spread showing the story page alongside a photograph of hands dusting flour over dough",
      width: 1600,
      height: 1001,
    },
    orientation: "landscape",
    discipline: ["Brochure design", "Editorial layout", "Print production", "Art direction"],
    overview: [
      "Al Cazar is one of the oldest confectioneries in the Sharjah area. The brief was to create a brochure that would share the bakery’s iconic bakes and pastries with a new generation of customers.",
      "The design leans on warmth and craft: soft brown and beige tones, generous food photography of breads, eggs and pastries, and a simple storytelling structure that moves from the bakery’s history to its signature products.",
    ],
    direction: [
      {
        title: "The tone",
        text: "Warm browns, creams and natural textures that echo baked crust and paper.",
      },
      {
        title: "The spreads",
        text: "A steady rhythm of full-bleed photography and quiet, legible typography.",
      },
      {
        title: "The story",
        text: "A dedicated narrative page introducing the bakery and its craft, followed by product and menu spreads.",
      },
    ],
  },
  {
    slug: "allen-electrical",
    title: "Allen Electrical",
    category: "Print & brochure",
    tagline:
      "A corporate brochure system for an electrical services group.",
    summary:
      "Brochure design for Allen Electrical Services LLC, an electrical distribution and transmission company — bold red “What we do?” spreads, editorial collage pages and an illustrated mission, vision and goals section.",
    image: {
      src: "/assets/projects/allen-electrical.webp",
      alt: "Allen Electrical Services brochure spread headed “What we do?” in white on a red panel beside photographs of power lines and coils",
      width: 1600,
      height: 1003,
    },
    orientation: "landscape",
    discipline: ["Brochure design", "Editorial layout", "Infographic illustration", "Print production"],
    overview: [
      "Allen Electrical Services LLC is an electrical distribution and transmission company. The brochure system set out to present a complex set of capabilities in a clear, authoritative way.",
      "The design uses a strong red-and-gold palette, a bold “What we do?” contents spread with numbered service groups, collage-style photography pages and a GEPS Group section that maps mission, vision and goals as interlocking puzzle pieces.",
    ],
    direction: [
      {
        title: "The red spread",
        text: "A high-contrast contents page that turns a long service list into an easy-to-scan overview.",
      },
      {
        title: "The collage",
        text: "Cut-out photography of engineers, circuits and transmission towers arranged like an editorial scrapbook.",
      },
      {
        title: "The diagram",
        text: "Mission, vision and goals drawn as three connected puzzle pieces so the group’s purpose is understood at a glance.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
