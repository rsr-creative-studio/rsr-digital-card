/* ==========================================================================
   RSR CREATIVE STUDIO — MASTER CONFIGURATION FILE
   Edit this single file to update business contact details or reuse this
   project as a template for client Digital Visiting Cards.

   IMPORTANT:
   - Leave any unconfigured URL as an empty string "" — never put fake links.
   - When a link is empty "", the UI automatically prevents dead links by
     either displaying a clean "Coming Soon" state or hiding the button
     (controlled by `hideUnconfiguredButtons`).
   ========================================================================== */

window.RSR_CONFIG = {
  // 1. Core Brand Identity
  brandName: "RSR CREATIVE STUDIO",
  shortName: "RSR Studio",
  businessType: "Creative and Promotional Content Studio",
  proprietor: "Rupak Kumar",
  tagline: "Helping Your Business Stay Visible, One Creative at a Time.",
  description:
    "A creative and promotional content studio helping local businesses stay consistently visible on Instagram and WhatsApp through structured monthly designs, promotional captions, and mobile-first digital business cards.",

  // 2. Verified Contact Information
  // Phone in display format and E.164 tel: format
  phoneDisplay: "+91 98159 63771",
  phoneTel: "+919815963771",

  // WhatsApp in international digits-only format (no +, spaces, or dashes)
  whatsappNumber: "919815963771",
  whatsappDefaultMessage:
    "Hello RSR Creative Studio! I visited your Digital Business Card and would like to know more about your promotional creative services and monthly packages.",

  // Email address and pre-filled subject
  email: "thersrstudio@gmail.com",
  emailSubject: "Enquiry for RSR Creative Studio Services",

  // 3. Location & Google Maps (CONFIGURE YOUR EXACT ADDRESS / MAPS LINK BELOW)
  // Service area is shown for context; paste your exact Google Maps share URL
  // (e.g. "https://maps.google.com/?q=19.2307,72.8567" or your Google Business
  // Profile link) once ready. Leave mapsUrl as "" until verified.
  addressDisplay: "Borivali & Western Suburbs, Mumbai, Maharashtra, India",
  mapsUrl: "", // PLACEHOLDER: Paste your verified Google Maps URL or coordinates link here

  // 4. Social Profiles & External Links (CONFIGURE WHEN READY)
  // Leave as "" if not yet active — no dead links will ever be rendered.
  instagramUrl: "", // PLACEHOLDER: e.g. "https://www.instagram.com/yourhandle/"
  instagramHandle: "", // PLACEHOLDER: e.g. "@yourhandle"
  facebookUrl: "", // PLACEHOLDER: e.g. "https://www.facebook.com/yourpage/"
  facebookLabel: "", // PLACEHOLDER: e.g. "RSR Creative Studio"

  // Optional verified enquiry forms (used as secondary links on website.html)
  liteFormUrl: "https://forms.gle/NvLtw2SfBDTrWcH5A",
  proFormUrl: "https://forms.gle/eUiwMYC9Jpc1gE168",

  // 5. Internal & Canonical Website Routes (Relative for GitHub Pages)
  websitePath: "./website.html",
  servicesPath: "./website.html#services",
  cardPath: "./index.html",
  // Optional canonical public URL used when sharing; leave "" to auto-use current page URL
  canonicalCardUrl: "",

  // 6. Visual Brand Tokens (Synced with CSS custom properties)
  logoPath: "./assets/logo-rsr.svg",
  colors: {
    primaryBg: "#111113",
    surfaceDark: "#1B1B1F",
    accentGold: "#C6A45C",
    accentGoldLight: "#E2C788",
    creamText: "#F3EBD9",
    lightSurface: "#FAF8F4"
  },

  // 7. Unconfigured Button Behaviour
  // false = show button with a clearly labelled "Coming Soon" disabled-style state
  // true  = completely hide buttons whose URL is empty ""
  hideUnconfiguredButtons: false
};
