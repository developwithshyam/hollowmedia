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
 * Concept studies: illustrative projects created to explore possible creative
 * directions. They are not client engagements, and no real clients, results or
 * awards are implied. Replace or extend this list with real case studies when
 * they are available.
 */
export const PROJECTS: Project[] = [
  {
    slug: "nocturne",
    title: "Nocturne",
    category: "Brand identity",
    tagline:
      "An identity built around silence, shadow and a single point of light.",
    summary:
      "A concept brand identity exploring restraint — one aperture, one beam, and the confidence to leave space around it.",
    image: {
      src: "/assets/work-nocturne.webp",
      alt: "Dark chrome monolith with a hollow circular aperture in a deep aubergine void",
      width: 1600,
      height: 2000,
    },
    orientation: "portrait",
    discipline: ["Brand strategy", "Visual identity", "Art direction", "Packaging"],
    overview: [
      "Nocturne began with a question: what does a brand look like when it removes everything that isn't essential? The concept strips identity down to its most durable elements — a mark, a typeface, a single gesture of light — and lets the silence between them do the talking.",
      "The system is built to live in dark rooms and quiet moments: a monogram derived from a circular aperture, a restrained palette of near-black and aubergine, and a photography direction built around one source of illumination.",
    ],
    direction: [
      {
        title: "The mark",
        text: "A hollow ring cut from a solid dark plane — a threshold rather than a symbol. It scales from a favicon to a sign without losing its tension.",
      },
      {
        title: "The surface",
        text: "Near-black stock, blind embossing and a single metallic ink. The identity is meant to be felt before it is read.",
      },
      {
        title: "The light",
        text: "A single beam frames the brand across print, packaging and screen, giving every application the same point of focus.",
      },
    ],
  },
  {
    slug: "parallax",
    title: "Parallax",
    category: "Digital experience",
    tagline:
      "An interactive archive that shifts with every point of view.",
    summary:
      "A concept digital experience where navigation itself becomes the storytelling device — depth, motion and perspective built into the interface.",
    image: {
      src: "/assets/work-parallax.webp",
      alt: "Receding translucent glass portals with a floating chrome sphere in a violet void",
      width: 2400,
      height: 1500,
    },
    orientation: "landscape",
    discipline: [
      "Digital experience",
      "UI/UX design",
      "Interaction design",
      "Front-end development",
    ],
    overview: [
      "Parallax is a concept for an interactive archive that treats the browser like a room with depth. Instead of a flat grid, content sits on receding planes; scrolling moves the viewer through them, and small movements of the pointer shift what is seen in front of and behind each layer.",
      "The interface is intentionally quiet: a dark field, a few crisp labels and type that holds its position while the space around it drifts. The result feels less like a website and more like looking through a sequence of glass panels.",
    ],
    direction: [
      {
        title: "Depth as navigation",
        text: "Every layer of content has a distance. Moving through the archive changes perspective rather than replacing the view.",
      },
      {
        title: "A restrained palette",
        text: "Deep aubergine and violet gradients carry the atmosphere so typography and content can stay exact and legible.",
      },
      {
        title: "Motion with a purpose",
        text: "Transitions respond to intention — scroll, hover, focus — and are fully disabled when a visitor prefers reduced motion.",
      },
    ],
  },
  {
    slug: "afterimage",
    title: "Afterimage",
    category: "Commercial production",
    tagline:
      "A film about the light that stays after everything else fades.",
    summary:
      "A concept film built around a single image — a beam passing through a chrome aperture — and the seconds after it disappears.",
    image: {
      src: "/assets/work-afterimage.webp",
      alt: "Chrome aperture with a beam of violet light and suspended particles",
      width: 1600,
      height: 2000,
    },
    orientation: "portrait",
    discipline: [
      "Video production",
      "Creative direction",
      "Cinematography",
      "Post-production",
    ],
    overview: [
      "Afterimage is a concept for a short commercial film about persistence. A single chrome ring sits in darkness; a beam of light passes through it, and the film follows what remains: dust in the air, the burn at the edge of the frame, the shape that lingers after the screen goes black.",
      "The direction is deliberately spare — one object, one light source, slow camera movement — so the texture of the image carries the story. It is a commercial portrait of a material rather than a product.",
    ],
    direction: [
      {
        title: "One frame, held",
        text: "The composition barely changes. The viewer is given time to notice the grain, the reflections and the particles.",
      },
      {
        title: "Light as a material",
        text: "Violet rim light and a single visible beam define the object without ever fully revealing it.",
      },
      {
        title: "Sound of the void",
        text: "A low, deliberate soundscape — a hum and one long reverb tail — turns the empty space into a physical place.",
      },
    ],
  },
  {
    slug: "signal-noise",
    title: "Signal / Noise",
    category: "Campaign direction",
    tagline:
      "A campaign that turns distraction into a design language.",
    summary:
      "A concept campaign exploring the moment noise resolves into signal — fragments, orbits and one calm centre.",
    image: {
      src: "/assets/work-signal-noise.webp",
      alt: "Scattered chrome fragments and rings orbiting a reflective sphere",
      width: 1600,
      height: 2000,
    },
    orientation: "portrait",
    discipline: ["Campaign direction", "Art direction", "Copy", "Social content"],
    overview: [
      "Signal / Noise is a concept for a campaign about attention. It takes the visual chaos of a world full of messages — fragments, rings, interruptions — and arranges it around a single composed centre. The noise stays; the point is that it starts to mean something.",
      "The campaign is designed as a modular system: one core image, a set of typographic rules and a palette that stays dark so the iridescent accents land harder. It scales from a square social tile to a full-wrap poster without losing its rhythm.",
    ],
    direction: [
      {
        title: "Centre of gravity",
        text: "Every composition is organised around one anchor. Fragments may scatter, but the eye always returns to the same point.",
      },
      {
        title: "Type as a signal",
        text: "Large, spaced letterforms act as markers over the visual noise — always readable, never louder than the image.",
      },
      {
        title: "A modular release",
        text: "Each output is a variation on the same idea, so the campaign stays coherent across channels and formats.",
      },
    ],
  },
  {
    slug: "orbital",
    title: "Orbital",
    category: "Technology & automation",
    tagline:
      "A workflow system that quietly connects everything to everything.",
    summary:
      "A concept for an automation platform visualised as a system of orbits — connected, balanced and calm on the surface.",
    image: {
      src: "/assets/work-orbital.webp",
      alt: "Interlocking chrome orbital rings and nodes forming a wide mechanical structure",
      width: 2400,
      height: 1500,
    },
    orientation: "landscape",
    discipline: [
      "Brand identity",
      "Product design",
      "UI/UX design",
      "Systems design",
    ],
    overview: [
      "Orbital is a concept for a technology product that connects tools, data and teams without demanding attention. Its visual identity is drawn from orbital mechanics: rings that share a centre, nodes that can move without breaking the system, and a structure that holds together through relationships rather than hierarchy.",
      "The concept pairs that language with an interface philosophy of quiet clarity — a dark workspace, one accent at a time, and feedback that arrives only when it matters. Automation should feel like gravity, not noise.",
    ],
    direction: [
      {
        title: "A system you can see",
        text: "Every integration is drawn as a path between objects, making complex workflows legible at a glance.",
      },
      {
        title: "Calm technology",
        text: "The interface defaults to silence — status lives at the edges and surfaces only when something needs a decision.",
      },
      {
        title: "Built to extend",
        text: "The visual system is modular by design, so new nodes can join without redrawing the map.",
      },
    ],
  },
  {
    slug: "monolith",
    title: "Monolith",
    category: "Brand identity",
    tagline: "A spatial identity carved from a single opening.",
    summary:
      "A concept identity for a fictional cultural space, built from one architectural gesture — an arch with a light inside it.",
    image: {
      src: "/assets/abstract-architectural-form.webp",
      alt: "Surreal dark glass architectural portal with a chrome ring floating in a violet void",
      width: 2400,
      height: 1500,
    },
    orientation: "landscape",
    discipline: ["Brand identity", "Spatial design", "Art direction", "Signage"],
    overview: [
      "Monolith is a concept for a cultural venue whose identity begins with its architecture: a dark slab, an arched opening and a ring of light that appears to float inside. Instead of a logo applied to surfaces, the brand is a spatial idea that can be recognised from across a room.",
      "The system translates that gesture into print, signage and screen — a repeated arch, a single circular highlight and typography that sits low and steady, like something carved. It imagines what a place feels like before anyone has said a word.",
    ],
    direction: [
      {
        title: "The arch",
        text: "One silhouette carries the identity across every application, from a tiny stamp to a building-scale banner.",
      },
      {
        title: "A ring of light",
        text: "The floating chrome circle is the brand's punctuation — always present, never quite in the same place.",
      },
      {
        title: "Carved type",
        text: "A low-contrast typographic voice, spaced wide and set close to the baseline, keeps the tone grounded.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
