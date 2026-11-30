/*
  Menu / pricing rendering.

  Live source (preferred): SITE_CONFIG.PUBLIC_PRICES_CSV_URL — a published
  CSV link to a "Public Menu" helper tab in the Google Sheet (just Item +
  Price columns, auto-filtered to items marked "Yes"). When this is set,
  the site re-fetches it on every page load, so editing the sheet updates
  the site automatically — no redeploy needed.

  Fallback: MENU_ITEMS_FALLBACK in js/menu.js, used only if no URL is
  configured yet, or the live fetch fails for any reason.

  Photos always come from the local MENU_PHOTOS map in js/menu.js (the
  sheet has no photo column), matched by exact item name.
*/

function parseCSV(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ',') {
      row.push(field); field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else {
      field += c;
    }
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows;
}

async function loadMenuItems() {
  const cfg = (typeof SITE_CONFIG !== 'undefined') ? SITE_CONFIG : {};
  const photos = (typeof MENU_PHOTOS !== 'undefined') ? MENU_PHOTOS : {};
  const fallback = (typeof MENU_ITEMS_FALLBACK !== 'undefined') ? MENU_ITEMS_FALLBACK : [];

  if (!cfg.PUBLIC_PRICES_CSV_URL) return fallback;

  try {
    const res = await fetch(cfg.PUBLIC_PRICES_CSV_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error('bad response: ' + res.status);
    const text = await res.text();
    const rows = parseCSV(text);
    if (!rows.length) throw new Error('empty sheet');

    const header = rows[0].map(h => h.trim().toLowerCase());
    const itemIdx = header.indexOf('item');
    const priceIdx = header.indexOf('price');
    if (itemIdx === -1 || priceIdx === -1) throw new Error('missing Item/Price columns');

    const items = rows.slice(1)
      .map(r => {
        const name = (r[itemIdx] || '').trim();
        const priceRaw = (r[priceIdx] || '').replace(/[^0-9.]/g, '');
        const price = parseFloat(priceRaw);
        return { item: name, price };
      })
      .filter(x => x.item && !isNaN(x.price))
      .map(x => ({ ...x, image: photos[x.item] || null }));

    if (!items.length) throw new Error('no valid rows parsed');
    return items;
  } catch (err) {
    console.warn('Live menu fetch failed, using fallback snapshot:', err);
    return fallback;
  }
}

function buyOrQuoteButton(itemName, price) {
  const cfg = (typeof SITE_CONFIG !== 'undefined') ? SITE_CONFIG : {};
  const readyToBuy = (cfg.READY_TO_BUY_ITEMS || []).includes(itemName);
  const hasPaypal = !!cfg.PAYPAL_USERNAME;
  const hasVenmo = !!cfg.VENMO_USERNAME;

  if (readyToBuy && (hasPaypal || hasVenmo)) {
    const note = encodeURIComponent(itemName);
    const buttons = [];
    if (hasPaypal) {
      const paypalUrl = `https://paypal.me/${cfg.PAYPAL_USERNAME}/${price}`;
      buttons.push(`<a class="btn btn-primary" href="${paypalUrl}" target="_blank" rel="noopener">Pay with PayPal</a>`);
    }
    if (hasVenmo) {
      const venmoUrl = `https://venmo.com/${cfg.VENMO_USERNAME}?txn=pay&amount=${price}&note=${note}`;
      buttons.push(`<a class="btn btn-outline" href="${venmoUrl}" target="_blank" rel="noopener">Pay with Venmo</a>`);
    }
    return `<div style="display:flex; gap:8px; flex-wrap:wrap;">${buttons.join('')}</div>`;
  }
  return `<a class="btn btn-outline" href="order.html?item=${encodeURIComponent(itemName)}">Start an Order</a>`;
}

function displayName(itemName) {
  const labels = (typeof ITEM_QUANTITY_LABELS !== 'undefined') ? ITEM_QUANTITY_LABELS : {};
  const qty = labels[itemName];
  return qty ? `${itemName} (${qty})` : itemName;
}

function photoMarkup(item) {
  if (item.image) {
    return `<img class="menu-item-photo" src="${item.image}" alt="${item.item}">`;
  }
  return `<div class="menu-item-photo placeholder">Photo coming soon</div>`;
}

function renderPricingTable(items) {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  if (!items.length) {
    grid.innerHTML = '<p>Menu is being updated — check back shortly.</p>';
    return;
  }

  grid.innerHTML = items.map(({ item, price, image }) => `
    <div class="menu-item">
      ${photoMarkup({ item, image })}
      <div class="menu-item-body">
        <h3>${displayName(item)}</h3>
        <div class="menu-item-price">$${price.toFixed ? price.toFixed(2).replace(/\.00$/, '') : price}</div>
        <div class="menu-item-action">${buyOrQuoteButton(item, price)}</div>
      </div>
    </div>
  `).join('');
}

function populateOrderItemSelect(items) {
  const select = document.getElementById('order-item-select');
  if (!select) return;
  const params = new URLSearchParams(location.search);
  const preselect = params.get('item');

  select.innerHTML = '<option value="">Choose an item…</option>' +
    items.map(({ item, price }) =>
      `<option value="${item}" ${item === preselect ? 'selected' : ''}>${displayName(item)} — $${price}</option>`
    ).join('') +
    '<option value="Something else / custom order">Something else / custom order</option>';
}

document.addEventListener('DOMContentLoaded', async () => {
  const items = await loadMenuItems();
  renderPricingTable(items);
  populateOrderItemSelect(items);
});
