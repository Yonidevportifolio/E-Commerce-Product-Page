// Sample products
const products = [
  { id: 1, name: "Wireless Headphones", price: 59.99, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Smart Watch", price: 99.99, image: "https://via.placeholder.com/200" },
  { id: 3, name: "Bluetooth Speaker", price: 39.99, image: "https://via.placeholder.com/200" },
  { id: 4, name: "Gaming Mouse", price: 29.99, image: "https://via.placeholder.com/200" },
  { id: 5, name: "Mechanical Keyboard", price: 79.99, image: "https://via.placeholder.com/200" },
];

const productContainer = document.getElementById("products");
const cart = [];
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartIcon = document.getElementById("cart-icon");
const cartSidebar = document.getElementById("cart");

// Render products
function displayProducts() {
  productContainer.innerHTML = products.map(p => `
    <div class="product">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price.toFixed(2)}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join("");
}

// Add product to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCart();
}

// Update cart
function updateCart() {
  cartItems.innerHTML = cart.map(item => `
    <li>
      ${item.name} x${item.quantity}
      <button onclick="removeFromCart(${item.id})">🗑️</button>
    </li>
  `).join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Remove from cart
function removeFromCart(id) {
  const index = cart.findIndex(item => item.id === id);
  if (index !== -1) {
    cart.splice(index, 1);
    updateCart();
  }
}

// Toggle cart sidebar
cartIcon.addEventListener("click", () => {
  cartSidebar.classList.toggle("hidden");
});

// Initialize
displayProducts();
