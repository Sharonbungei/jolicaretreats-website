
/* app.js — main SPA logic for Jolicare Treats (plain JS) */
(function(){
  // Data
  const PRODUCTS = [
    {id:101,title:'Zing Zang Sour Strips',category:'Sour',price:270,desc:'Tangy fruit strips dusted with sour crystals. 500g bag.',img:'./assets/Zing-Zang.png'},
    {id:102,title:'Acid Pop Pearls',category:'Sour',price:320,desc:'Tiny chewy pearls with an intense lemon hit.',img:'./assets/Acid-Pop.png'},
    {id:201,title:"Minty Morn Freshs",category:'Mint',price:450,desc:'Cooling peppermint drops made with natural mint extract.',img:'./assets/Minty-Morn.png'},
    {id:202,title:'Spearmint Crystals',category:'Mint',price:420,desc:'Light spearmint crystals for a gentle cool finish.',img:'./assets/Spearmint-Crystals.png'},
    {id:301,title:'Vanille Luxe Chews',category:'Vanilla',price:980,desc:'Butter-soft chews infused with Madagascar vanilla.',img:'./assets/Vanille-Luxe.png'},
    {id:302,title:'Classic Bean Drops',category:'Vanilla',price:880,desc:'Traditional vanilla drops using real vanilla bean.',img:'./assets/Classic-Bean.png'},
    {id:401,title:'Tropical Mango Chews',category:'Fruit Extracts',price:520,desc:'Real mango extract in every chew — tropical and sweet.',img:'./assets/Mango-Chews.png'},
    {id:402,title:'Passion Bloom Gummies',category:'Fruit Extracts',price:650,desc:'Gummies with premium passionfruit extract.',img:'./assets/Passion-Bloom.png'},
    {id:403,title:'Citrus Burst Medley',category:'Fruit Extracts',price:390,desc:'A zesty mix of lemon, lime and orange.',img:'./assets/Citrus-Burst.png'},
    {id:501,title:'Cocoa Velvet Truffles',category:'Chocolate',price:1250,desc:'Rich truffles with single-origin cocoa powder.',img:'./assets/Cocoa-Velvet.png'},
    {id:502,title:'Milk Choco Nibbles',category:'Chocolate',price:760,desc:'Creamy milk chocolate bites — crowd favourite.',img:'./assets/Milk-Choco.png'},
    {id:601,title:'Chili Lime Sparks',category:'Spicy',price:540,desc:'A daring spice & citrus candy for adventurous palates.',img:'./assets/Chili-Lime.png'},
    {id:602,title:'Ginger Gold Drops',category:'Spicy',price:480,desc:'Warm ginger candies using real ground ginger.',img:'https://via.placeholder.com/600x400?text=Ginger+Gold'}
  ];

  const LS_CART = 'jolicare_cart_v1';
  const LS_ORDERS = 'jolicare_orders_v1';
  const LS_FEEDBACK = 'jolicare_feedback';

  function $(s){return document.querySelector(s)}
  function formatKES(n){return 'KES ' + Number(n).toLocaleString();}

  function loadCart(){return JSON.parse(localStorage.getItem(LS_CART) || '[]')}
  function saveCart(c){localStorage.setItem(LS_CART, JSON.stringify(c))}
  function saveOrder(order){ const os = JSON.parse(localStorage.getItem(LS_ORDERS) || '[]'); os.push(order); localStorage.setItem(LS_ORDERS, JSON.stringify(os)); }
  function saveFeedback(fb){ const list = JSON.parse(localStorage.getItem(LS_FEEDBACK) || '[]'); list.push(fb); localStorage.setItem(LS_FEEDBACK, JSON.stringify(list)); }

  // Basic routing
  function navigate(hash){location.hash = hash}
  function getRoute(){return location.hash.replace('#','') || '/'}
  window.addEventListener('hashchange', render);

  // temp quantities
  const tempQty = {};
  PRODUCTS.forEach(p=> tempQty[p.id]=1);

  // initial render
  function render(){
    const root = document.getElementById('root');
    const route = getRoute();
    if(route === '/' || route === ''){ root.innerHTML = renderHome(); attachHome(); updateHeader(); }
    else if(route.startsWith('/products')){ root.innerHTML = renderShop(); attachShop(); updateHeader(); }
    else if(route.startsWith('/product/')){ const id = Number(route.split('/')[2]); root.innerHTML = renderProduct(id); attachProduct(id); updateHeader(); }
    else if(route === '/cart'){ root.innerHTML = renderCart(); attachCart(); updateHeader(); }
    else if(route === '/checkout'){ root.innerHTML = renderCheckout(); attachCheckout(); updateHeader(); }
    else if(route.startsWith('/confirmation')){ const params = new URLSearchParams(location.hash.split('?')[1] || ''); const oid = params.get('order') || '—'; root.innerHTML = renderConfirmation(oid); updateHeader(); }
    else { root.innerHTML = '<div class="container"><div class="card"><h3>Not found</h3></div></div>'; updateHeader(); }
    updateCartBadge();
  }

  // header + footer fragments
  function header(){ return `
    <header class="container top" style="display:flex;align-items:center;gap:12px">
      <div class="brand" style="display:flex;align-items:center;gap:12px">
        <div class="logo">JT</div>
        <div>
          <h1 style="margin:0">Jolicare Treats</h1>
          <div class="muted" style="font-size:13px">Handmade & curated candy — Candy Haven</div>
        </div>
      </div>
      <nav style="margin-left:12px">
        <a href="#/">Home</a> <a href="#/products">Shop</a> <a href="#/cart">Cart</a>
      </nav>
      <div style="flex:1"></div>
      <div style="display:flex;gap:10px;align-items:center">
        <div class="search" style="display:flex;align-items:center;gap:8px;padding:6px;border-radius:10px">
          <input id="globalSearchHeader" placeholder="Search candies..." />
        </div>
        <button class="icon-btn" onclick="navigate('#/cart')">Cart <span id="smallCartCount" style="background:var(--brand);color:#fff;padding:3px 8px;border-radius:10px;margin-left:6px">0</span></button>
      </div>
    </header>
  `;}

  function footer(){ return `
    <footer class="container" style="margin-top:40px">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap">
        <div><strong>Jolicare Treats</strong><div class="muted">Sweetness crafted with care • Nairobi</div></div>
        <div class="muted">© Jolicare Treats — Candy Haven</div>
      </div>
    </footer>
  `;}

  // Pages
  function renderHome(){
    const cats = [...new Set(PRODUCTS.map(p=>p.category))];
    return `
      ${header()}
      <main class="container">
        <section class="hero">
          <div class="hero-left">
            <h2>Sweet meets craft — Jolicare Treats</h2>
            <p class="muted">Curated candies by ingredients — choose a 500g bag and enjoy. Prices shown in KES.</p>
            <div class="pills" id="homePills">
              <div class="pill active" data-cat="">All</div>
              ${cats.map(c=>`<div class="pill" data-cat="${c}">${c}</div>`).join('')}
            </div>
            <div class="products" id="homeProducts">
              ${PRODUCTS.slice(0,8).map(p=>productCard(p)).join('')}
            </div>
          </div>
          <div class="hero-right">
            <div class="promo-card">
              <h3 style="margin:0">Limited edition</h3>
              <p class="muted">Try our new Vanille Luxe Chews — handcrafted with Madagascar vanilla. While stocks last.</p>
              <div style="margin-top:12px"><button class="addBtn" onclick="navigate('#/products')">Shop full range</button></div>
            </div>
          </div>
        </section>
      </main>
      ${footer()}
    `;
  }

  function renderShop(){
    const cats = [...new Set(PRODUCTS.map(p=>p.category))];
    return `
      ${header()}
      <main class="container" style="padding:12px 0">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div><h2 style="margin:0">All Candies</h2><div class="muted">Filter by ingredient category or search</div></div>
          <div style="display:flex;gap:8px;align-items:center"><input id="searchInput" placeholder="Search by name or ingredient" /><select id="sortSelect"><option value="">Sort</option><option value="low">Price ↑</option><option value="high">Price ↓</option></select></div>
        </div>
        <div class="pills" id="filterPills" style="margin-top:12px">
          <div class="pill active" data-cat="">All</div>
          ${cats.map(c=>`<div class="pill" data-cat="${c}">${c}</div>`).join('')}
        </div>
        <div class="products" id="productsGrid" style="margin-top:12px"></div>
      </main>
      ${footer()}
    `;
  }

  function renderProduct(id){
    const p = PRODUCTS.find(x=>x.id===id);
    if(!p) return `<div class="container card" style="padding:18px"><h3>Not found</h3></div>`;
    return `
      ${header()}
      <main class="container" style="padding:12px;">
        <div style="display:flex;gap:18px;flex-wrap:wrap">
          <div style="flex:1;min-width:320px" class="card">
            <div class="thumb" style="height:360px"><img src="${p.img}" alt="${p.title}"/></div>
          </div>
          <div style="flex:1;min-width:320px;display:flex;flex-direction:column;gap:12px">
            <div class="card">
              <h2 style="margin:0">${p.title}</h2>
              <div class="muted">${p.category}</div>
              <div style="margin-top:8px;font-weight:800;font-size:20px">${formatKES(p.price)} / 500g</div>
              <p class="muted">${p.desc}</p>
              <div style="display:flex;gap:8px;align-items:center;margin-top:10px">
                <div class="quantity" style="transform:none">
                  <button onclick="decrease(${p.id})">-</button>
                  <div id="q-${p.id}-detail" style="padding:0 10px;min-width:30px;text-align:center">1</div>
                  <button onclick="increase(${p.id})">+</button>
                </div>
                <button class="addBtn" onclick="addToCart(${p.id}, true)">Add to cart</button>
              </div>
            </div>
            <div class="card">
              <h4 style="margin:0">Feedback</h4>
              <p class="muted">Share a short review about this candy. (Demo stores the feedback locally unless you configure a SheetDB endpoint.)</p>
              <form id="fbForm">
                <label>Name <input id="fbName" required /></label>
                <label>Rating <select id="fbRating"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></label>
                <label>Comment <textarea id="fbComment" rows="3"></textarea></label>
                <div style="display:flex;gap:8px;margin-top:8px"><button class="addBtn" type="submit">Send</button><div id="fbNote" class="muted" style="align-self:center"></div></div>
              </form>
            </div>
          </div>
        </div>
      </main>
      ${footer()}
    `;
  }

  function renderCart() {
    const cart = loadCart();
    if (cart.length === 0)
        return `${header()}<main class="container card" style="padding:18px;margin:18px"><h3>Your cart is empty</h3><p class="muted">Add some treats — they're waiting!</p></main>${footer()}`;

    const lines = cart.map(i => {
        const p = PRODUCTS.find(x => x.id === i.id);
        return `
            <div class="card cart-item">
                <div class="thumb" style="width:120px;height:88px"><img src="${p.img}"/></div>
                <div style="flex:1">
                    <div style="font-weight:700">${p.title}</div>
                    <div class="muted">${p.category}</div>
                </div>
                <div style="text-align:right">
                    <div style="font-weight:800">${formatKES(p.price * i.qty)}</div>
                    <div class="muted">${formatKES(p.price)} / 500g</div>
                    <div style="margin-top:8px">
                        <button onclick="changeQty(${p.id}, -1)" class="pill">-</button>
                        <span style="margin:0 8px">${i.qty}</span>
                        <button onclick="changeQty(${p.id}, 1)" class="pill">+</button>
                        <button onclick="remove(${p.id})" style="margin-left:8px;background:#ffdddd;border:0;padding:6px;border-radius:8px">Remove</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    const total = cart.reduce(
        (s, i) => s + i.qty * (PRODUCTS.find(p => p.id === i.id).price),
        0
    );

    return `
        ${header()}
        <main class="container" style="padding:12px">
            <h2>Cart</h2>
            <div style="display:flex;gap:18px;flex-wrap:wrap">
                <div style="flex:1">${lines}</div>
                <aside style="width:320px" class="card">
                    <div style="font-weight:800">Order Summary</div>
                    <div class="muted">Items: ${cart.reduce((s, i) => s + i.qty, 0)}</div>
                    <div style="margin-top:12px;font-size:18px;font-weight:800">Total: ${formatKES(total)}</div>
                    
                    <div style="margin-top:12px">
                        <button class="addBtn" onclick="
                            (function() {
                                const user = JSON.parse(localStorage.getItem('jolicare_user') || 'null');
                                if (!user) {
                                    localStorage.setItem('redirect_after_login', '/#/checkout');
                                    window.location.href = 'login.html';
                                    return;
                                }
                                navigate('#/checkout');
                            })()
                        ">
                            Proceed to checkout
                        </button>
                    </div>
                </aside>
            </div>
        </main>
        ${footer()}
    `;
}

  function renderCheckout(){
    const cart = loadCart();
    if(cart.length===0) return `${header()}<main class="container card" style="padding:18px;margin:18px"><h3>Your cart is empty</h3></main>${footer()}`;
    const total = cart.reduce((s,i)=> s + i.qty*(PRODUCTS.find(p=>p.id===i.id).price),0);
    return `
      ${header()}
      <main class="container card" style="max-width:760px;margin:18px auto">
        <h3>Payment</h3>
        <div style="display:flex;gap:18px;flex-wrap:wrap">
          <div style="flex:1;min-width:300px">
            <form id="paymentForm">
              <label>Full name <input id="shipName" required /></label>
              <label>Address <input id="shipAddress" required /></label>
              <label>City <input id="shipCity" required /></label>
              <label>Country <input id="shipCountry" required /></label>
              <h4>Payment</h4>
              <label>Card number <input id="cardNumber" placeholder="4111 1111 1111 1111" pattern="\d{13,19}" required /></label>
              <label>Expiry <input id="cardExpiry" placeholder="MM/YY" required /></label>
              <label>CVV <input id="cardCvv" required /></label>
              <div style="display:flex;gap:8px;margin-top:12px"><button class="addBtn" type="submit">Pay ${formatKES(total)}</button></div>
              <div id="payMsg" class="muted" style="margin-top:8px"></div>
            </form>
          </div>
          <div style="width:320px">
            <div class="card">
              <h4>Order Summary</h4>
              ${cart.map(item=>{ const p = PRODUCTS.find(x=>x.id===item.id); return `<div style="display:flex;justify-content:space-between"><div>${p.title} x ${item.qty}</div><div>${formatKES(p.price * item.qty)}</div></div>` }).join('')}
              <hr style="margin:12px 0" />
              <div style="display:flex;justify-content:space-between;color:var(--muted)"><div>Subtotal</div><div>${formatKES(total)}</div></div>
            </div>
          </div>
        </div>
      </main>
      ${footer()}
    `;
  }

  function renderConfirmation(orderId){
    return `
      ${header()}
      <main class="container card" style="text-align:center">
        <h2>Thank you!</h2>
        <p>Your order <strong>#${orderId}</strong> has been placed.</p>
        <p>We saved your order to localStorage (demo).</p>
        <button class="addBtn" onclick="navigate('#/')">Continue shopping</button>
      </main>
      ${footer()}
    `;
  }

  function productCard(p){
    return `
      <article class="card">
        <div class="thumb"><img src="${p.img}" alt="${p.title}" /></div>
        <div class="meta">
          <div>
            <div class="title">${p.title}</div>
            <div class="muted" style="font-size:13px">${p.category}</div>
          </div>
          <div class="price">${formatKES(p.price)}</div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="actions">
            <div class="quantity" data-id="${p.id}">
              <button onclick="decrease(${p.id})">-</button>
              <div style="padding:0 10px;min-width:26px;text-align:center" id="q-${p.id}">1</div>
              <button onclick="increase(${p.id})">+</button>
            </div>
          </div>
          <div>
            <button class="addBtn" onclick="addToCart(${p.id})">Add</button>
          </div>
        </div>
        <div class="muted" style="font-size:13px;margin-top:6px">${p.desc}</div>
      </article>
    `;
  }

  // Interaction helpers
  function updateCartBadge(){
    const cart = loadCart(); const total = cart.reduce((s,i)=>s+i.qty,0);
    const el = document.getElementById('smallCartCount'); if(el) el.textContent = total;
    const headerBadge = document.getElementById('cartCount'); if(headerBadge) headerBadge.textContent = total;
  }

  window.increase = function(id){ tempQty[id] = (tempQty[id]||1) + 1; const els = document.querySelectorAll(`#q-${id}, #q-${id}-detail`); els.forEach(el=>el && (el.textContent = tempQty[id])); }
  window.decrease = function(id){ tempQty[id] = Math.max(1, (tempQty[id]||1) - 1); const els = document.querySelectorAll(`#q-${id}, #q-${id}-detail`); els.forEach(el=>el && (el.textContent = tempQty[id])); }

  window.addToCart = function(id, fromDetail){
    const qty = tempQty[id] || 1; const cart = loadCart(); const found = cart.find(i=>i.id===id);
    if(found) found.qty += qty; else cart.push({id, qty}); saveCart(cart); updateCartBadge();
    // small toast
    const note = document.createElement('div'); note.textContent = 'Added to cart'; note.style.position='fixed'; note.style.bottom='24px'; note.style.left='50%'; note.style.transform='translateX(-50%)'; note.style.padding='10px 14px'; note.style.background='linear-gradient(90deg,var(--brand),#ff8aa0)'; note.style.color='#fff'; note.style.borderRadius='10px'; note.style.boxShadow='0 12px 28px rgba(15,23,42,0.16)'; document.body.appendChild(note); setTimeout(()=>note.remove(),900);
  }

  window.changeQty = function(id, delta){ let cart = loadCart(); cart = cart.map(i=> i.id===id ? {...i, qty: Math.max(0,i.qty+delta)} : i).filter(i=>i.qty>0); saveCart(cart); render(); updateCartBadge(); }
  window.remove = function(id){ const c = loadCart().filter(i=>i.id!==id); saveCart(c); render(); updateCartBadge(); }

  // Checkout handling
  function attachCheckout(){
    const form = document.getElementById('paymentForm');
    if(!form) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('shipName').value.trim();
      const addr = document.getElementById('shipAddress').value.trim();
      const city = document.getElementById('shipCity').value.trim();
      const country = document.getElementById('shipCountry').value.trim();
      const card = document.getElementById('cardNumber').value.replace(/\s/g,'');
      const cvv = document.getElementById('cardCvv').value.trim();
      if(!name||!addr||!city||!country){ document.getElementById('payMsg').textContent = 'Please fill shipping details'; return; }
      if(!/^\d{13,19}$/.test(card)){ document.getElementById('payMsg').textContent = 'Enter a valid card number (digits)'; return; }
      if(!/^\d{3,4}$/.test(cvv)){ document.getElementById('payMsg').textContent = 'Invalid CVV'; return; }
      document.getElementById('payMsg').textContent = 'Processing payment...';
      setTimeout(function(){
        const orderId = 'ORD' + Math.floor(Math.random()*900000 + 100000);
        // save order to localStorage
        const order = {id: orderId, name, address: addr, city, country, items: loadCart(), total: loadCart().reduce((s,i)=> s + i.qty*(PRODUCTS.find(p=>p.id===i.id).price),0), date: new Date().toISOString()};
        saveOrder(order);
        // clear cart
        localStorage.removeItem(LS_CART);
        updateCartBadge();
        navigate('#/confirmation?order=' + orderId);
      }, 900);
    });
  }

  // Feedback handling on product page
  function attachProduct(id){
    const fb = document.getElementById('fbForm');
    if(fb) fb.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('fbName').value.trim();
      const rating = document.getElementById('fbRating').value;
      const comment = document.getElementById('fbComment').value.trim();
      const payload = {productId:id, name, rating, comment, date:new Date().toISOString()};
      // Try to send to SheetDB if configured — placeholder approach
      const SHEETDB_URL = ''; // <-- replace with your SheetDB URL to send feedback to Google Sheets via SheetDB
      if(SHEETDB_URL){
        fetch(SHEETDB_URL, {method:'POST',headers:{'Content-Type':'application/json'},body: JSON.stringify(payload)})
          .then(res=>res.ok ? document.getElementById('fbNote').textContent = 'Sent' : document.getElementById('fbNote').textContent='Failed')
          .catch(err=>{ console.error(err); document.getElementById('fbNote').textContent='Error'; });
      } else {
        saveFeedback(payload);
        document.getElementById('fbNote').textContent = 'Saved locally';
        setTimeout(()=>{ document.getElementById('fbNote').textContent=''; }, 1200);
        fb.reset();
      }
    });
    // init quantity display
    const el = document.getElementById('q-' + id + '-detail'); if(el) el.textContent = tempQty[id] || 1;
  }

  // attachShop & attachHome
  function attachShop(){
    const wrap = document.getElementById('productsGrid');
    const input = document.getElementById('searchInput');
    const sort = document.getElementById('sortSelect');
    function draw(){
      let list = PRODUCTS.slice();
      const query = (input.value || '').toLowerCase();
      if(query) list = list.filter(p=> (p.title + p.desc + p.category).toLowerCase().includes(query));
      const active = document.querySelector('#filterPills .pill.active');
      if(active && active.dataset.cat) list = list.filter(p=>p.category===active.dataset.cat);
      if(sort.value === 'low') list.sort((a,b)=>a.price-b.price);
      if(sort.value === 'high') list.sort((a,b)=>b.price-a.price);
      wrap.innerHTML = list.map(productCard).join('');
      PRODUCTS.forEach(p=>{ const q = document.getElementById('q-' + p.id); if(q) q.textContent = tempQty[p.id]; });
    }
    draw();
    input.addEventListener('input', draw);
    sort.addEventListener('change', draw);
    document.querySelectorAll('#filterPills .pill').forEach(p=> p.addEventListener('click', e=>{ document.querySelectorAll('#filterPills .pill').forEach(x=>x.classList.remove('active')); e.target.classList.add('active'); draw(); }));
  }

  function attachHome(){
    document.querySelectorAll('#homePills .pill').forEach(p=> p.addEventListener('click', e=>{ document.querySelectorAll('#homePills .pill').forEach(x=>x.classList.remove('active')); e.target.classList.add('active'); const cat = e.target.getAttribute('data-cat'); renderHomeFilter(cat); }));
  }
  function renderHomeFilter(cat){ const wrap = document.getElementById('homeProducts'); let list = PRODUCTS.slice(0,8); if(cat) list = PRODUCTS.filter(p=>p.category===cat); wrap.innerHTML = list.map(productCard).join(''); PRODUCTS.forEach(p=>{ const q = document.getElementById('q-' + p.id); if(q) q.textContent = tempQty[p.id]; }); }

  // Header search binding
  function updateHeader(){
    const gh = document.getElementById('globalSearchHeader');
    if(gh) gh.addEventListener('input', function(e){ const q = e.target.value.trim(); if(!q) return; navigate('#/products'); setTimeout(()=>{ const si = document.getElementById('searchInput'); if(si){ si.value = q; si.dispatchEvent(new Event('input')); } }, 120); });
  }

  // Expose some functions globally for inline onclicks
  window.navigate = navigate;
  window.updateCartBadge = updateCartBadge;
  window.checkout = function(){ navigate('#/checkout'); };

  // Start
  render();

})();
