'use strict';

// Catálogo propio: ocho platos de ejemplo para el proyecto.
const products = [
  {id:'pollo-arroz',name:'Pollo con vegetales',description:'Pollo grillado y verduras frescas.',price:7500,category:'CASERO',image:'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=900&q=85'},
  {id:'ensalada-completa',name:'Ensalada completa',description:'Mix de verdes, vegetales y garbanzos.',price:8500,category:'VEGGIE',image:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85'},
  {id:'pastas-salsa',name:'Pastas con salsa',description:'Pasta con salsa pesto.',price:9700,category:'CASERO',image:'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85'},
  {id:'burritos-veggie',name:'pizza especial',description:'harina, salsa, queso, ananá y vegetales.',price:8200,category:'VEGGIE',image:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85'},
  {id:'ensalada-nueces',name:'Ensalada especial',description:'Rúcula, repollo morado, pepino, zanahoria, perejil, tomate, y aceite de oliva.',price:7800,category:'VEGGIE',image:'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85'},
  {id:'bowl-pollo',name:'Bowl de pollo',description:'Pollo grillado, arroz integral y palta.',price:9000,category:'NUEVO',image:'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85'},
  {id:'wrap-carne',name:'Hamburguesa sencilla',description:'Carne, lechuga, tomate, pepinillo, cebolla y salsa ranch.',price:8800,category:'NUEVO',image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85'},
  {id:'ensalada-mediterranea',name:'Ensalada mediterránea',description:'Tomate, mozzarella, pasta y albahaca.',price:8700,category:'NUEVO',image:'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85'}
];

const productList = document.querySelector('#product-list');
const cartItems = document.querySelector('#cart-items');
const cartTotal = document.querySelector('#cart-total');
const cartCount = document.querySelector('#cart-count');
const cartCountSecondary = document.querySelector('#cart-count-secondary');
const toast = document.querySelector('#toast-message');
let cart = loadCart();

function formatPrice(value) {
  return new Intl.NumberFormat('es-AR', {style:'currency',currency:'ARS',maximumFractionDigits:0}).format(value);
}
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('yodalmuerzos-cart'));
    return Array.isArray(saved) ? saved.filter(item => item && typeof item.id === 'string' && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch (error) {
    console.warn('No se pudo recuperar el carrito:', error);
    return [];
  }
}
function saveCart() {
  try { localStorage.setItem('yodalmuerzos-cart', JSON.stringify(cart)); }
  catch (error) { showToast('No se pudo guardar el carrito en este navegador.'); }
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2300);
}
function renderProducts() {
  productList.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-photo"><img src="${product.image}" alt="${product.name}" loading="lazy" width="600" height="400"></div>
      <div class="product-info"><span class="product-badge">${product.category}</span><h3>${product.name}</h3><p>${product.description}</p>
        <div class="product-bottom"><span class="price">${formatPrice(product.price)}</span><button class="add-button" type="button" data-add="${product.id}" aria-label="Agregar ${product.name} al carrito">＋ Agregar</button></div>
      </div>
    </article>`).join('');
}
function addToCart(product) {
  const found = cart.find(item => item.id === product.id);
  if (found) found.quantity += 1;
  else cart.push({...product, quantity:1});
  saveCart(); renderCart(); showToast(`${product.name} agregado al carrito`);
}
function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== id);
  saveCart(); renderCart();
}
function removeFromCart(id) {
  cart = cart.filter(product => product.id !== id);
  saveCart(); renderCart(); showToast('Producto eliminado');
}
function renderCart() {
  const totalItems = cart.reduce((sum,item) => sum + item.quantity,0);
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity,0);
  cartCount.textContent = totalItems;
  cartCountSecondary.textContent = totalItems;
  cartTotal.textContent = formatPrice(total);
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Todavía no agregaste productos. ¡Elegí algo rico del menú!</p>';
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <article class="cart-row">
      <img src="${item.image}" alt="" width="68" height="60">
      <div><h3>${item.name}</h3><small>${formatPrice(item.price)} por unidad</small></div>
      <div class="quantity-controls" aria-label="Cantidad de ${item.name}">
        <button class="quantity-button" type="button" data-minus="${item.id}" aria-label="Quitar una unidad de ${item.name}">−</button>
        <span>${item.quantity}</span>
        <button class="quantity-button" type="button" data-plus="${item.id}" aria-label="Agregar una unidad de ${item.name}">+</button>
      </div>
      <strong class="line-total">${formatPrice(item.price * item.quantity)}</strong>
      <button class="remove-button" type="button" data-remove="${item.id}" aria-label="Eliminar ${item.name}">✕</button>
    </article>`).join('');
}

productList.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const product = products.find(item => item.id === button.dataset.add);
  if (product) addToCart(product);
});
cartItems.addEventListener('click', event => {
  const plus = event.target.closest('[data-plus]');
  const minus = event.target.closest('[data-minus]');
  const remove = event.target.closest('[data-remove]');
  if (plus) changeQuantity(plus.dataset.plus,1);
  if (minus) changeQuantity(minus.dataset.minus,-1);
  if (remove) removeFromCart(remove.dataset.remove);
});
document.querySelector('#cart-toggle').addEventListener('click', () => document.querySelector('#carrito').scrollIntoView({behavior:'smooth'}));
document.querySelector('#checkout-button').addEventListener('click', () => {
  if (!cart.length) { showToast('Primero agregá algún plato al carrito.'); return; }
  const details = cart.map(item => `${item.name} x ${item.quantity}: ${formatPrice(item.price * item.quantity)}`).join('\n');
  const message = `Hola, quiero consultar por este pedido:\n${details}\nTotal estimado: ${cartTotal.textContent}`;
  const contactMessage = document.querySelector('#consulta');
  contactMessage.value = message;
  document.querySelector('#contacto').scrollIntoView({behavior:'smooth'});
  contactMessage.focus({preventScroll:true});
  showToast('Preparamos el detalle en el formulario de contacto.');
});

// Fetch API: se consultan recetas públicas y se muestran como inspiración, no como productos a la venta.
async function loadApiRecipes() {
  const container = document.querySelector('#api-products');
  const status = document.querySelector('#api-status');
  try {
    const response = await fetch('https://dummyjson.com/recipes?limit=3&select=name,image,cuisine,rating');
    if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
    const data = await response.json();
    container.innerHTML = data.recipes.map(recipe => `
      <article class="api-card"><img src="${recipe.image}" alt="Receta ${recipe.name}" loading="lazy" width="105" height="92"><div><h3>${recipe.name}</h3><p>${recipe.cuisine} · ★ ${Number(recipe.rating).toFixed(1)}</p></div></article>`).join('');
    status.textContent = 'Recetas obtenidas correctamente desde DummyJSON mediante Fetch API.';
  } catch (error) {
    container.innerHTML = '<p class="muted">No pudimos cargar las recetas ahora. El menú y el carrito siguen funcionando.</p>';
    status.textContent = 'La API no respondió. Revisá tu conexión e intentá actualizar la página.';
    console.error('Error al consultar la API:', error);
  }
}

// Validación del formulario antes de enviarlo a Formspree.
const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', event => {
  const name = document.querySelector('#nombre');
  const email = document.querySelector('#email');
  const message = document.querySelector('#consulta');
  if (!name.value.trim() || !email.validity.valid || message.value.trim().length < 5) {
    event.preventDefault();
    document.querySelector('#form-status').textContent = 'Revisá tu nombre, correo y mensaje antes de enviar.';
    contactForm.reportValidity();
  }
});

renderProducts();
renderCart();
loadApiRecipes();
