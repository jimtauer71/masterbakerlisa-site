/*
  MASTER BAKER LISA — SITE CONFIG
  ---------------------------------
  Edit the values below to connect the site to your live tools.
  You do NOT need to touch any other file to configure the site.
*/

const SITE_CONFIG = {
  // 1) GOOGLE SHEETS LIVE PRICING
  // Publish ONLY the "Public Menu" helper tab (Item, Price columns) to the
  // web as CSV — NOT the full Pricing Model tab, which has cost/labor/margin
  // data you don't want public:
  //   File > Share > Publish to web > select "Public Menu" tab > CSV > Publish
  // Paste the resulting URL below. The site re-fetches this on every page
  // load, so editing the sheet updates prices on the site automatically.
  // Leave as "" to use the fallback snapshot in js/menu.js instead.
  PUBLIC_PRICES_CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJFpvmn2sUa_i0NLZyAfyPvgkL4d9vkPLGjpCSo84dQfV5hf2hl2dnWq423OikKQ/pub?gid=1236915432&single=true&output=csv",

  // 2) CONTACT / ORDER INQUIRY FORM (Formspree)
  // Sign up free at https://formspree.io, create a form, paste its endpoint below.
  // Example: "https://formspree.io/f/abcd1234"
  FORMSPREE_ENDPOINT: "https://formspree.io/f/xjgnrqob",

  // 3) PAYMENT AT CHECKOUT — PayPal & Venmo (no Stripe account, no backend)
  // Both PayPal.Me and Venmo support pre-filled amounts right in the URL, so
  // any item flagged as "ready to buy" below gets working payment buttons
  // automatically priced at whatever the live sheet says — no per-item setup.
  //
  // PAYPAL_USERNAME: the name in your PayPal.Me link (paypal.me/<this>).
  //   Create one free at https://paypal.me if you don't have one yet.
  // VENMO_USERNAME: the name in your Venmo profile link (venmo.com/u/<this>
  //   or venmo.com/<this>) — found in the Venmo app under your profile.
  PAYPAL_USERNAME: "",
  VENMO_USERNAME: "",

  // List the exact item names (must match the Public Prices sheet) that are
  // simple enough to sell without a conversation first — these show
  // "Pay with PayPal" / "Pay with Venmo" buttons at the live price. Anything
  // NOT listed here shows "Request Quote" instead, which is the right
  // default for custom cakes that need details confirmed first.
  READY_TO_BUY_ITEMS: [
    // "Dozen Monster Cookies",
  ],

  // 4) CONTACT INFO shown in the footer / contact page
  BUSINESS_NAME: "Master Baker Lisa",
  BUSINESS_TAGLINE: "Cupcakes and More",
  BUSINESS_EMAIL: "lisa_tauer@yahoo.com",
  BUSINESS_PHONE: "612-558-2549",
  BUSINESS_LOCATION: "Blaine, MN",
  BUSINESS_INSTAGRAM: "https://www.instagram.com/masterbakerlisa/",
};
