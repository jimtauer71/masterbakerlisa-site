# Master Baker Lisa — Site Setup & Deployment

This is a plain static site (HTML/CSS/JS) — no build step, no server, nothing to
compile. That keeps it cheap to host and easy for Claude Code to keep editing.

## 1. Preview it locally

Open `index.html` directly in a browser, or from a terminal in this folder:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## 2. Updating the menu & pricing (live from Google Sheets)

The Pricing and Order pages now pull prices live from the Google Sheet on
every page load — edit the sheet, refresh the site, see the new price. No
redeploy needed.

**How it's wired:**

1. The "Pricing Model" tab has the full cost/labor/margin math. Column
   **D** ("Official price list?") controls which items appear on the site
   — mark it "Yes" to show an item, anything else to hide it. Column **M**
   ("Phase 1 — Cost + Fair Wage") is the price shown on the site.
2. A small **"Public Menu"** tab in the same spreadsheet has two formulas
   that auto-filter the Pricing Model tab down to just item name + price:
   ```
   A2: =FILTER('Pricing Model'!A10:A500, 'Pricing Model'!D10:D500="Yes")
   B2: =FILTER('Pricing Model'!M10:M500, 'Pricing Model'!D10:D500="Yes")
   ```
   (Headers "Item" / "Price" go in A1/B1.) This tab is the only one
   published to the web — it never exposes ingredient costs, labor rates,
   or margins.
3. That "Public Menu" tab is published as a CSV link (File > Share >
   Publish to web > select "Public Menu" > CSV > Publish), and that link
   is pasted into `js/config.js` as `PUBLIC_PRICES_CSV_URL`.
4. `js/pricing.js` fetches that CSV on every page load, matches each item
   name to a photo in `js/menu.js`'s `MENU_PHOTOS` map, and renders it.

**Day-to-day updates for Lisa:** just edit numbers in the "Pricing Model"
tab (change a price, or flip column D to Yes/No) — the "Public Menu" tab
and the site update automatically. No code changes needed.

**Adding a photo to an item:** drop the image into `images/`, then in
`js/menu.js` add or update its entry in the `MENU_PHOTOS` map with the
exact item name from the sheet, e.g. `"Almond Crack (candy)": "images/your-photo.jpg"`.

**If the live feed is ever unreachable** (URL not set yet, network hiccup,
sheet unpublished), the site automatically falls back to the snapshot list
in `MENU_ITEMS_FALLBACK` in `js/menu.js`, so the Pricing/Order pages never
show a blank menu. Update that snapshot occasionally so it doesn't drift
too far from the live sheet — ask Claude Code to re-sync it.

## 3. Order form (Formspree — free, no backend)

1. Sign up at https://formspree.io and create a new form.
2. Copy the form endpoint (looks like `https://formspree.io/f/abcd1234`).
3. Paste it into `js/config.js` as `FORMSPREE_ENDPOINT`. This powers both the
   Order and Contact pages.

## 4. "Buy Now" buttons — PayPal & Venmo (no Stripe, no backend)

Both PayPal.Me and Venmo let you pass an amount right in the URL, so buttons
are priced automatically from the live sheet — no per-item setup like Stripe
required.

1. Get a PayPal.Me link at https://paypal.me (uses her existing PayPal
   account) — the part after `paypal.me/` is her `PAYPAL_USERNAME`.
2. Find her Venmo username in the Venmo app (Settings > her profile) — that's
   `VENMO_USERNAME`.
3. In `js/config.js`, fill in both, and list which items are simple enough to
   sell without a conversation first:

```js
PAYPAL_USERNAME: "masterbakerlisa",
VENMO_USERNAME: "Lisa-Tauer",
READY_TO_BUY_ITEMS: [
  "Dozen Monster Cookies",
],
```

Any item in that list shows "Pay with PayPal" / "Pay with Venmo" buttons at
the live price. Anything not listed shows "Request Quote" instead — the
right default for custom cakes that need details confirmed first.

For custom/quoted orders: after Lisa confirms details by email, she sends the
customer a personal PayPal.me or Venmo link with the agreed price — same
tools, just a manual step for anything that isn't an off-the-shelf item.

Note: creating the PayPal/Venmo accounts themselves, and entering any
banking details, is something Lisa needs to do directly in those apps — not
something to hand off.

## 5. Photos

The `images/` folder has 75 real photos from Lisa's kitchen, used across the
Gallery (62 labeled shots), Home, About, and Pricing pages.

Five items on the current price list don't have a confirmed matching photo
yet, so they show a "Photo coming soon" placeholder instead of a guessed
picture: Triple Chocolate Mousse Cake, Salted Caramel Cheesecake, Salted
Caramel Brownies, Cookie Dough Cupcakes, and Almond Crack. Once you have (or
can point me to) photos of those specific items, drop them in `images/` and
set the matching `image` field in `js/menu.js`.

To add more gallery photos later: drop the file into `images/`, then add a
block like this inside `#gallery-grid` in `gallery.html`:

```html
<figure class="gallery-item">
  <img src="images/your-photo.jpg" alt="Item Name" loading="lazy">
  <figcaption>Item Name</figcaption>
</figure>
```

## 6. Deploy (Vercel or Netlify — both free for this)

**Netlify (fastest for a static site):**
1. Create a free Netlify account.
2. Drag-and-drop this whole folder onto https://app.netlify.com/drop
   — or connect it to a GitHub repo for auto-deploy on every change.
3. Netlify gives you a `*.netlify.app` URL immediately.

**Vercel (also easy, great with Claude Code / GitHub):**
1. Push this folder to a new GitHub repo.
2. Import the repo at https://vercel.com/new — no config needed, it's a
   static site.
3. Vercel gives you a `*.vercel.app` URL immediately.

## 7. Point the GoDaddy domain at it

You keep the domain registered at GoDaddy — no transfer needed. Just update
DNS:

**If using Netlify:**
- In Netlify: Site settings > Domain management > Add custom domain.
- In GoDaddy: DNS Management for the domain, add the records Netlify shows
  you (usually an `A` record pointing to Netlify's IP, or `CNAME` for a
  `www` subdomain).

**If using Vercel:**
- In Vercel: Project > Settings > Domains > add the domain.
- In GoDaddy: DNS Management, add the `A`/`CNAME` records Vercel shows you.

DNS changes can take anywhere from a few minutes to a few hours to propagate.

## Editing later with Claude Code

This folder is a normal static site — point Claude Code at it and ask for
changes directly ("update the About page copy," "add a Weddings section,"
"swap in these new photos"). No build step means changes show up on refresh
with zero risk of a broken build.
