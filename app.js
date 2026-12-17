{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '$' + n.toFixed(2);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('nb_' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('nb_' + k, JSON.stringify(v)); } catch {} },
};

// ---------- Products (sample) ----------
const P = [
  {id:'huila',    name:'Huila Sunrise',     origin:'Colombia',          roast:'medium', price:18, color:'#ff5b3a', notes:['Caramel','Red apple','Cocoa'],          acid:3, body:3, sweet:4, process:'Washed',       alt:'1,700 m', desc:'Our everyday favourite. Round and sweet, with a crisp apple finish that works as espresso or filter.'},
  {id:'yirga',    name:'Yirgacheffe Bloom', origin:'Ethiopia',          roast:'light',  price:21, color:'#f2b632', notes:['Jasmine','Lemon','Peach'],             acid:5, body:2, sweet:4, process:'Washed',       alt:'2,000 m', desc:'Floral and bright, like iced tea with stone fruit. Best brewed as pour-over.'},
  {id:'night',    name:'Night Shift',       origin:'Brazil & Sumatra',  roast:'dark',   price:16, color:'#2b1a12', notes:['Dark chocolate','Molasses','Cedar'],   acid:1, body:5, sweet:3, process:'Natural & wet-hulled', alt:'1,100 m', desc:'Heavy, smoky and smooth. Made for milk drinks and early starts.'},
  {id:'antigua',  name:'Antigua Volcán',    origin:'Guatemala',         roast:'medium', price:19, color:'#3f8f6b', notes:['Brown sugar','Orange','Almond'],       acid:3, body:4, sweet:4, process:'Washed',       alt:'1,600 m', desc:'Grown on volcanic slopes. Balanced, nutty and sweet with a hint of citrus.'},
  {id:'nyeri',    name:'Nyeri Peaks',       origin:'Kenya',             roast:'light',  price:23, color:'#9b3d8c', notes:['Blackcurrant','Grapefruit','Cane sugar'],acid:5, body:3, sweet:3, process:'Washed',     alt:'1,850 m', desc:'Juicy and bold, with the berry punch Kenyan coffees are loved for.'},
  {id:'house',    name:'House Blend',       origin:'Colombia & Brazil', roast:'medium', price:15, color:'#1f4fbf', notes:['Milk chocolate','Hazelnut','Toffee'],  acid:2, body:4, sweet:4, process:'Washed & natural', alt:'1,300 m', desc:'Comforting and easy. The coffee we pour all day in our café.'},
  {id:'decaf',    name:'Decaf Daybreak',    origin:'Peru',              roast:'medium', price:17, color:'#8aa0b8', notes:['Cocoa','Plum','Graham cracker'],       acid:2, body:3, sweet:4, process:'Swiss Water decaf', alt:'1,500 m', desc:'All the flavour, none of the caffeine. Decaffeinated with water only.'},
  {id:'cold',     name:'Cold Brew Coarse',  origin:'Brazil',            roast:'dark',   price:16, color:'#0f6b73', notes:['Fudge','Toffee','Walnut'],             acid:1, body:5, sweet:4, process:'Natural',      alt:'1,000 m', desc:'Pre-ground coarse for cold brew. Steep overnight for a smooth, chocolatey concentrate.'},
];
const BY = Object.fromEntries(P.map(p => [p.id, p]));
const SIZES = [['12oz', '12 oz', 1], ['2lb', '2 lb', 2.4]];
const GRINDS = ['Whole bean', 'Espresso', 'Pour-over', 'Drip', 'French press'];
const ROASTS = {light:1, medium:2, dark:3};
const unitPrice = (p, size) => p.price * (SIZES.find(s => s[0] === size) || SIZES[0])[2];

// ---------- Bag illustration ----------
function bag(p, uid) {
  const words = p.name.split(' '), l1 = words.slice(0, Math.ceil(words.length / 2)).join(' '), l2 = words.slice(Math.ceil(words.length / 2)).join(' ');
  const fs = Math.min(15, 94 / (Math.max(l1.length, l2.length) * 0.86));
  const dots = [1, 2, 3].map(i => `<circle cx="${86 + i * 10}" cy="206" r="3.5" fill="${i <= ROASTS[p.roast] ? '#2b1a12' : 'none'}" stroke="#2b1a12" stroke-width="1.5"/>`).join('');
  return `<svg viewBox="0 0 200 290" role="img" aria-label="${esc(p.name)} coffee bag">
    <ellipse cx="100" cy="272" rx="82" ry="10" fill="#000" opacity=".14"/>
    <path d="M30 40 L170 40 L178 262 Q100 270 22 262Z" fill="${p.color}"/>
    <path d="M150 40 L170 40 L178 262 Q168 263 158 264Z" fill="#000" opacity=".18"/>
    <path d="M32 44 L25 258" stroke="#fff" stroke-width="2" opacity=".25"/>
    <rect x="30" y="16" width="140" height="28" rx="2" fill="${p.color}"/>
    <rect x="30" y="16" width="140" height="28" rx="2" fill="#000" opacity=".22"/>
    <path d="M36 24 H164 M36 30 H164 M36 36 H164" stroke="#fff" stroke-width="1" opacity=".25"/>
    <circle cx="100" cy="72" r="7" fill="#fff" opacity=".3"/><circle cx="100" cy="72" r="3" fill="#000" opacity=".2"/>
    <rect x="46" y="104" width="108" height="118" rx="6" fill="#fffaf5"/>
    <text x="100" y="124" text-anchor="middle" font-family="Syne,sans-serif" font-weight="800" font-size="7.5" letter-spacing="1" fill="#2b1a12">NORTHBOUND</text>
    <path d="M60 132 H140" stroke="#2b1a12" stroke-width="1"/>
    <text x="100" y="154" text-anchor="middle" font-family="Syne,sans-serif" font-weight="800" font-size="${fs.toFixed(1)}" fill="#2b1a12">${esc(l1)}</text>
    <text x="100" y="172" text-anchor="middle" font-family="Syne,sans-serif" font-weight="800" font-size="${fs.toFixed(1)}" fill="#2b1a12">${esc(l2)}</text>
    <text x="100" y="190" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="9.5" fill="#6f5f57">${esc(p.origin)}</text>
    ${dots}
  </svg>`;
}

// ---------- Cart ----------
let cart = store.get('cart', []).filter(i => BY[i.id]);
const count = () => cart.reduce((s, i) => s + i.qty, 0);
const saveCart = () => { store.set('cart', cart); const c = $('#cartCount'); if (c) c.textContent = count(); };
function addToCart(id, size, grind, qty) {
  const hit = cart.find(i => i.id === id && i.size === size && i.grind === grind);
  if (hit) hit.qty += qty; else cart.push({id, size, grind, qty});
  saveCart();
}
saveCart();

// ---------- Shop (home) ----------
const listEl = $('#products');
if (listEl) {
  $('#heroArt').innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4%;align-items:end;padding-top:10px">
    <div style="transform:translateY(8%) rotate(-5deg)">${bag(BY.yirga, 'h1')}</div><div>${bag(BY.huila, 'h2')}</div><div style="transform:translateY(8%) rotate(5deg)">${bag(BY.night, 'h3')}</div></div>`;
  let roast = 'all';
  $('#roasts').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    roast = b.dataset.r;
    $('#roasts').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    draw();
  });
  $('#sort').addEventListener('change', draw);
  function draw() {
    let list = P.filter(p => roast === 'all' || p.roast === roast);
    const s = $('#sort').value;
    if (s === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (s === 'high') list = [...list].sort((a, b) => b.price - a.price);
    if (s === 'roast') list = [...list].sort((a, b) => ROASTS[a.roast] - ROASTS[b.roast]);
    listEl.innerHTML = list.map(p => `<a class="prod" href="product.html?id=${p.id}" data-id="${p.id}">
      <div class="pic">${bag(p, 'g' + p.id)}</div>
      <h3>${esc(p.name)}</h3>
      <span class="roast">${p.roast[0].toUpperCase() + p.roast.slice(1)} roast</span>
      <div class="notes">${p.notes.map(esc).join(' · ')}</div>
      <div class="meta"><span>${esc(p.origin)}</span><span>${money(p.price)}</span></div>
    </a>`).join('');
  }
  listEl.addEventListener('click', e => { const a = e.target.closest('[data-id]'); if (a) try { sessionStorage.setItem('nb_view', a.dataset.id); } catch {} });
  addEventListener('claude:export', e => e.detail.setRows('#products', P.map(p => ({Coffee: p.name, Origin: p.origin, Roast: p.roast, Notes: p.notes.join(', '), 'Price (12 oz)': money(p.price)}))));
  draw();
}

// ---------- Product page ----------
const pdEl = $('#pd');
if (pdEl) {
  let id = new URLSearchParams(location.search).get('id');
  if (!BY[id]) { try { id = sessionStorage.getItem('nb_view'); } catch {} }
  const p = BY[id] || P[0];
  document.title = `${p.name} · Northbound Coffee`;
  let size = '12oz', grind = 'Whole bean', qty = 1;
  $('#pPic').innerHTML = bag(p, 'pd');
  $('#pName').textContent = p.name;
  $('#pOrigin').textContent = `${p.origin} · ${p.roast[0].toUpperCase() + p.roast.slice(1)} roast`;
  $('#pDesc').textContent = p.desc;
  $('#pNotes').textContent = p.notes.join(' · ');
  $('#pProfile').innerHTML = [['Acidity', p.acid], ['Body', p.body], ['Sweetness', p.sweet]].map(([n, v]) => `<div class="r"><span>${n}</span><i><b style="width:${v * 20}%"></b></i></div>`).join('');
  $('#pFacts').innerHTML = [['Process', p.process], ['Altitude', p.alt], ['Roasted', 'Every Tuesday']].map(([k, v]) => `<div>${k}<b>${esc(v)}</b></div>`).join('');
  $('#sizes').innerHTML = SIZES.map(([k, l]) => `<button type="button" data-s="${k}" aria-pressed="${k === size}">${l} · ${money(unitPrice(p, k))}</button>`).join('');
  $('#grinds').innerHTML = GRINDS.map(g => `<button type="button" data-g="${g}" aria-pressed="${g === grind}">${g}</button>`).join('');
  const draw = () => { $('#pPrice').textContent = money(unitPrice(p, size) * qty); $('#q').textContent = qty; };
  $('#sizes').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; size = b.dataset.s; $('#sizes').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  $('#grinds').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; grind = b.dataset.g; $('#grinds').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $('#minus').addEventListener('click', () => { qty = Math.max(1, qty - 1); draw(); });
  $('#plus').addEventListener('click', () => { qty = Math.min(20, qty + 1); draw(); });
  $('#add').addEventListener('click', () => {
    addToCart(p.id, size, grind, qty);
    $('#added').textContent = `Added ${qty} × ${p.name} (${SIZES.find(s => s[0] === size)[1]}, ${grind.toLowerCase()}) to your cart.`;
  });
  $('#more').innerHTML = P.filter(x => x.id !== p.id && x.roast === p.roast).concat(P.filter(x => x.roast !== p.roast)).slice(0, 4)
    .map(x => `<a class="prod" href="product.html?id=${x.id}" data-id="${x.id}"><div class="pic">${bag(x, 'm' + x.id)}</div><h3>${esc(x.name)}</h3><div class="meta"><span>${esc(x.origin)}</span><span>${money(x.price)}</span></div></a>`).join('');
  $('#more').addEventListener('click', e => { const a = e.target.closest('[data-id]'); if (a) try { sessionStorage.setItem('nb_view', a.dataset.id); } catch {} });
  draw();
}

// ---------- Cart page ----------
const cartEl = $('#items');
if (cartEl) {
  const FREE = 40, SHIP = 6;
  function draw() {
    const sub = cart.reduce((s, i) => s + unitPrice(BY[i.id], i.size) * i.qty, 0);
    const ship = sub === 0 || sub >= FREE ? 0 : SHIP;
    cartEl.innerHTML = cart.length ? cart.map((i, n) => { const p = BY[i.id]; return `<div class="ci">
      <div class="pic">${bag(p, 'c' + n)}</div>
      <div><h3 style="margin:0">${esc(p.name)}</h3><div class="muted">${SIZES.find(s => s[0] === i.size)[1]} · ${esc(i.grind)}</div><button class="rm" type="button" data-rm="${n}">Remove</button></div>
      <div class="side"><b>${money(unitPrice(p, i.size) * i.qty)}</b><div class="qty"><button type="button" data-d="${n}" aria-label="One less">−</button><span>${i.qty}</span><button type="button" data-u="${n}" aria-label="One more">+</button></div></div>
    </div>`; }).join('')
      : '<div class="empty"><h3>Your cart is empty</h3><p class="muted" style="margin:0 auto 18px">Find a coffee you\'ll love.</p><a class="btn" href="index.html#shop">Shop coffee</a></div>';
    $('#sub').textContent = money(sub);
    $('#ship').textContent = ship ? money(ship) : sub ? 'Free' : '—';
    $('#grand').textContent = money(sub + ship);
    $('#shipNote').innerHTML = sub >= FREE ? 'You get free shipping.' : `Add ${money(FREE - sub)} more for free shipping.<i><b style="width:${Math.min(100, sub / FREE * 100)}%"></b></i>`;
    $('#checkout').hidden = !cart.length;
    saveCart();
    return sub + ship;
  }
  cartEl.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.rm) cart.splice(+t.dataset.rm, 1);
    else if (t.dataset.u) cart[+t.dataset.u].qty = Math.min(20, cart[+t.dataset.u].qty + 1);
    else if (t.dataset.d) { const i = +t.dataset.d; if (--cart[i].qty <= 0) cart.splice(i, 1); }
    draw();
  });
  $('#checkout').addEventListener('submit', e => {
    e.preventDefault();
    if (!e.target.checkValidity()) { $('#coErr').textContent = 'Please complete your contact and shipping details.'; e.target.reportValidity(); return; }
    $('#coErr').textContent = '';
    const total = draw();
    $('#okNum').textContent = 'NB-' + (10000 + Math.floor(Math.random() * 89999));
    $('#okText').textContent = `Thanks, ${$('#coFirst').value.trim()}! ${count()} ${count() === 1 ? 'bag' : 'bags'}, ${money(total)} total. We roast on Tuesday and ship to ${$('#coCity').value.trim()} the same day. A receipt goes to ${$('#coEmail').value.trim()}.`;
    cart = []; saveCart(); e.target.reset();
    $('#cartView').hidden = true; $('#done').hidden = false;
    scrollTo({top: 0});
  });
  draw();
}
}
