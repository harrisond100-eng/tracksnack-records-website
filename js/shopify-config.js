/* =====================================================================
   TRACKSNACK RECORDS — Shopify configuration
   ---------------------------------------------------------------------
   The store runs in DEMO mode until you fill this in.

   TO GO LIVE:
   1. Create a Shopify store and add your products (records + merch).
   2. In Shopify admin: Settings > Apps and sales channels >
      Develop apps > Create an app > Configure Storefront API scopes
      (enable unauthenticated_read_product_listings &
       unauthenticated_read_checkouts). Install it, then copy the
      "Storefront API access token".
   3. Fill in the three fields below.
   4. For each product, copy its numeric Product ID from the product
      URL in Shopify admin and paste it into the matching
      data-shopify-product="..." attribute in store.html.
   5. Set enabled: true and save. Done — checkout is now live.

   Full walkthrough lives in README.md.
   ===================================================================== */
const SHOPIFY_CONFIG = {
  enabled: false,                              // <-- flip to true when ready
  domain: 'your-store.myshopify.com',          // <-- your Shopify domain
  storefrontAccessToken: 'YOUR_STOREFRONT_TOKEN' // <-- Storefront API token
};
