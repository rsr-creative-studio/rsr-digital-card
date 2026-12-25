/* ==========================================================================
   RSR CREATIVE STUDIO — MASTER CONFIGURATION FILE
   Edit this single file to update business contact details or reuse this
   project as a template for client Digital Visiting Cards.

   IMPORTANT:
   - Leave any unconfigured URL as an empty string "" — never put fake links.
   - Because hideUnconfiguredButtons is true, any button whose URL is empty ""
     is automatically hidden so zero non-functional or "Coming Soon" buttons
     ever appear on the card.
   ========================================================================== */

window.RSR_CONFIG = {
  // 1. Core Brand Identity
  brandName: "RSR CREATIVE STUDIO",
  shortName: "RSR Studio",
  businessType: "Creative & Promotional Content Studio",
  proprietor: "Rupak Kumar",
  tagline: "Helping Your Business Stay Visible, One Creative at a Time.",
  description:
    "A creative and promotional content studio helping local businesses stay consistently visible on Instagram and WhatsApp through structured monthly designs, promotional captions, and mobile-first digital business cards.",

  // 2. Verified Contact Information
  phoneDisplay: "+91 98159 63771",
  phoneTel: "+919815963771",

  // WhatsApp in international digits-only format (no +, spaces, or dashes)
  whatsappNumber: "919815963771",
  whatsappDefaultMessage:
    "Hello RSR Creative Studio! I visited your Digital Business Card and would like to know more about your promotional creative services and monthly packages.",

  // Email address and pre-filled subject
  email: "thersrstudio@gmail.com",
  emailSubject: "Enquiry for RSR Creative Studio Services",

  // 3. Location & Google Maps
  // Compact label for the Digital Visiting Card; full service area for website.html
  cardLocationLabel: "Mumbai, Maharashtra",
  addressDisplay: "Borivali & Western Suburbs, Mumbai, Maharashtra, India",
  mapsUrl: "", // Add your verified Google Maps URL here to automatically enable GET DIRECTIONS

  // 4. Social Profiles & External Links
  // Add valid official URLs here to automatically enable INSTAGRAM / FACEBOOK buttons
  instagramUrl: "",
  instagramHandle: "",
  facebookUrl: "",
  facebookLabel: "",

  // Verified enquiry forms (used on website.html)
  liteFormUrl: "https://forms.gle/NvLtw2SfBDTrWcH5A",
  proFormUrl: "https://forms.gle/eUiwMYC9Jpc1gE168",

  // 5. Internal & Canonical Routes (Relative for GitHub Pages)
  websitePath: "./website.html",
  servicesPath: "./website.html#services",
  cardPath: "./index.html",
  canonicalCardUrl: "",

  // 6. Visual Brand Tokens
  logoPath: "./assets/logo-rsr.svg",
  colors: {
    primaryBg: "#0A0A0C",
    surfaceDark: "#141418",
    accentGold: "#C6A45C",
    accentGoldLight: "#E2C788",
    creamText: "#F3EBD9",
    lightSurface: "#FAF8F4"
  },

  // 7. Strict Functional Button Rule
  // true = automatically hide any button whose URL is empty "" (no dead / Coming Soon buttons)
  hideUnconfiguredButtons: true
};
