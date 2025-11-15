
// Simple app.js for The Aura Goods prototype
const translations = {
  fr: {
    store_name: "The Aura Goods",
    tagline: "Élégance moderne et classique",
    home: "Accueil",
    wallets: "Portefeuilles",
    watches: "Montres",
    accessories: "Accessoires",
    cart: "Panier",
    hero_title: "Collections Exclusives",
    hero_sub: "Style moderne, classique et luxueux — découvrez nos sélections.",
    shop_wallets: "Voir les Portefeuilles",
    shop_watches: "Voir les Montres",
    featured: "Produits en vedette",
    browse_cat: "Parcourir les catégories",
    your_cart: "Votre panier",
    total: "Total",
    checkout: "Commander",
    checkout_title: "Formulaire de confirmation de commande",
    label_name: "Nom complet",
    label_phone: "Numéro de téléphone",
    label_address: "Adresse complète",
    label_city: "Ville",
    label_notes: "Remarques (optionnel)",
    confirm_order: "Confirmer la commande",
    add_to_cart: "Ajouter au panier"
  },
  ar: {
    store_name: "The Aura Goods",
    tagline: "الأناقة الحديثة والكلاسيكية",
    home: "الرئيسية",
    wallets: "محافظ",
    watches: "ساعات",
    accessories: "إكسسوارات",
    cart: "السلة",
    hero_title: "مجموعات حصرية",
    hero_sub: "ستايل مودرن وكلاسيك وفاخر — اكتشف تشكيلتنا.",
    shop_wallets: "شوف المحافظ",
    shop_watches: "شوف الساعات",
    featured: "منتجات مميزة",
    browse_cat: "تصفح الأقسام",
    your_cart: "سلتك",
    total: "المجموع",
    checkout: "التأكيد",
    checkout_title: "نموذج تأكيد الطلب",
    label_name: "الإسم الكامل",
    label_phone: "رقم الهاتف",
    label_address: "العنوان الكامل",
    label_city: "المدينة",
    label_notes: "ملاحظات (اختياري)",
    confirm_order: "تأكيد الطلب",
    add_to_cart: "أضف إلى السلة"
  }
};

const defaultLang = localStorage.getItem('aura_lang') || 'fr';
let lang = defaultLang;

function tAll() {
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(translations[lang] && translations[lang][key]){
      el.textContent = translations[lang][key];
    }
  });
}

document.addEventListener('DOMContentLoaded', ()=> {
  // set year
  document.getElementById('year')?.textContent = new Date().getFullYear();

  // language buttons
  document.getElementById('lang-fr')?.addEventListener('click', ()=>{ lang='fr'; localStorage.setItem('aura_lang', 'fr'); tAll(); });
  document.getElementById('lang-ar')?.addEventListener('click', ()=>{ lang='ar'; localStorage.setItem('aura_lang', 'ar'); tAll(); });
  tAll();

  // generate product database (60 per category)
  const categories = {
    wallets: {count:60, human: {fr:"Portefeuilles", ar:"محافظ"}, seed:'wallets'},
    watches: {count:60, human: {fr:"Montres", ar:"ساعات"}, seed:'watches'},
    accessories: {count:60, human: {fr:"Accessoires", ar:"إكسسوارات"}, seed:'accessories'}
  };

  // Lazy create products array if not present in localStorage
  if(!localStorage.getItem('aura_products')){
    const prods = [];
    Object.keys(categories).forEach(cat=>{
      for(let i=1;i<=categories[cat].count;i++){
        prods.push({
          id: `${cat}-${i}`,
          category: cat,
          name: `${cat.charAt(0).toUpperCase()+cat.slice(1)} ${i}`,
          price: (Math.floor(Math.random()*300)+50) + ' MAD',
          desc: `Description du produit ${i} / وصف المنتج ${i}`,
          img: `https://picsum.photos/seed/${categories[cat].seed}${i}/600/400`
        });
      }
    });
    localStorage.setItem('aura_products', JSON.stringify(prods));
  }

  const products = JSON.parse(localStorage.getItem('aura_products'));

  // if on index - show featured
  const featuredGrid = document.getElementById('featured-grid');
  if(featuredGrid){
    const featured = products.slice(0,6);
    featured.forEach(p=>{
      const card = createProductCard(p);
      featuredGrid.appendChild(card);
    });
  }

  // Category page
  if(window.location.pathname.endsWith('category.html')){
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat') || 'wallets';
    const catTitle = document.getElementById('cat-title');
    if(catTitle){
      catTitle.textContent = (lang==='fr') ? (cat.charAt(0).toUpperCase()+cat.slice(1)) : (cat==='wallets'?'محافظ':cat==='watches'?'ساعات':'إكسسوارات');
    }

    const grid = document.getElementById('products-grid');
    const perPage = 20;
    let page = parseInt(params.get('page')) || 1;
    const filtered = products.filter(p=>p.category===cat);
    const totalPages = Math.ceil(filtered.length/perPage);
    const start = (page-1)*perPage;
    const pageItems = filtered.slice(start, start+perPage);
    pageItems.forEach(p=> grid.appendChild(createProductCard(p)));

    // pagination
    const pagination = document.getElementById('pagination');
    for(let i=1;i<=totalPages;i++){
      const a = document.createElement('a');
      a.href = `category.html?cat=${cat}&page=${i}`;
      a.textContent = i;
      if(i===page) a.style.fontWeight='700';
      pagination.appendChild(a);
    }
  }

  // Product page
  if(window.location.pathname.endsWith('product.html')){
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const prod = products.find(p=>p.id===id);
    if(prod){
      document.getElementById('product-img').src = prod.img;
      document.getElementById('product-name').textContent = prod.name;
      document.getElementById('product-desc').textContent = prod.desc;
      document.getElementById('product-price').textContent = prod.price;
      document.getElementById('add-to-cart').addEventListener('click', ()=>{
        addToCart(prod);
        alert((lang==='fr'?'Ajouté au panier':'تمت الإضافة إلى السلة'));
      });
    }
  }

  // Cart page
  if(window.location.pathname.endsWith('cart.html')){
    renderCart();
    document.getElementById('checkout-btn').addEventListener('click', ()=> location.href='checkout.html');
  }

  // Checkout page
  if(window.location.pathname.endsWith('checkout.html')){
    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = document.getElementById('buyer-name').value;
      const phone = document.getElementById('buyer-phone').value;
      const address = document.getElementById('buyer-address').value;
      const city = document.getElementById('buyer-city').value;
      const notes = document.getElementById('buyer-notes').value;
      const cart = JSON.parse(localStorage.getItem('aura_cart')||'[]');
      if(cart.length===0){ alert(lang==='fr' ? 'Votre panier est vide.' : 'السلة فارغة.'); return; }
      const order = {
        id: 'order-' + Date.now(),
        createdAt: new Date().toISOString(),
        buyer: {name, phone, address, city, notes},
        items: cart,
        total: cart.reduce((s,it)=> s + parseInt(it.price), 0)
      };
      // store orders in localStorage
      const orders = JSON.parse(localStorage.getItem('aura_orders')||'[]');
      orders.push(order);
      localStorage.setItem('aura_orders', JSON.stringify(orders));
      // clear cart
      localStorage.removeItem('aura_cart');
      document.getElementById('success-msg').style.display='block';
      document.getElementById('success-msg').textContent = (lang==='fr'?'Commande envoyée. Merci!':'تم تسجيل الطلب. شكراً!');
      form.reset();
    });
  }

  // Admin page
  if(window.location.pathname.endsWith('admin.html')){
    renderOrders();
    document.getElementById('export-csv').addEventListener('click', exportCSV);
    document.getElementById('clear-orders').addEventListener('click', ()=>{
      if(confirm('Effacer toutes les commandes du stockage local?')){
        localStorage.removeItem('aura_orders');
        renderOrders();
      }
    });
  }
});

// helpers
function createProductCard(p){
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <a href="product.html?id=${p.id}">
      <img src="${p.img}" alt="${p.name}">
    </a>
    <h4>${p.name}</h4>
    <p>${p.desc}</p>
    <p class="price">${p.price}</p>
    <button class="btn" onclick='addToCartFromBtn("${p.id}")'>${translations[localStorage.getItem('aura_lang')||'fr'].add_to_cart}</button>
  `;
  return card;
}

function addToCartFromBtn(id){
  const products = JSON.parse(localStorage.getItem('aura_products'));
  const p = products.find(x=>x.id===id);
  addToCart(p);
  alert((localStorage.getItem('aura_lang')||'fr')==='fr' ? 'Ajouté au panier' : 'تمت الإضافة إلى السلة');
}

function addToCart(prod){
  const cart = JSON.parse(localStorage.getItem('aura_cart')||'[]');
  cart.push({id: prod.id, name: prod.name, price: parseInt(prod.price), img: prod.img, qty:1});
  localStorage.setItem('aura_cart', JSON.stringify(cart));
  renderCart();
}

function renderCart(){
  const container = document.getElementById('cart-items');
  container.innerHTML = '';
  const cart = JSON.parse(localStorage.getItem('aura_cart')||'[]');
  if(cart.length===0){ container.innerHTML = '<p>Panier vide / سلة فارغة</p>'; document.getElementById('cart-total').textContent = '0 MAD'; return; }
  let total = 0;
  cart.forEach((it, idx)=>{
    total += it.price;
    const div = document.createElement('div');
    div.className='cart-item';
    div.innerHTML = `
      <img src="${it.img}">
      <div style="flex:1">
        <strong>${it.name}</strong>
        <p>${it.price} MAD</p>
      </div>
      <div>
        <button onclick="removeFromCart(${idx})">X</button>
      </div>
    `;
    container.appendChild(div);
  });
  document.getElementById('cart-total').textContent = total + ' MAD';
}

function removeFromCart(i){
  const cart = JSON.parse(localStorage.getItem('aura_cart')||'[]');
  cart.splice(i,1);
  localStorage.setItem('aura_cart', JSON.stringify(cart));
  renderCart();
}

function renderOrders(){
  const orders = JSON.parse(localStorage.getItem('aura_orders')||'[]');
  const container = document.getElementById('orders');
  container.innerHTML = '';
  if(orders.length===0){ container.innerHTML='<p>Aucune commande enregistrée.</p>'; return; }
  orders.forEach(o=>{
    const el = document.createElement('div');
    el.style.border='1px solid #eee'; el.style.padding='0.6rem'; el.style.margin='0.6rem 0';
    el.innerHTML = `<strong>${o.id}</strong> - ${o.createdAt}<br>
      <em>${o.buyer.name} | ${o.buyer.phone} | ${o.buyer.city}</em>
      <p>${o.items.length} articles - Total: ${o.total} MAD</p>`;
    container.appendChild(el);
  });
}

function exportCSV(){
  const orders = JSON.parse(localStorage.getItem('aura_orders')||'[]');
  if(orders.length===0){ alert('Aucune commande. / لا توجد طلبات'); return; }
  let csv = 'order_id,createdAt,buyer_name,buyer_phone,buyer_address,buyer_city,buyer_notes,items_count,total\n';
  orders.forEach(o=>{
    const items = o.items.map(i=>i.name).join('|').replace(/,/g,' ');
    csv += `${o.id},${o.createdAt},${o.buyer.name},${o.buyer.phone},"${o.buyer.address}",${o.buyer.city},"${o.buyer.notes}",${o.items.length},${o.total}\n`;
  });
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'aura_orders.csv'; a.click();
  URL.revokeObjectURL(url);
}
