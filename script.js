/* =====================================================
   Auto Prestige — script.js
   FR/AR + RTL, panier local, filtres, galerie lightbox,
   WhatsApp CTA, badge horaires, animations reveal.
   ===================================================== */

// ---------- CONFIG (à personnaliser) ----------
const WHATSAPP_NUMBER = '213555123456'; // format international sans '+'

// ---------- TRADUCTIONS ----------
const I18N = {
  fr: {
    site_title: 'Auto Prestige — Showroom Automobile',
    brand: 'Auto Prestige',
    nav_home: 'Accueil', nav_shop: 'Boutique', nav_services: 'Services',
    nav_gallery: 'Galerie', nav_reviews: 'Avis', nav_contact: 'Contact',
    hero_badge: 'Showroom N°1 en Algérie',
    hero_title: 'Trouvez la voiture de vos rêves',
    hero_sub: "Véhicules neufs & occasions premium, financement flexible, garantie et service après-vente de confiance.",
    hero_cta1: 'Voir les véhicules', hero_cta2: 'WhatsApp direct',
    stat1: 'Véhicules vendus', stat2: "Ans d'expérience", stat3: '% Clients satisfaits',
    shop_title: 'Notre Boutique', shop_sub: 'Sélection de véhicules disponibles au showroom',
    f_all: 'Tous', f_suv: 'SUV', f_berline: 'Berline', f_city: 'Citadine', f_util: 'Utilitaire',
    add_cart: 'Ajouter', details: 'Détails',
    pb_title: 'Reprise de votre ancien véhicule',
    pb_sub: "Estimation gratuite en 24h et financement jusqu'à 60 mois.",
    pb_cta: 'Demander une estimation',
    srv_title: 'Nos Services', srv_sub: "Un accompagnement complet avant, pendant et après l'achat",
    srv1_t: 'Vente neuf & occasion', srv1_d: 'Large choix de véhicules contrôlés et garantis, toutes marques.',
    srv2_t: 'Financement & crédit', srv2_d: 'Solutions de paiement flexibles et dossiers de crédit accompagnés.',
    srv3_t: 'Entretien & SAV', srv3_d: "Atelier agréé, pièces d'origine et garantie constructeur.",
    srv4_t: 'Reprise véhicule', srv4_d: 'Estimation gratuite et reprise de votre ancienne voiture.',
    srv5_t: 'Carte grise & assurance', srv5_d: 'Gestion complète des démarches administratives.',
    srv6_t: 'Livraison à domicile', srv6_d: 'Livraison de votre véhicule partout en Algérie.',
    gal_title: 'Galerie Photos', gal_sub: 'Découvrez notre showroom en images',
    tst_title: 'Avis de nos clients', tst_sub: 'Ils nous font confiance',
    tst1_p: '"Service impeccable, j\'ai acheté mon SUV en 48h avec un financement rapide. Je recommande vivement."',
    tst1_l: 'Alger',
    tst2_p: '"Équipe professionnelle et honnête. La reprise de mon ancienne voiture s\'est faite au meilleur prix."',
    tst2_l: 'Oran',
    tst3_p: '"Très bon accueil, véhicule conforme à la description et livré à domicile. Merci !"',
    tst3_l: 'Constantine',
    ct_title: 'Nous trouver', ct_sub: 'Visitez notre showroom ou contactez-nous directement',
    ct_addr: 'Rue des Frères Bouadou, Bir Mourad Raïs, Alger, Algérie',
    ct_whats: 'Discuter sur WhatsApp',
    hours_title: "Horaires d'ouverture",
    open_now: 'Ouvert maintenant', closed_now: 'Fermé actuellement',
    closed_day: 'Fermé',
    days: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
    cart_title: 'Votre panier', cart_total: 'Total', cart_order: 'Commander via WhatsApp',
    cart_clear: 'Vider le panier', cart_empty: 'Votre panier est vide.',
    ft_about: 'Votre partenaire automobile de confiance en Algérie depuis 2013.',
    ft_links: 'Liens rapides', ft_legal: 'Mentions légales', ft_rights: 'Tous droits réservés.',
    wa_hello: 'Bonjour Auto Prestige !',
    wa_interest: 'Je suis intéressé(e) par ce véhicule :',
    wa_order_intro: 'Je souhaite passer une commande :',
    wa_estimate: 'Bonjour, je souhaite une estimation de reprise de mon véhicule.',
    currency: 'DA'
  },
  ar: {
    site_title: 'أوتو بريستيج — معرض السيارات',
    brand: 'أوتو بريستيج',
    nav_home: 'الرئيسية', nav_shop: 'المتجر', nav_services: 'خدماتنا',
    nav_gallery: 'المعرض', nav_reviews: 'الآراء', nav_contact: 'اتصل بنا',
    hero_badge: 'المعرض رقم 1 في الجزائر',
    hero_title: 'اعثر على سيارة أحلامك',
    hero_sub: 'سيارات جديدة ومستعملة ممتازة، تمويل مرن، ضمان وخدمة ما بعد البيع موثوقة.',
    hero_cta1: 'شاهد السيارات', hero_cta2: 'واتساب مباشر',
    stat1: 'سيارة مباعة', stat2: 'سنة من الخبرة', stat3: '٪ عملاء راضون',
    shop_title: 'متجرنا', shop_sub: 'تشكيلة السيارات المتوفرة في المعرض',
    f_all: 'الكل', f_suv: 'دفع رباعي', f_berline: 'سيدان', f_city: 'سيارة مدينة', f_util: 'نفعية',
    add_cart: 'أضف', details: 'التفاصيل',
    pb_title: 'استبدال سيارتك القديمة',
    pb_sub: 'تقييم مجاني خلال 24 ساعة وتمويل حتى 60 شهراً.',
    pb_cta: 'اطلب تقييماً',
    srv_title: 'خدماتنا', srv_sub: 'مرافقة كاملة قبل وأثناء وبعد الشراء',
    srv1_t: 'بيع جديد ومستعمل', srv1_d: 'تشكيلة واسعة من السيارات المفحوصة والمضمونة، جميع الماركات.',
    srv2_t: 'التمويل والقرض', srv2_d: 'حلول دفع مرنة ومرافقة في ملفات القروض.',
    srv3_t: 'الصيانة وما بعد البيع', srv3_d: 'ورشة معتمدة، قطع أصلية وضمان المصنّع.',
    srv4_t: 'استبدال السيارة', srv4_d: 'تقييم مجاني واستبدال سيارتك القديمة.',
    srv5_t: 'البطاقة الرمادية والتأمين', srv5_d: 'إدارة كاملة للإجراءات الإدارية.',
    srv6_t: 'التوصيل للمنزل', srv6_d: 'توصيل سيارتك إلى جميع ولايات الجزائر.',
    gal_title: 'معرض الصور', gal_sub: 'اكتشف معرضنا بالصور',
    tst_title: 'آراء عملائنا', tst_sub: 'يثقون بنا',
    tst1_p: '"خدمة ممتازة، اشتريت سيارتي في 48 ساعة مع تمويل سريع. أنصح به بشدة."',
    tst1_l: 'الجزائر العاصمة',
    tst2_p: '"فريق محترف وصادق. تم استبدال سيارتي القديمة بأفضل سعر."',
    tst2_l: 'وهران',
    tst3_p: '"استقبال رائع، السيارة مطابقة للوصف وتم توصيلها للمنزل. شكراً!"',
    tst3_l: 'قسنطينة',
    ct_title: 'موقعنا', ct_sub: 'زر معرضنا أو اتصل بنا مباشرة',
    ct_addr: 'شارع الإخوة بوعدو، بير مراد رايس، الجزائر العاصمة',
    ct_whats: 'تحدث عبر واتساب',
    hours_title: 'أوقات العمل',
    open_now: 'مفتوح الآن', closed_now: 'مغلق حالياً',
    closed_day: 'مغلق',
    days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    cart_title: 'سلة المشتريات', cart_total: 'المجموع', cart_order: 'اطلب عبر واتساب',
    cart_clear: 'إفراغ السلة', cart_empty: 'سلتك فارغة.',
    ft_about: 'شريكك الموثوق للسيارات في الجزائر منذ 2013.',
    ft_links: 'روابط سريعة', ft_legal: 'البيانات القانونية', ft_rights: 'جميع الحقوق محفوظة.',
    wa_hello: 'مرحباً أوتو بريستيج!',
    wa_interest: 'أنا مهتم بهذه السيارة:',
    wa_order_intro: 'أريد تقديم طلب:',
    wa_estimate: 'مرحباً، أريد تقييماً لاستبدال سيارتي.',
    currency: 'دج'
  }
};

// ---------- PRODUITS ----------
const PRODUCTS = [
  { id: 1, cat: 'suv',      price: 6850000, img: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?auto=format&fit=crop&w=800&q=70', fr: { name: 'Hyundai Tucson 2024', cat: 'SUV' },        ar: { name: 'هيونداي توسان 2024', cat: 'دفع رباعي' } },
  { id: 2, cat: 'berline',  price: 4250000, img: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=800&q=70', fr: { name: 'Toyota Corolla 2023', cat: 'Berline' },     ar: { name: 'تويوتا كورولا 2023', cat: 'سيدان' } },
  { id: 3, cat: 'citadine', price: 2450000, img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=70', fr: { name: 'Renault Clio 5', cat: 'Citadine' },          ar: { name: 'رينو كليو 5', cat: 'سيارة مدينة' } },
  { id: 4, cat: 'suv',      price: 9200000, img: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=70', fr: { name: 'Kia Sportage GT-Line', cat: 'SUV' },      ar: { name: 'كيا سبورتاج GT', cat: 'دفع رباعي' } },
  { id: 5, cat: 'berline',  price: 5600000, img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=70', fr: { name: 'Peugeot 508', cat: 'Berline' },           ar: { name: 'بيجو 508', cat: 'سيدان' } },
  { id: 6, cat: 'utilitaire', price: 3100000, img: 'https://images.unsplash.com/photo-1600661653561-629509216228?auto=format&fit=crop&w=800&q=70', fr: { name: 'Fiat Doblo Cargo', cat: 'Utilitaire' }, ar: { name: 'فيات دوبلو كارغو', cat: 'نفعية' } },
  { id: 7, cat: 'citadine', price: 2780000, img: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=70', fr: { name: 'Volkswagen Polo', cat: 'Citadine' },      ar: { name: 'فولكسواغن بولو', cat: 'سيارة مدينة' } },
  { id: 8, cat: 'suv',      price: 12500000, img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=70', fr: { name: 'Range Rover Evoque', cat: 'SUV' },       ar: { name: 'رينج روفر إيفوك', cat: 'دفع رباعي' } }
];

// ---------- GALERIE ----------
const GALLERY = [
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=70',
  'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=800&q=70'
];

// ---------- HORAIRES (0 = dimanche) ----------
const HOURS = [
  { open: '09:00', close: '18:00' }, // Dim
  { open: '09:00', close: '18:00' }, // Lun
  { open: '09:00', close: '18:00' }, // Mar
  { open: '09:00', close: '18:00' }, // Mer
  { open: '09:00', close: '18:00' }, // Jeu
  null,                              // Ven (fermé)
  { open: '09:00', close: '17:00' }  // Sam
];

// ---------- ÉTAT ----------
let lang = localStorage.getItem('ap_lang') || 'fr';
let cart = JSON.parse(localStorage.getItem('ap_cart') || '[]');
let currentFilter = 'all';
const t = k => I18N[lang][k] || k;
const fmt = n => n.toLocaleString(lang === 'ar' ? 'ar-DZ' : 'fr-DZ') + ' ' + t('currency');
const waLink = msg => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

// ---------- LANGUE ----------
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('site_title');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.getElementById('langToggle').textContent = lang === 'fr' ? 'عربي' : 'FR';
  renderProducts(); renderHours(); renderCart(); updateWhatsLinks();
}
document.getElementById('langToggle').addEventListener('click', () => {
  lang = lang === 'fr' ? 'ar' : 'fr';
  localStorage.setItem('ap_lang', lang);
  applyLang();
});

// ---------- PRODUITS ----------
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const list = PRODUCTS.filter(p => currentFilter === 'all' || p.cat === currentFilter);
  grid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-img">
        <img src="${p.img}" alt="${p[lang].name}" loading="lazy">
        <span class="product-tag">${p[lang].cat}</span>
      </div>
      <div class="product-body">
        <h3>${p[lang].name}</h3>
        <span class="product-cat">${p[lang].cat}</span>
        <div class="product-price">${fmt(p.price)}</div>
        <div class="product-actions">
          <button class="btn btn-primary" onclick="addToCart(${p.id})">${t('add_cart')} 🛒</button>
          <a class="btn btn-whatsapp" target="_blank" rel="noopener"
             href="${waLink(t('wa_interest') + ' ' + p[lang].name + ' — ' + fmt(p.price))}">${t('details')}</a>
        </div>
      </div>
    </article>`).join('');
}

// ---------- FILTRES ----------
document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = btn.dataset.filter;
  renderProducts();
});

// ---------- PANIER ----------
function saveCart() { localStorage.setItem('ap_cart', JSON.stringify(cart)); }
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  item ? item.qty++ : cart.push({ id, qty: 1 });
  saveCart(); renderCart(); openCart();
}
function changeQty(id, d) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart(); renderCart();
}
function removeItem(id) { cart = cart.filter(i => i.id !== id); saveCart(); renderCart(); }
function cartTotal() { return cart.reduce((s, i) => s + PRODUCTS.find(p => p.id === i.id).price * i.qty, 0); }

function renderCart() {
  const box = document.getElementById('cartItems');
  document.getElementById('cartCount').textContent = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartTotal').textContent = fmt(cartTotal());
  if (!cart.length) { box.innerHTML = `<p class="cart-empty">${t('cart_empty')}</p>`; }
  else {
    box.innerHTML = cart.map(i => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return `<div class="cart-item">
        <img src="${p.img}" alt="">
        <div class="cart-item-info"><h4>${p[lang].name}</h4><p>${fmt(p.price)}</p></div>
        <div class="qty-controls">
          <button onclick="changeQty(${i.id},-1)">−</button><span>${i.qty}</span><button onclick="changeQty(${i.id},1)">+</button>
        </div>
        <button class="cart-remove" onclick="removeItem(${i.id})">🗑</button>
      </div>`;
    }).join('');
  }
  const orderMsg = t('wa_order_intro') + '\n' +
    cart.map(i => { const p = PRODUCTS.find(x => x.id === i.id); return `• ${p[lang].name} x${i.qty} — ${fmt(p.price * i.qty)}`; }).join('\n') +
    `\n${t('cart_total')}: ${fmt(cartTotal())}`;
  document.getElementById('cartWhats').href = waLink(orderMsg);
}

const drawer = document.getElementById('cartDrawer'), overlay = document.getElementById('cartOverlay');
function openCart() { drawer.classList.add('open'); overlay.classList.add('show'); }
function closeCart() { drawer.classList.remove('open'); overlay.classList.remove('show'); }
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.getElementById('cartClear').addEventListener('click', () => { cart = []; saveCart(); renderCart(); });

// ---------- GALERIE + LIGHTBOX ----------
const galleryGrid = document.getElementById('galleryGrid');
galleryGrid.innerHTML = GALLERY.map((src, i) =>
  `<div class="gallery-item" data-i="${i}"><img src="${src}" alt="Showroom ${i + 1}" loading="lazy"></div>`).join('');

const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg');
let lbIndex = 0;
function openLB(i) { lbIndex = i; lbImg.src = GALLERY[i]; lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeLB() { lb.classList.remove('open'); document.body.style.overflow = ''; }
function navLB(d) { lbIndex = (lbIndex + d + GALLERY.length) % GALLERY.length; lbImg.src = GALLERY[lbIndex]; }
galleryGrid.addEventListener('click', e => { const it = e.target.closest('.gallery-item'); if (it) openLB(+it.dataset.i); });
document.getElementById('lbClose').addEventListener('click', closeLB);
document.getElementById('lbPrev').addEventListener('click', () => navLB(-1));
document.getElementById('lbNext').addEventListener('click', () => navLB(1));
lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLB();
  if (e.key === 'ArrowLeft') navLB(-1);
  if (e.key === 'ArrowRight') navLB(1);
});

// ---------- HORAIRES + BADGE ----------
function renderHours() {
  const today = new Date().getDay();
  document.getElementById('hoursList').innerHTML = HOURS.map((h, i) => `
    <li class="${i === today ? 'today' : ''}">
      <span>${t('days')[i]}</span>
      <span>${h ? h.open + ' – ' + h.close : t('closed_day')}</span>
    </li>`).join('');
  const badge = document.getElementById('openBadge');
  const h = HOURS[today];
  let open = false;
  if (h) {
    const now = new Date();
    const [oh, om] = h.open.split(':').map(Number);
    const [ch, cm] = h.close.split(':').map(Number);
    const mins = now.getHours() * 60 + now.getMinutes();
    open = mins >= oh * 60 + om && mins < ch * 60 + cm;
  }
  badge.textContent = open ? t('open_now') : t('closed_now');
  badge.className = 'open-badge ' + (open ? 'open' : 'closed');
}

// ---------- WHATSAPP LINKS ----------
function updateWhatsLinks() {
  const hello = waLink(t('wa_hello'));
  ['heroWhats', 'ctWhats', 'floatWhats'].forEach(id => document.getElementById(id).href = hello);
  document.getElementById('pbWhats').href = waLink(t('wa_estimate'));
}

// ---------- NAVBAR / MENU MOBILE ----------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', scrollY > 40), { passive: true });
const burger = document.getElementById('burger'), navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => { burger.classList.toggle('open'); navLinks.classList.toggle('open'); });
navLinks.addEventListener('click', e => { if (e.target.tagName === 'A') { burger.classList.remove('open'); navLinks.classList.remove('open'); } });

// ---------- REVEAL ON SCROLL ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- COMPTEURS HERO ----------
const counters = document.querySelectorAll('[data-count]');
const cio = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count, dur = 1600, start = performance.now();
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString(lang === 'ar' ? 'ar-DZ' : 'fr-DZ');
      if (p < 1) requestAnimationFrame(tick);
    })(start);
    cio.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(el => cio.observe(el));

// ---------- INIT ----------
document.getElementById('year').textContent = new Date().getFullYear();
applyLang();
setInterval(renderHours, 60000); // badge horaires mis à jour chaque minute
