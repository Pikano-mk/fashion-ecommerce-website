
/* ---------------- ICONS ---------------- */
function icon(type,color){
  const c = color || '#2B2130';
  const icons = {
    tee: `<svg viewBox="0 0 100 100"><path d="M30 8 L10 24 L20 40 L30 34 L30 92 L70 92 L70 34 L80 40 L90 24 L70 8 L60 16 Q50 22 40 16 Z" fill="${c}" stroke="#2B2130" stroke-width="3" stroke-linejoin="round"/></svg>`,
    hoodie: `<svg viewBox="0 0 100 100"><path d="M50 6 C34 6 26 18 26 26 L10 34 L18 50 L26 46 L26 92 L74 92 L74 46 L82 50 L90 34 L74 26 C74 18 66 6 50 6 Z" fill="${c}" stroke="#2B2130" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="30" r="7" fill="none" stroke="#2B2130" stroke-width="3"/></svg>`,
    dress: `<svg viewBox="0 0 100 100"><path d="M38 8 L28 24 L20 92 L80 92 L72 24 L62 8 Q50 16 38 8 Z" fill="${c}" stroke="#2B2130" stroke-width="3" stroke-linejoin="round"/><path d="M28 24 Q50 34 72 24" fill="none" stroke="#2B2130" stroke-width="2.5"/></svg>`,
    skirt: `<svg viewBox="0 0 100 100"><path d="M28 18 L72 18 L88 86 L12 86 Z" fill="${c}" stroke="#2B2130" stroke-width="3" stroke-linejoin="round"/><path d="M28 18 Q50 30 72 18" fill="none" stroke="#2B2130" stroke-width="2.5"/></svg>`,
    pants: `<svg viewBox="0 0 100 100"><path d="M24 10 L76 10 L80 92 L60 92 L50 40 L40 92 L20 92 Z" fill="${c}" stroke="#2B2130" stroke-width="3" stroke-linejoin="round"/></svg>`,
    cardigan: `<svg viewBox="0 0 100 100"><path d="M32 8 L14 22 L22 40 L32 34 L32 92 L48 92 L48 46 L52 46 L52 92 L68 92 L68 34 L78 40 L86 22 L68 8 L58 16 L50 20 L42 16 Z" fill="${c}" stroke="#2B2130" stroke-width="3" stroke-linejoin="round"/></svg>`,
    tote: `<svg viewBox="0 0 100 100"><rect x="18" y="34" width="64" height="56" rx="8" fill="${c}" stroke="#2B2130" stroke-width="3"/><path d="M32 34 C32 18 68 18 68 34" fill="none" stroke="#2B2130" stroke-width="4"/><circle cx="50" cy="60" r="6" fill="none" stroke="#2B2130" stroke-width="2.5"/></svg>`,
    blouse: `<svg viewBox="0 0 100 100"><path d="M30 8 L12 22 L20 38 L30 32 L30 92 L70 92 L70 32 L80 38 L88 22 L70 8 L58 14 Q50 20 42 14 Z" fill="${c}" stroke="#2B2130" stroke-width="3" stroke-linejoin="round"/><path d="M50 20 L50 60" stroke="#2B2130" stroke-width="2"/></svg>`
  };
  return icons[type] || icons.tee;
}

/* ---------------- PRODUCT DATA ---------------- */
const PRODUCTS = [
  {id:'d1', name:'Cloudberry Hoodie', color:'Mint', price:38, oldPrice:52, type:'hoodie', tint:'#8FE3C4', section:'discount', badge:'-27%'},
  {id:'d2', name:'Peachy Pleat Skirt', color:'Peach', price:29, oldPrice:40, type:'skirt', tint:'#FFC29B', section:'discount', badge:'-26%'},
  {id:'d3', name:'Moonlight Cami', color:'Lavender', price:24, oldPrice:32, type:'blouse', tint:'#D9CFFF', section:'discount', badge:'-25%'},
  {id:'d4', name:'Strawberry Milk Tee', color:'Pink', price:19, oldPrice:26, type:'tee', tint:'#FFD3E1', section:'discount', badge:'-27%'},

  {id:'b1', name:'Cottontail Cardigan', color:'Cream', price:46, type:'cardigan', tint:'#FFF3D9', section:'best', badge:'Best Seller'},
  {id:'b2', name:'Bubble Sleeve Blouse', color:'Lilac', price:36, type:'blouse', tint:'#E4DBFF', section:'best', badge:'Best Seller'},
  {id:'b3', name:'Daisy Chain Sundress', color:'Butter Yellow', price:44, type:'dress', tint:'#FFE9A8', section:'best', badge:'Best Seller'},
  {id:'b4', name:'Sherbet Wide-Leg Pants', color:'Mint', price:42, type:'pants', tint:'#B7EFDA', section:'best', badge:'Best Seller'},

  {id:'p1', name:'Signature Ribbon Sweatshirt', color:'Blush', price:54, type:'hoodie', tint:'#FFD3E1', section:'brand', badge:'House Label'},
  {id:'p2', name:'Petal Tote Bag', color:'Lavender', price:28, type:'tote', tint:'#D9CFFF', section:'brand', badge:'House Label'},
  {id:'p3', name:'Embroidered Logo Tee', color:'Cream', price:32, type:'tee', tint:'#FFF3D9', section:'brand', badge:'House Label'}
];

/* ---------------- RENDER PRODUCT CARDS ---------------- */
function productCard(p, variant){
  const ribbonClass = variant === 'discount' ? 'sale' : variant === 'best' ? 'best' : 'brand';
  const priceHtml = p.oldPrice
    ? `<span class="p-price">$${p.price}</span><span class="p-old">$${p.oldPrice}</span>`
    : `<span class="p-price">$${p.price}</span>`;
  const heart = variant !== 'discount' ? `
    <button class="fav-heart" onclick="toggleFav(this)" aria-label="Save to favorites">
      <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10-9.2C.5 8 2.4 4.5 6 4.5c2 0 3.5 1.1 6 3.6 2.5-2.5 4-3.6 6-3.6 3.6 0 5.5 3.5 4 7.3C19.5 16.4 12 21 12 21Z"/></svg>
    </button>` : '';
  return `
  <div class="card ${variant === 'discount' ? 'discount-card' : ''} reveal" data-id="${p.id}">
    ${heart}
    <div class="ribbon ${ribbonClass}">${p.badge}</div>
    <div class="blob-frame" style="background:${p.tint}">
      ${icon(p.type, '#ffffff')}
    </div>
    <div class="p-name">${p.name}</div>
    <div class="p-color">${p.color}</div>
    <div class="p-price-row">${priceHtml}</div>
    <button class="add-btn" onclick="addToCart('${p.id}', this)">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
      Add to Cart
    </button>
  </div>`;
}

function renderProducts(){
  document.getElementById('discountRow').innerHTML =
    PRODUCTS.filter(p=>p.section==='discount').map(p=>productCard(p,'discount')).join('');
  document.getElementById('bestGrid').innerHTML =
    PRODUCTS.filter(p=>p.section==='best').map(p=>productCard(p,'best')).join('');
  document.getElementById('brandGrid').innerHTML =
    PRODUCTS.filter(p=>p.section==='brand').map(p=>productCard(p,'brand')).join('');
}
renderProducts();

/* hero pins + brand art icons */
document.getElementById('icon-hoodie-slot').innerHTML = icon('hoodie','#FF7AA8');
document.getElementById('icon-dress-slot').innerHTML = icon('dress','#B6A6FF');
document.getElementById('icon-tote-slot').innerHTML = icon('tote','#5FCBA6');
document.getElementById('icon-pants-slot').innerHTML = icon('pants','#FFC29B');
document.getElementById('icon-tee-slot').innerHTML = icon('tee','#FFD766');
document.getElementById('icon-brand1').innerHTML = icon('hoodie','#FF7AA8');
document.getElementById('icon-brand2').innerHTML = icon('tote','#B6A6FF');
document.getElementById('icon-brand3').innerHTML = icon('tee','#5FCBA6');

function toggleFav(btn){
  btn.classList.toggle('on');
}

/* ---------------- CART LOGIC ---------------- */
let cart = [];

function addToCart(id, btnEl){
  const product = PRODUCTS.find(p=>p.id===id);
  const existing = cart.find(i=>i.id===id);
  if(existing){ existing.qty += 1; } else { cart.push({...product, qty:1}); }
  updateCartUI();
  showToast(`${product.name} added to cart`);

  if(btnEl){
    const original = btnEl.innerHTML;
    btnEl.classList.add('added');
    btnEl.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Added!`;
    setTimeout(()=>{ btnEl.classList.remove('added'); btnEl.innerHTML = original; }, 1200);
  }
}

function changeQty(id, delta){
  const item = cart.find(i=>i.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){ cart = cart.filter(i=>i.id!==id); }
  updateCartUI();
}

function removeItem(id){
  cart = cart.filter(i=>i.id!==id);
  updateCartUI();
}

function updateCartUI(){
  const count = cart.reduce((s,i)=>s+i.qty,0);
  const countEl = document.getElementById('cartCount');
  countEl.textContent = count;
  countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump');

  const body = document.getElementById('drawerBody');
  if(cart.length === 0){
    body.innerHTML = `<div class="empty-cart">
      <svg viewBox="0 0 24 24" fill="none" stroke="#6E5F72" stroke-width="1.6"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
      <div>Your cart is feeling a little empty.</div>
    </div>`;
  } else {
    body.innerHTML = cart.map(i => `
      <div class="cart-item">
        <div class="thumb" style="background:${i.tint}">${icon(i.type,'#ffffff')}</div>
        <div class="info">
          <div class="nm">${i.name}</div>
          <div class="cl">${i.color}</div>
          <div class="qty-row">
            <button class="qty-btn" onclick="changeQty('${i.id}',-1)">−</button>
            <span>${i.qty}</span>
            <button class="qty-btn" onclick="changeQty('${i.id}',1)">+</button>
            <span class="remove-x" onclick="removeItem('${i.id}')" style="cursor:pointer;">Remove</span>
          </div>
        </div>
        <div class="item-price">$${(i.price * i.qty).toFixed(2)}</div>
      </div>
    `).join('');
  }

  const subtotal = cart.reduce((s,i)=>s + i.price*i.qty, 0);
  document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
}
updateCartUI();

/* ---------------- DRAWER OPEN/CLOSE ---------------- */
const drawer = document.getElementById('drawer');
const overlay = document.getElementById('overlay');
function openDrawer(){ drawer.classList.add('open'); overlay.classList.add('show'); }
function closeDrawer(){ drawer.classList.remove('open'); overlay.classList.remove('show'); }
document.getElementById('cartBtn').addEventListener('click', openDrawer);
document.getElementById('closeDrawer').addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);

document.getElementById('checkoutBtn').addEventListener('click', ()=>{
  if(cart.length === 0){ showToast("Your cart is empty!"); return; }
  showToast("Checkout is just a demo for now 🌸");
});

/* ---------------- TOAST ---------------- */
let toastTimer;
function showToast(msg){
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toast.classList.remove('show'), 2200);
}

/* ---------------- MOBILE NAV ---------------- */
const burger = document.getElementById('burgerBtn');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', ()=> navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=> navLinks.classList.remove('open')));

/* ---------------- SCROLL REVEAL ---------------- */
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); observer.unobserve(e.target); }
  });
}, {threshold:0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
