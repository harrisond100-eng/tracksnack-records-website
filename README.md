# TRACKSNACK RECORDS — website

A retro, floppy-disk-era / NES / Windows-95 themed website for the Tracksnack
Records label, with a built-in storefront that's ready to connect to Shopify.

## Pages

| File | Page |
|------|------|
| `index.html` | Home / boot screen |
| `releases.html` | Discography + tracklists |
| `artists.html` | Roster |
| `store.html` | Records + merch storefront |
| `about.html` | Label story & ethos |
| `contact.html` | Demo submission + contact |

Shared assets live in `css/style.css`, `js/main.js`, `js/shopify-config.js`,
and `assets/img/logo.jpg`.

## Previewing it

Just double-click `index.html` to open it in your browser. Everything is plain
HTML/CSS/JS — no build step, no dependencies. Host it anywhere (Netlify,
GitHub Pages, Cloudflare Pages, Shopify, your own server) by uploading the whole
folder.

## Connecting the store to Shopify (≈5 minutes)

The store works in **demo mode** right now — the product cards are placeholders
and "Add to cart" just shows a confirmation. To take real orders:

1. **Create a Shopify store** and add your products (records, tapes, merch,
   digital downloads). Note each product's **numeric Product ID** — it's the
   long number in the product's admin URL:
   `…/admin/products/`**`1234567890`**.

2. **Create a Storefront API token.** In Shopify admin go to:
   **Settings → Apps and sales channels → Develop apps → Create an app.**
   Under **Configuration → Storefront API**, enable:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_checkouts`

   Install the app, then under **API credentials** copy the
   **Storefront API access token**.

3. **Fill in `js/shopify-config.js`:**
   ```js
   const SHOPIFY_CONFIG = {
     enabled: true,                          // turn the live store ON
     domain: 'your-store.myshopify.com',     // your Shopify domain
     storefrontAccessToken: 'paste-token-here'
   };
   ```

4. **Add your Product IDs in `store.html`.** Each product card has a line like:
   ```html
   <div class="window-body" data-shopify-product="REPLACE_WITH_PRODUCT_ID_1">
   ```
   Replace `REPLACE_WITH_PRODUCT_ID_1` (etc.) with the real numeric Product ID
   from step 1. You can also delete the placeholder `data-demo-buy` buttons —
   when live mode is on, the Shopify Buy Button SDK renders real buy buttons and
   a working cart/checkout into each card automatically.

5. **Save and reload.** Checkout now runs through Shopify's secure hosted
   checkout. You don't manage payments or inventory here — Shopify does.

> No coding needed beyond pasting those values. The SDK script is loaded
> automatically from Shopify's CDN only when `enabled: true`.

### Prefer a different commerce tool?

The store grid is just HTML, so it's easy to swap in alternatives:
- **Snipcart** — add their script + `class="snipcart-add-item"` data attributes
  to each button.
- **Gumroad / Bandcamp** — link each "Add to cart" button straight to the
  product page.
- **Stripe Payment Links** — point each button at a hosted payment link.

## Wiring up the demo form

`contact.html` shows a confirmation on submit but doesn't send anywhere yet.
To collect real demo submissions without a backend, use a form service:
add `action="https://formspree.io/f/yourid" method="POST"` to the
`<form id="demo-form">` tag (Formspree, Getform, and Basin all work the same
way), and remove the `onsubmit="return false"`.

## Customising

- **Colors / fonts:** all tokens are at the top of `css/style.css` under
  `:root` (NES accent palette, beige tones, fonts).
- **Content:** edit the text directly in each `.html` file.
- **Album art / photos:** drop images into `assets/img/` and swap the colored
  placeholder `<div class="thumb">` blocks for `<img class="thumb" src="…">`.
- **Logo:** replace `assets/img/logo.jpg`.
