/* ══════════════════════════════════════════
   LUXE — One Product Store | app.js
══════════════════════════════════════════ */

AOS.init({ duration: 750, easing: 'ease-out-cubic', once: true, offset: 50 });

// ══════════════════════════════════════════
// ALGERIA — ALL 58 WILAYAS + MUNICIPALITIES
// ══════════════════════════════════════════
const ALGERIA = {
  "01 - Adrar": ["Adrar","Aoulef","Timimoun","Reggane","Bordj Badji Mokhtar","In Zghmir","Tsabit"],
  "02 - Chlef": ["Chlef","Ténès","Béni Haoua","Boukadir","Beni Rached","Taougrite","Oued Goussine"],
  "03 - Laghouat": ["Laghouat","Aflou","Ksar El Hirane","Hassi Delaa","Hassi R'Mel","Ain Madhi","Tadjmout"],
  "04 - Oum El Bouaghi": ["Oum El Bouaghi","Ain Beida","Ain M'lila","Sigus","Meskiana","Ain Fakroun","Souk Naamane"],
  "05 - Batna": ["Batna","Ain Touta","Barika","Merouana","Timgad","N'Gaous","Arris","Tazoult","Ras El Aioun"],
  "06 - Béjaïa": ["Béjaïa","Akbou","Kherrata","Sidi Aich","El Kseur","Amizour","Tazmalt","Aokas"],
  "07 - Biskra": ["Biskra","Tolga","Ouled Djellal","Sidi Okba","Zeribet El Oued","El Hadjeb","Ain Naga"],
  "08 - Béchar": ["Béchar","Abadla","Beni Ounif","Kenadsa","Lahmar","Igli","Taghit"],
  "09 - Blida": ["Blida","Boufarik","Bougara","Meftah","Larbaa","Chiffa","Bouinan","Beni Mered","Chrea"],
  "10 - Bouira": ["Bouira","Lakhdaria","Sour El Ghozlane","Ain Bessem","M'Chedallah","El Asnam","Haizer"],
  "11 - Tamanrasset": ["Tamanrasset","In Salah","In Guezzam","Abalessa","Tazrouk"],
  "12 - Tébessa": ["Tébessa","Bir El Ater","Cheria","El Aouinet","Negrine","Hammamet","Ouenza"],
  "13 - Tlemcen": ["Tlemcen","Maghnia","Ghazaouet","Nedroma","Remchi","Bab El Assa","Sebdou","Hennaya"],
  "14 - Tiaret": ["Tiaret","Ksar Chellala","Sougueur","Frenda","Mahdia","Ain Dheb","Mechraa Safa"],
  "15 - Tizi Ouzou": ["Tizi Ouzou","Azazga","Dellys","Larbaa Nath Irathen","Draa El Mizan","Boghni","Tigzirt","Ouadhias"],
  "16 - Alger": ["Alger Centre","Bab El Oued","Hussein Dey","El Harrach","Dar El Beïda","Birkhadem","Kouba","Draria","Cheraga","Bouzareah","Birtouta","Rouiba","Baraki","Ain Taya","Bordj El Kiffan","Reghaia"],
  "17 - Djelfa": ["Djelfa","Ain Oussera","Messaad","Had-Sahary","Birine","Hassi Bahbah","El Idrissia"],
  "18 - Jijel": ["Jijel","El Milia","Taher","Ziama Mansouriah","Settara","Sidi Maarouf","El Aouana"],
  "19 - Sétif": ["Sétif","El Eulma","Ain El Kebira","Ain Arnat","Ain Oulmene","Bougaa","Salah Bey","Draa Kebila"],
  "20 - Saïda": ["Saïda","Ain El Hadjar","Youb","Sidi Ahmed","El Hassasna","Rebahia"],
  "21 - Skikda": ["Skikda","Azzaba","Collo","El Harrouch","Ain Charchar","Ben Azzouz","Tamalous"],
  "22 - Sidi Bel Abbès": ["Sidi Bel Abbès","Telagh","Mostefa Ben Brahim","Tessala","Hassi Zahana","Sfisef","Ain Thrid"],
  "23 - Annaba": ["Annaba","El Bouni","El Hadjar","Ain Berda","Berrahal","Seraidi","Chetaibi"],
  "24 - Guelma": ["Guelma","Bouchegouf","Héliopolis","Oued Zenati","Hammam Debagh","Ain Ben Beida"],
  "25 - Constantine": ["Constantine","Ain Smara","El Khroub","Hamma Bouziane","Didouche Mourad","Ibn Ziad","Zighoud Youcef"],
  "26 - Médéa": ["Médéa","Berrouaghia","Ksar El Boukhari","Beni Slimane","Tablat","Ain Boucif","Ouled Antar"],
  "27 - Mostaganem": ["Mostaganem","Ain Tedeles","Ain Nouissy","Mesra","Stidia","Bouguirat","Sirat"],
  "28 - M'Sila": ["M'Sila","Bou Saada","Sidi Aissa","Magra","Ain El Melh","Hammam Dalaa","Khoubana"],
  "29 - Mascara": ["Mascara","Sig","Bouhanifia","Oued El Abtal","Ain Fekan","Ghriss","Tizi"],
  "30 - Ouargla": ["Ouargla","Hassi Messaoud","Touggourt","Ngoussa","El Borma","Rouissat","Ain Beida"],
  "31 - Oran": ["Oran","Es Senia","Bir El Djir","Ain El Turck","Arzew","Bethioua","Mers El Kebir","El Kerma"],
  "32 - El Bayadh": ["El Bayadh","Rogassa","Brezina","Boualem","El Abiodh Sidi Cheikh","Stitten"],
  "33 - Illizi": ["Illizi","Djanet","In Amenas","Bordj El Haouès"],
  "34 - Bordj Bou Arreridj": ["Bordj Bou Arreridj","Ras El Oued","Mansourah","El Anseur","Medjana","Djaafra"],
  "35 - Boumerdès": ["Boumerdès","Khemis El Khechna","Zemmouri","Boudouaou","Thenia","Isser","Corso"],
  "36 - El Tarf": ["El Tarf","El Kala","Ben Mehidi","Bougous","Dréan","Besbes","Chihani"],
  "37 - Tindouf": ["Tindouf","Oum El Assel"],
  "38 - Tissemsilt": ["Tissemsilt","Theniet El Had","Bordj Emir Abdelkader","Lardjem","Boucaid"],
  "39 - El Oued": ["El Oued","Guemar","Robbah","Reguiba","Magrane","Hamraia","Douar El Ma"],
  "40 - Khenchela": ["Khenchela","Ain Touila","Kais","Chechar","El Oueldja","Babar","Khirane"],
  "41 - Souk Ahras": ["Souk Ahras","Sedrata","Taoura","Ain Zana","M'daourouche","Oued Keberit"],
  "42 - Tipaza": ["Tipaza","Kolea","Bou Ismail","Cherchell","Hadjout","Ain Tagourait","Fouka"],
  "43 - Mila": ["Mila","Chelghoum El Aid","Ferdjioua","Ain Mlila","Sidi Khelifa","Telerghma"],
  "44 - Ain Defla": ["Ain Defla","Miliana","Khemis Miliana","El Attaf","El Abadia","Bordj Emir Khaled"],
  "45 - Naâma": ["Naâma","Mecheria","Ain Sefra","Sfissifa","Tiout","Assela","Kasdir"],
  "46 - Ain Temouchent": ["Ain Temouchent","Hammam Bou Hadjar","El Amria","Beni Saf","El Malah","Oulhaca El Gheraba"],
  "47 - Ghardaïa": ["Ghardaïa","Berriane","Guerrara","Metlili","El Guerara","Zelfana","Daya Ben Dahoua"],
  "48 - Relizane": ["Relizane","Ain Tarek","Djidiouia","Oued Rhiou","Mendes","Mazouna","Yellel"],
  "49 - Timimoun": ["Timimoun","Aougrout","Ouled Said","Charouine","Tinerkouk"],
  "50 - Bordj Badji Mokhtar": ["Bordj Badji Mokhtar","Timiaouine"],
  "51 - Ouled Djellal": ["Ouled Djellal","Sidi Khaled","Ras El Miad","El Hadjira"],
  "52 - Béni Abbès": ["Béni Abbès","Igli","Kerzaz","Ksabi","Timoudi"],
  "53 - In Salah": ["In Salah","Foggaret Ezzoua","In Ghar"],
  "54 - In Guezzam": ["In Guezzam","Tin Zaouatine"],
  "55 - Touggourt": ["Touggourt","Temacine","Nezla","Megarine","Benaceur"],
  "56 - Djanet": ["Djanet","Bordj El Haouès"],
  "57 - El M'Ghair": ["El M'Ghair","Djamaa","Sidi Khaled","Still"],
  "58 - El Meniaa": ["El Meniaa","Hassi Gara","Berriane"]
};

// ══════════════════════════════════════════
// PAGE CONTENT (Policies)
// ══════════════════════════════════════════
const PAGE_CONTENT = {
  about: `
    <h2>About Us</h2>
    <p>Welcome to <strong>LUXE Brand</strong> — Algeria's premier destination for premium smartwatches and lifestyle accessories.</p>
    <h3>Our Story</h3>
    <p>Founded in 2020, LUXE Brand was built on a simple belief: every Algerian deserves access to world-class products at fair prices. We source directly from top manufacturers to eliminate middlemen and pass the savings to you.</p>
    <h3>Our Mission</h3>
    <p>To deliver premium, reliable products to every wilaya in Algeria — with full transparency, cash on delivery, and exceptional customer service.</p>
    <h3>Why Choose Us?</h3>
    <ul>
      <li>Delivered to all 58 wilayas across Algeria</li>
      <li>Cash on Delivery — pay only when you receive your order</li>
      <li>7-day return policy for full peace of mind</li>
      <li>1-year manufacturer warranty on all products</li>
      <li>Dedicated customer support via Instagram, Facebook, and email</li>
    </ul>
    <h3>Contact</h3>
    <p>Email: <a href="mailto:support@luxebrand.dz">support@luxebrand.dz</a><br/>Instagram: @luxebrand.dz</p>`,

  shipping: `
    <h2>Shipping Policy</h2>
    <p>Last updated: January 2025</p>
    <h3>Delivery Coverage</h3>
    <p>We deliver to <strong>all 58 wilayas</strong> across Algeria. Both home delivery and pickup-point options are available for every wilaya.</p>
    <h3>Delivery Timeframes</h3>
    <ul>
      <li><strong>Alger, Oran, Constantine, Annaba:</strong> 1–2 business days</li>
      <li><strong>Major northern cities:</strong> 2–3 business days</li>
      <li><strong>Southern and remote wilayas:</strong> 3–5 business days</li>
    </ul>
    <h3>Delivery Options</h3>
    <p><strong>Home Delivery:</strong> Your order is delivered directly to your home address. Requires someone to be present to receive and pay.</p>
    <p><strong>Pickup Point:</strong> Your order is delivered to the nearest delivery office/station in your municipality. You pick it up at your convenience.</p>
    <h3>Delivery Fees</h3>
    <p>Delivery fees are calculated based on your wilaya and delivery method. Fees will be confirmed by our team when they call to confirm your order.</p>
    <h3>Order Confirmation</h3>
    <p>After placing your order, our team will call you within 24 hours to confirm the order details and estimated delivery date.</p>
    <h3>Payment</h3>
    <p>We only accept <strong>Cash on Delivery (COD)</strong>. You pay the exact amount to the delivery agent upon receiving your order.</p>`,

  refund: `
    <h2>Refund & Return Policy</h2>
    <p>Last updated: January 2025</p>
    <h3>Return Window</h3>
    <p>You may return your product within <strong>7 days</strong> of delivery if it is defective, damaged, or not as described.</p>
    <h3>Eligible Returns</h3>
    <ul>
      <li>Product received in damaged or defective condition</li>
      <li>Product significantly different from the description</li>
      <li>Wrong product delivered</li>
    </ul>
    <h3>Non-Eligible Returns</h3>
    <ul>
      <li>Change of mind after delivery</li>
      <li>Products with physical damage caused by the customer</li>
      <li>Products without original packaging</li>
    </ul>
    <h3>How to Return</h3>
    <p>Contact us via Instagram (@luxebrand.dz) or email (support@luxebrand.dz) within 7 days of delivery. Provide your order details and photos of the issue. Our team will arrange a pickup or direct you to the nearest return point.</p>
    <h3>Refund Process</h3>
    <p>Once your return is received and inspected, refunds are processed within 3–5 business days. Since we use Cash on Delivery, refunds are issued via bank transfer or mobile payment.</p>`,

  privacy: `
    <h2>Privacy Policy</h2>
    <p>Last updated: January 2025</p>
    <h3>Information We Collect</h3>
    <p>When you place an order, we collect: your name, phone number, wilaya, municipality, and delivery address. This information is used solely to process and deliver your order.</p>
    <h3>How We Use Your Information</h3>
    <ul>
      <li>To process and fulfill your order</li>
      <li>To contact you for order confirmation and delivery updates</li>
      <li>To provide customer support</li>
    </ul>
    <h3>Data Sharing</h3>
    <p>We share your delivery information only with our trusted delivery partners (Yalidine, Zr Express, or similar services) solely for the purpose of completing your delivery. We never sell your data to third parties.</p>
    <h3>Data Security</h3>
    <p>Your information is stored securely and only accessible by authorized LUXE Brand staff. We do not store payment information as all transactions are cash-based.</p>
    <h3>Contact</h3>
    <p>For any privacy concerns, contact us at <a href="mailto:support@luxebrand.dz">support@luxebrand.dz</a>.</p>`,

  terms: `
    <h2>Terms & Conditions</h2>
    <p>Last updated: January 2025</p>
    <h3>Acceptance of Terms</h3>
    <p>By placing an order on this website, you agree to these Terms & Conditions.</p>
    <h3>Orders</h3>
    <p>All orders are subject to availability and confirmation. We reserve the right to cancel any order that cannot be fulfilled. Our team will contact you via phone to confirm every order within 24 hours.</p>
    <h3>Pricing</h3>
    <p>All prices are listed in Algerian Dinars (DZD) and are inclusive of all applicable taxes. Delivery fees may be added at checkout based on your location.</p>
    <h3>Cash on Delivery</h3>
    <p>Payment is only accepted upon delivery. Refusing to pay upon delivery of a confirmed order may result in your account being flagged for future orders.</p>
    <h3>Product Availability</h3>
    <p>We strive to maintain accurate stock levels. In the rare event that an ordered product is out of stock, we will notify you immediately and offer a full cancellation with no charges.</p>
    <h3>Limitation of Liability</h3>
    <p>LUXE Brand is not liable for delays caused by unforeseen circumstances, natural disasters, or delivery partner disruptions.</p>
    <h3>Governing Law</h3>
    <p>These terms are governed by the laws of the People's Democratic Republic of Algeria.</p>
    <h3>Contact</h3>
    <p>Questions? Email us at <a href="mailto:support@luxebrand.dz">support@luxebrand.dz</a></p>`
};

// ══════════════════════════════════════════
// LOADER
// ══════════════════════════════════════════
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('fade-out');
    setTimeout(() => {
      loader.style.display = 'none';
      initHeroAnimations();
    }, 700);
  }, 2300);
});

// ══════════════════════════════════════════
// CANVAS PARTICLES
// ══════════════════════════════════════════
function initCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  window.addEventListener('resize', resize); resize();
  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W; this.y = init ? Math.random() * H : H + 10;
      this.size = Math.random() * 1.4 + 0.3; this.speedY = -(Math.random() * 0.35 + 0.08);
      this.speedX = (Math.random() - 0.5) * 0.12; this.pulse = Math.random() * Math.PI * 2;
    }
    update() { this.y += this.speedY; this.x += this.speedX; this.pulse += 0.018; if (this.y < -10) this.reset(false); }
    draw() {
      const op = Math.sin(this.pulse) * 0.22 + 0.3;
      ctx.save(); ctx.globalAlpha = op;
      const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
      g.addColorStop(0, '#6366f1'); g.addColorStop(1, 'transparent');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
  }
  for (let i = 0; i < 100; i++) particles.push(new Particle());
  function drawLines() {
    for (let i = 0; i < particles.length; i++)
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx*dx+dy*dy);
        if (d < 90) { ctx.save(); ctx.globalAlpha = (1-d/90)*0.07; ctx.strokeStyle='#6366f1'; ctx.lineWidth=.5; ctx.beginPath(); ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y); ctx.stroke(); ctx.restore(); }
      }
  }
  (function animate() { ctx.clearRect(0,0,W,H); drawLines(); particles.forEach(p=>{p.update();p.draw();}); requestAnimationFrame(animate); })();
}

// ══════════════════════════════════════════
// GSAP HERO ANIMATIONS
// ══════════════════════════════════════════
function initHeroAnimations() {
  initCanvas();
  gsap.registerPlugin(ScrollTrigger);
  const tl = gsap.timeline({ delay: 0.2 });
  tl.to('.hero-badge',     { opacity:1, y:0, duration:.7, ease:'power3.out' })
    .to('.hero-title .line', { opacity:1, y:0, duration:.8, stagger:.14, ease:'power3.out' }, '-=0.3')
    .to('.hero-sub',        { opacity:1, duration:.7, ease:'power2.out' }, '-=0.3')
    .to('.hero-price-row',  { opacity:1, y:0, duration:.6, ease:'power2.out' }, '-=0.25')
    .to('.hero-actions',    { opacity:1, y:0, duration:.6, ease:'power2.out' }, '-=0.2')
    .to('.trust-row',       { opacity:1, duration:.6, ease:'power2.out' }, '-=0.2');
  gsap.to('.hero-content', { y:-60, opacity:.4, scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:1 } });
}

// ══════════════════════════════════════════
// NAVBAR SCROLL
// ══════════════════════════════════════════
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// ══════════════════════════════════════════
// HAMBURGER
// ══════════════════════════════════════════
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => { hamburger.classList.toggle('active'); navLinks.classList.toggle('open'); });
document.addEventListener('click', e => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) { navLinks.classList.remove('open'); hamburger.classList.remove('active'); }
});

// ══════════════════════════════════════════
// SMOOTH SCROLL NAV
// ══════════════════════════════════════════
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior:'smooth' }); navLinks.classList.remove('open'); hamburger.classList.remove('active'); }
  });
});

// ══════════════════════════════════════════
// PRODUCT GALLERY THUMBNAILS
// ══════════════════════════════════════════
document.querySelectorAll('.thumb').forEach(thumb => {
  thumb.addEventListener('click', () => {
    document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
    const mainImg = document.getElementById('main-product-img');
    mainImg.style.opacity = '0'; mainImg.style.transform = 'scale(.97)';
    setTimeout(() => { mainImg.src = thumb.dataset.img; mainImg.style.opacity='1'; mainImg.style.transform='scale(1)'; }, 200);
    mainImg.style.transition = 'opacity .2s, transform .2s';
  });
});

// ══════════════════════════════════════════
// VARIANT SELECTION
// ══════════════════════════════════════════
let selectedVariant = 'Midnight Black';
document.querySelectorAll('.variant-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedVariant = btn.dataset.color;
    const pv = document.getElementById('ppr-variant');
    if (pv) pv.textContent = 'Color: ' + selectedVariant;
  });
});

// ══════════════════════════════════════════
// FAQ ACCORDION
// ══════════════════════════════════════════
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ══════════════════════════════════════════
// POLICY PAGE MODAL
// ══════════════════════════════════════════
document.querySelectorAll('[data-page]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const page = link.dataset.page;
    if (!PAGE_CONTENT[page]) return;
    document.getElementById('page-content').innerHTML = PAGE_CONTENT[page];
    openModal('page-overlay');
  });
});
document.getElementById('page-close').addEventListener('click', () => closeModal('page-overlay'));
document.getElementById('page-overlay').addEventListener('click', e => {
  if (e.target === document.getElementById('page-overlay')) closeModal('page-overlay');
});
function openModal(id) { const el = document.getElementById(id); el.classList.remove('hidden'); requestAnimationFrame(() => el.classList.add('visible')); document.body.style.overflow='hidden'; }
function closeModal(id) { const el = document.getElementById(id); el.classList.remove('visible'); setTimeout(() => { el.classList.add('hidden'); document.body.style.overflow=''; }, 350); }

// ══════════════════════════════════════════
// WILAYA / BALADIA SELECTORS
// ══════════════════════════════════════════
function populateWilayas() {
  const sel = document.getElementById('f-wilaya');
  Object.keys(ALGERIA).forEach(w => {
    const opt = document.createElement('option'); opt.value = w; opt.textContent = w; sel.appendChild(opt);
  });
}
populateWilayas();

document.getElementById('f-wilaya').addEventListener('change', function() {
  const bSel = document.getElementById('f-baladia');
  bSel.innerHTML = '<option value="">— Select Municipality —</option>';
  if (!this.value) { bSel.disabled = true; return; }
  const municipalities = ALGERIA[this.value] || [];
  municipalities.forEach(m => { const o = document.createElement('option'); o.value = m; o.textContent = m; bSel.appendChild(o); });
  bSel.disabled = false;
  document.getElementById('err-wilaya').textContent = '';
});

// ══════════════════════════════════════════
// DELIVERY METHOD TOGGLE
// ══════════════════════════════════════════
document.querySelectorAll('input[name="delivery"]').forEach(radio => {
  radio.addEventListener('change', function() {
    const addrGroup = document.getElementById('address-group');
    if (this.value === 'home') {
      addrGroup.style.display = ''; addrGroup.style.animation = 'fadeIn .3s ease';
    } else {
      addrGroup.style.display = 'none';
      document.getElementById('f-address').value = '';
      document.getElementById('err-address').textContent = '';
      document.getElementById('f-address').classList.remove('invalid');
    }
  });
});

// ══════════════════════════════════════════
// ORDER POPUP
// ══════════════════════════════════════════
function openOrderPopup() {
  document.getElementById('ppr-variant').textContent = 'Color: ' + selectedVariant;
  updateTotal();
  openModal('order-overlay');
}
function closeOrderPopup() { closeModal('order-overlay'); }

['hero-buy-btn','nav-buy-btn','product-buy-btn'].forEach(id => {
  const btn = document.getElementById(id);
  if (btn) btn.addEventListener('click', openOrderPopup);
});
document.getElementById('popup-close').addEventListener('click', closeOrderPopup);
document.getElementById('order-overlay').addEventListener('click', e => {
  if (e.target === document.getElementById('order-overlay')) closeOrderPopup();
});

// ── Quantity ──
const UNIT_PRICE = 8990;
const qtyInput = document.getElementById('f-qty');
document.getElementById('qty-minus').addEventListener('click', () => { const v = parseInt(qtyInput.value); if(v>1){qtyInput.value=v-1;updateTotal();} });
document.getElementById('qty-plus').addEventListener('click', () => { const v = parseInt(qtyInput.value); if(v<99){qtyInput.value=v+1;updateTotal();} });
function updateTotal() {
  const qty = Math.max(1, parseInt(qtyInput.value)||1);
  const total = (UNIT_PRICE * qty).toLocaleString('fr-DZ') + ' DZD';
  document.getElementById('ot-value').textContent = total;
}

// ══════════════════════════════════════════
// FORM VALIDATION
// ══════════════════════════════════════════
function validateField(inputId, errorId, validator, msg) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  const val = (input.tagName === 'SELECT') ? input.value : input.value.trim();
  if (!validator(val)) {
    input.classList.add('invalid');
    error.textContent = msg;
    gsap.fromTo(input, {x:-5}, {x:0, duration:.4, ease:'elastic.out(1,.3)', clearProps:'x'});
    return false;
  }
  input.classList.remove('invalid'); error.textContent = ''; return true;
}

// Live validation
document.getElementById('f-fname').addEventListener('blur', () => validateField('f-fname','err-fname', v=>v.length>=2, 'Enter your first name'));
document.getElementById('f-lname').addEventListener('blur', () => validateField('f-lname','err-lname', v=>v.length>=2, 'Enter your last name'));
document.getElementById('f-phone').addEventListener('blur', () => validateField('f-phone','err-phone', v=>/^(05|06|07)\d{8}$/.test(v.replace(/\s/g,'')), 'Enter a valid Algerian phone number (05x/06x/07x)'));
document.getElementById('f-baladia').addEventListener('change', () => validateField('f-baladia','err-baladia', v=>v!=='', 'Select your municipality'));

// ── SUBMIT ──
document.getElementById('submit-order').addEventListener('click', () => {
  const deliveryMethod = document.querySelector('input[name="delivery"]:checked').value;
  const isHome = deliveryMethod === 'home';

  const v1 = validateField('f-fname','err-fname', v=>v.length>=2, 'Enter your first name');
  const v2 = validateField('f-lname','err-lname', v=>v.length>=2, 'Enter your last name');
  const v3 = validateField('f-phone','err-phone', v=>/^(05|06|07)\d{8}$/.test(v.replace(/\s/g,'')), 'Valid Algerian number (05x/06x/07x)');
  const v4 = validateField('f-wilaya','err-wilaya', v=>v!=='', 'Select your wilaya');
  const v5 = validateField('f-baladia','err-baladia', v=>v!=='', 'Select your municipality');
  const v6 = !isHome || validateField('f-address','err-address', v=>v.length>=10, 'Enter your full home address');

  if (!v1||!v2||!v3||!v4||!v5||!v6) {
    // Scroll to first error
    const firstErr = document.querySelector('.invalid');
    if (firstErr) firstErr.scrollIntoView({ behavior:'smooth', block:'center' });
    return;
  }

  // Submit
  const btn = document.getElementById('submit-order');
  btn.innerHTML = '<span>⏳ Processing...</span>';
  btn.disabled = true;
  gsap.to(btn, {scale:.97, duration:.1, yoyo:true, repeat:1});

 fetch('https://formspree.io/f/xwvzjeoq', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: document.getElementById('f-fname').value + ' ' + document.getElementById('f-lname').value,
      phone: document.getElementById('f-phone').value,
      wilaya: document.getElementById('f-wilaya').value,
      municipality: document.getElementById('f-baladia').value,
      delivery: document.querySelector('input[name="delivery"]:checked').value,
      address: document.getElementById('f-address').value || 'Pickup Point',
      quantity: document.getElementById('f-qty').value,
      total: document.getElementById('ot-value').textContent,
      color: selectedVariant
    })
  }).then(() => {
    btn.innerHTML = '<span>✅ Confirm Order</span>';
    btn.disabled = false;
    closeOrderPopup();
    resetForm();
    showToast();
  });
});

function resetForm() {
  ['f-fname','f-lname','f-phone','f-address'].forEach(id => { const el=document.getElementById(id); if(el){el.value='';el.classList.remove('invalid');} });
  ['f-wilaya','f-baladia'].forEach(id => { const el=document.getElementById(id); if(el){el.value='';el.classList.remove('invalid');} });
  document.getElementById('f-baladia').disabled = true;
  document.getElementById('f-baladia').innerHTML = '<option value="">— Select Wilaya first —</option>';
  document.querySelectorAll('.field-error').forEach(e => e.textContent='');
  qtyInput.value = 1; updateTotal();
  document.querySelector('input[name="delivery"][value="home"]').checked = true;
  document.getElementById('address-group').style.display = '';
}

// ══════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════
function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.remove('hidden'); requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => { toast.classList.remove('show'); setTimeout(()=>toast.classList.add('hidden'),500); }, 5000);
}

// ══════════════════════════════════════════
// CURSOR GLOW (desktop)
// ══════════════════════════════════════════
if (window.matchMedia('(pointer:fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText='position:fixed;width:280px;height:280px;border-radius:50%;pointer-events:none;z-index:0;background:radial-gradient(circle,rgba(99,102,241,.05) 0%,transparent 70%);transform:translate(-50%,-50%);transition:left .08s,top .08s;mix-blend-mode:screen';
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => { glow.style.left=e.clientX+'px'; glow.style.top=e.clientY+'px'; });
}

// ══════════════════════════════════════════
// MAGNETIC BUTTONS
// ══════════════════════════════════════════
document.querySelectorAll('.btn-primary,.btn-ghost').forEach(btn => {
  btn.addEventListener('mousemove', e => { const r=btn.getBoundingClientRect(); gsap.to(btn,{x:(e.clientX-r.left-r.width/2)*.18,y:(e.clientY-r.top-r.height/2)*.18,duration:.3,ease:'power2.out'}); });
  btn.addEventListener('mouseleave', ()=>gsap.to(btn,{x:0,y:0,duration:.5,ease:'elastic.out(1,.4)'}));
});

console.log('%c LUXE STORE ','background:#6366f1;color:#fff;font-size:1.1rem;padding:.3rem .8rem;border-radius:4px;font-weight:bold;','\n✦ One Product Store — Algeria 🇩🇿');
