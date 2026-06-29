/* TRACKSNACK RECORDS — shared site JS */

/* ---- mobile nav toggle ---- */
document.addEventListener('click', e => {
  if (e.target.closest('.menu-toggle')) {
    document.querySelector('.nav-links')?.classList.toggle('open');
  }
});

/* ---- live taskbar clock ---- */
function tickClock(){
  const el = document.getElementById('clock');
  if(!el) return;
  const d = new Date();
  let h = d.getHours(), m = d.getMinutes().toString().padStart(2,'0');
  const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
  el.textContent = `${h}:${m} ${ap}`;
}
setInterval(tickClock, 1000); tickClock();

/* ---- highlight active nav link ---- */
(function(){
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{
    if(a.getAttribute('href') === page) a.classList.add('active');
  });
})();

/* =====================================================================
   SHOPIFY BUY BUTTON  — drop-in storefront
   ---------------------------------------------------------------------
   The store works in DEMO mode out of the box (static product cards).
   To go LIVE: open js/shopify-config.js, paste your store domain +
   Storefront API token + product IDs, then set SHOPIFY_ENABLED = true.
   Full step-by-step instructions are in README.md.
   ===================================================================== */
window.initShopify = function(){
  if (typeof SHOPIFY_CONFIG === 'undefined' || !SHOPIFY_CONFIG.enabled) {
    // DEMO MODE — wire up fake "add to cart" feedback so the UI feels real
    document.querySelectorAll('[data-demo-buy]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const name = btn.getAttribute('data-demo-buy');
        const bar = document.getElementById('demo-cart-bar');
        const count = document.getElementById('demo-cart-count');
        if(count) count.textContent = (parseInt(count.textContent||'0',10)+1);
        if(bar){
          bar.querySelector('.msg').textContent = `Added "${name}" to cart`;
          bar.style.display = 'flex';
          clearTimeout(window.__cartT);
          window.__cartT = setTimeout(()=>{ bar.style.display='none'; }, 2600);
        }
      });
    });
    return;
  }

  // LIVE MODE — load the Shopify Buy Button SDK and render real buttons
  const scriptURL = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';
  function loadClient(){
    const client = ShopifyBuy.buildClient({
      domain: SHOPIFY_CONFIG.domain,
      storefrontAccessToken: SHOPIFY_CONFIG.storefrontAccessToken
    });
    const ui = ShopifyBuy.UI.init(client);
    document.querySelectorAll('[data-shopify-product]').forEach(node=>{
      ui.createComponent('product', {
        id: node.getAttribute('data-shopify-product'),
        node,
        moneyFormat: '%24%7B%7Bamount%7D%7D',
        options: {
          product:{ buttonDestination:'cart',
            contents:{ img:false, title:false, price:true } },
          cart:{ startOpen:false }
        }
      });
    });
  }
  if (window.ShopifyBuy && window.ShopifyBuy.UI){ loadClient(); }
  else {
    const s=document.createElement('script'); s.async=true; s.src=scriptURL;
    s.onload=loadClient; document.head.appendChild(s);
  }
};
document.addEventListener('DOMContentLoaded', window.initShopify);

(function(){
  const correctPassword = 'tracksnack2026';
  const storageKey = 'tracksnack-site-unlocked';

  function ensureLockScreen(){
    if(document.querySelector('.lock-screen')) return;
    const overlay = document.createElement('div');
    overlay.className = 'lock-screen';
    overlay.innerHTML = `
      <div class="panel">
        <h1>ACCESS RESTRICTED</h1>
        <p>Enter the password to enter TRACKSNACK RECORDS.</p>
        <input id="site-password" type="password" placeholder="Password" autocomplete="current-password">
        <button id="unlock-site" type="button">UNLOCK</button>
        <div class="error" id="lock-error"></div>
      </div>`;
    document.body.prepend(overlay);
  }

  function unlockSite(){
    const passwordInput = document.getElementById('site-password');
    const errorEl = document.getElementById('lock-error');
    const entered = passwordInput?.value.trim() || '';
    if(entered === correctPassword){
      sessionStorage.setItem(storageKey, 'true');
      document.body.classList.remove('locked');
      if(errorEl) errorEl.textContent='';
      return;
    }
    if(errorEl) errorEl.textContent='Incorrect password';
  }

  function initLock(){
    ensureLockScreen();
    if(sessionStorage.getItem(storageKey) === 'true'){
      document.body.classList.remove('locked');
      return;
    }
    document.body.classList.add('locked');
    document.getElementById('unlock-site')?.addEventListener('click', unlockSite);
    document.getElementById('site-password')?.addEventListener('keydown', e => {
      if(e.key === 'Enter') unlockSite();
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initLock);
  } else {
    initLock();
  }
})();
