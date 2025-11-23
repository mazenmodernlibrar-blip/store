
// main.js - enhanced to load products from Firestore when available, else from products.json
async function loadProducts() {
  const container = document.getElementById('products-container');
  container.innerHTML = '<p>Loading products...</p>';
  let products = [];
  try {
    if (typeof db !== 'undefined') {
      products = await fetchProductsFromFirestore();
      console.log('Loaded products from Firestore', products);
    }
  } catch (e) {
    console.warn('Firestore unavailable or error:', e);
  }
  if (!products || products.length === 0) {
    // fallback to local products.json
    try {
      const res = await fetch('products.json');
      products = await res.json();
      console.log('Loaded products from products.json', products);
    } catch (e) {
      console.error('Failed to load local products.json', e);
      container.innerHTML = '<p>لا توجد منتجات للعرض</p>';
      return;
    }
  }
  renderProducts(products, container);
}

function renderProducts(products, container) {
  container.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.image || 'img/banner3_1.png'}" alt="${p.title || 'منتج'}" />
      <h3>${p.title || 'منتج بدون اسم'}</h3>
      <p>${p.description || ''}</p>
      <p>السعر: ${p.price || 'غير محدد'}</p>
    `;
    container.appendChild(card);
  });
}

// run on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
});
