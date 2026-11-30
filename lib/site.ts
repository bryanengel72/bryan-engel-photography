/**
 * SITE CONFIG — edit these values to customize the whole site.
 * Everything here feeds the SEO tags, structured data, and footer.
 */
export const site = {
  name: "Bryan Engel Photography",
  shortName: "Bryan Engel",
  tagline: "Fitness & Physique Competition Photography",

  // The single sentence used in search results & social previews.
  description:
    "Stage-ready fitness and physique photography in San Diego for bodybuilding, bikini, figure, and men's physique competitors. Bryan Engel Photography captures the conditioning, power, and artistry of athletes who step on stage.",

  // Shorter version for <meta name="description"> — Google truncates around
  // 155-160 characters, so this is used for SERP/meta tags while the longer
  // `description` above stays on-page as body copy.
  metaDescription:
    "Stage-ready fitness & physique photography for bodybuilding, bikini, figure, and men's physique competitors in San Diego, CA. Book your shoot.",

  // Live domain (no trailing slash). Vercel serves the site at the apex
  // domain and redirects www → apex, so this must stay non-www to keep
  // canonicals/sitemap/OG pointing at the URL that actually serves 200.
  url: "https://bryanengelphotography.com",

  // ⬇️  Local SEO — update to your actual service area.
  location: {
    city: "San Diego",
    region: "CA", // state abbreviation
    regionFull: "California",
    country: "US",
    // Areas you serve, used in copy + structured data.
    serviceAreas: [
      "San Diego",
      "Carlsbad",
      "La Jolla",
      "Encinitas",
      "Chula Vista",
      "Oceanside",
      "Escondido",
      "Vista",
      "San Marcos",
    ],
  },

  // ⬇️  Contact details — these appear on the site and in structured data.
  contact: {
    email: "thebryanengel@gmail.com",
    phone: "+1-858-260-9949", // used for tel: links + structured data (leave "" to hide)
    phoneDisplay: "(858) 260-9949", // how the number is shown on the page
  },

  // ⬇️  Online booking link (Cal.com). "Book" buttons point here. Leave "" to
  //     fall back to the contact form.
  bookingUrl: "", // Contact form only — send booking link manually after confirming the shoot

  // ⬇️  Social links — leave "" to hide a given icon.
  social: {
    instagram: "https://instagram.com/bryanengelphotography", // @bryanengelphotography
    facebook: "",
    tiktok: "",
    youtube: "",
  },

  // Brand color used for accents (crimson / oxblood — athletic intensity).
  accent: "#b11e2f",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
