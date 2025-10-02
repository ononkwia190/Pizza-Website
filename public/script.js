// Pizza data
const pizzas = [
  { id: 1, name: "Margherita", price: 8, image: "images/magherita.webp" },
  { id: 2, name: "Pepperoni", price: 10, image: "images/peproni.webp" },
  { id: 3, name: "Veggie", price: 9, image: "images/veggie.webp" },
  { id: 4, name: "BBQ Chicken", price: 12, image: "images/bbq.webp" }
];

let cart = [];

// Load menu items dynamically
const menuContainer = document.getElementById("menu-items");
pizzas.forEach(pizza => {
  const item = document.createElement("div");
  item.classList.add("menu-item");
  item.innerHTML = `
    <img src="${pizza.image}" alt="${pizza.name}">
    <h3>${pizza.name}</h3>
    <p>$${pizza.price}</p>
    <button onclick="addToCart(${pizza.id})">Add to Cart</button>
  `;
  menuContainer.appendChild(item);
});

// Scroll to menu
function scrollToMenu() {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

// Add to cart
function addToCart(id) {
  const pizza = pizzas.find(p => p.id === id);
  cart.push(pizza);
  updateCart();
}

// Update cart display
function updateCart() {
  const cartList = document.getElementById("cart-list");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  cartList.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    cartList.appendChild(li);
    total += item.price;
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = `Total: $${total}`;
}

// Checkout
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Thank you for your order!");
    cart = [];
    updateCart();
  }
});
