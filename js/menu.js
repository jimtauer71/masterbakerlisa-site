/*
  MENU PHOTOS + FALLBACK SNAPSHOT

  Photos live here (not in the Google Sheet), keyed by exact item name from
  the "Pricing Model" tab. The live price feed (see js/pricing.js and
  js/config.js's PUBLIC_PRICES_CSV_URL) looks up a photo for each item it
  gets from the sheet using this map. Items with no photo yet show a
  "Photo coming soon" placeholder.

  MENU_ITEMS_FALLBACK is only used if the live sheet feed can't be reached
  (no URL configured yet, or a network error) — it's a snapshot of the
  "Yes" items and their Phase 1 — Cost + Fair Wage prices (column M) as of
  the last sync. It is NOT kept in sync automatically; the live feed is.
*/

const MENU_PHOTOS = {
  "Peanut Butter Cup Cheesecake": "images/peanut-butter-cup-cheesecake.jpg",
  "Salted Caramel Cupcakes": "images/gallery-salted-caramel-cupcakes.jpg",
  "Red Velvet Cupcakes": "images/gallery-red-velvet-cupcakes-2.jpg",
  "Oreo Cupcakes": "images/oreo-cupcakes.jpg",
  "Monster Cookies": "images/gallery-monster-cookies.jpg",
  "Triple Chocolate Mousse Cake": "images/gallery-red-velvet-cake-2.jpg",
  "Salted Caramel Cheesecake": "images/menu-salted-caramel-cheesecake.jpg",
  "Salted Caramel Brownies": "images/menu-salted-caramel-brownies.jpg",
  "Cookie Dough Cupcakes": "images/menu-cookie-dough-cupcakes.jpg",
  "Almond Crack (candy)": "images/menu-almond-crack.jpg",
  "Levain Bakery Style Chocolate Chip Cookies (8)": null,
};

// Batch-size labels shown next to certain item names on the Pricing and
// Order pages (display only — does not affect matching to sheet data,
// photos, or Buy/Quote links, which all still use the exact item name).
const ITEM_QUANTITY_LABELS = {
  "Red Velvet Cupcakes": "2 dozen",
  "Salted Caramel Cupcakes": "2 dozen",
  "Cookie Dough Cupcakes": "2 dozen",
  "Oreo Cupcakes": "2 dozen",
};

const MENU_ITEMS_FALLBACK = [
  { item: "Peanut Butter Cup Cheesecake", price: 62, image: MENU_PHOTOS["Peanut Butter Cup Cheesecake"] },
  { item: "Red Velvet Cupcakes", price: 64, image: MENU_PHOTOS["Red Velvet Cupcakes"] },
  { item: "Triple Chocolate Mousse Cake", price: 77, image: MENU_PHOTOS["Triple Chocolate Mousse Cake"] },
  { item: "Salted Caramel Cheesecake", price: 56, image: MENU_PHOTOS["Salted Caramel Cheesecake"] },
  { item: "Salted Caramel Cupcakes", price: 50, image: MENU_PHOTOS["Salted Caramel Cupcakes"] },
  { item: "Oreo Cupcakes", price: 49, image: MENU_PHOTOS["Oreo Cupcakes"] },
  { item: "Cookie Dough Cupcakes", price: 51, image: MENU_PHOTOS["Cookie Dough Cupcakes"] },
  { item: "Salted Caramel Brownies", price: 37, image: MENU_PHOTOS["Salted Caramel Brownies"] },
  { item: "Monster Cookies", price: 33, image: MENU_PHOTOS["Monster Cookies"] },
  { item: "Almond Crack (candy)", price: 30, image: MENU_PHOTOS["Almond Crack (candy)"] },
  { item: "Levain Bakery Style Chocolate Chip Cookies (8)", price: 40, image: MENU_PHOTOS["Levain Bakery Style Chocolate Chip Cookies (8)"] },
];
