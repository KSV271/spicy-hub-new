const dishes = [
  {id:1,name:"Paneer Tikka",category:"Indian",price:249,description:"Smoky paneer, charred edges & aromatic spices.",image:"https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=800&q=80"},
  {id:2,name:"Chicken Biryani",category:"Indian",price:329,description:"Fragrant basmati rice, spices & tender chicken.",image:"https://images.pexels.com/photos/4224314/pexels-photo-4224314.jpeg"},
  {id:3,name:"Butter Chicken",category:"Indian",price:349,description:"Creamy tomato gravy & rich Indian spices.",image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"},
  {id:4,name:"Margherita Pizza",category:"Italian",price:299,description:"Mozzarella, tomato & fresh basil.",image:"https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80"},
  {id:5,name:"Classic Burger",category:"Fast Food",price:199,description:"Juicy burger, fresh veggies & house sauce.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"},
  {id:6,name:"Veg Hakka Noodles",category:"Chinese",price:179,description:"Wok tossed noodles & crunchy vegetables.",image:"https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80"},
  {id:7,name:"Chocolate Brownie",category:"Desserts",price:149,description:"Warm chocolate brownie with rich cocoa.",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"},
  {id:8,name:"Cold Coffee",category:"Beverages",price:129,description:"Creamy chilled coffee for your refreshment.",image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80"}
];

let cart = [];
let activeCategory = "All";
let selectedRating = 5;

const categories = ["All","Indian","Italian","Chinese","Fast Food","Desserts","Beverages"];

const categoryBox = document.getElementById("categories");
const dishGrid = document.getElementById("dishGrid");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");

/* TABLE */

const tableNumber = new URLSearchParams(location.search).get("table");
document.getElementById("tableBadge").textContent =
  tableNumber ? "TABLE " + tableNumber : "WALK-IN";

/* CATEGORIES */

function renderCategories() {
  categoryBox.innerHTML = categories.map(cat => `
    <button class="category-btn ${cat === activeCategory ? "active" : ""}"
      onclick="selectCategory('${cat}')">
      ${cat}
    </button>
  `).join("");
}

function selectCategory(cat) {
  activeCategory = cat;
  renderCategories();
  renderDishes();
}

/* MENU */

function renderDishes() {
  const filtered = activeCategory === "All"
    ? dishes
    : dishes.filter(d => d.category === activeCategory);

  dishGrid.innerHTML = filtered.map(d => {
    const item = cart.find(i => i.id === d.id);

    return `
      <article class="dish-card">
        <img src="${d.image}" alt="${d.name}" loading="lazy">

        <div class="dish-info">
          <h3>${d.name}</h3>
          <p>${d.description}</p>

          <div class="dish-bottom">
            <span class="price">₹${d.price}</span>

            ${item ? `
              <div class="quantity-control">
                <button onclick="changeQty(${d.id},-1)">−</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${d.id},1)">+</button>
              </div>
            ` : `
              <button class="add-btn" onclick="addToCart(${d.id})">
                Add +
              </button>
            `}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* CART */

function addToCart(id) {
  const dish = dishes.find(d => d.id === id);
  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({...dish, qty:1});
  }

  updateCart();
  renderDishes();
  showToast(dish.name + " added");
}

function changeQty(id, amount) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  updateCart();
  renderDishes();
}

function updateCart() {
  const count = cart.reduce((sum,item) => sum + item.qty, 0);
  const total = cart.reduce((sum,item) => sum + item.price * item.qty, 0);

  document.getElementById("cartCount").textContent = count;

  document.getElementById("cartItems").innerHTML = cart.length
    ? cart.map(item => `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong><br>
            <small>₹${item.price} × ${item.qty}</small>
          </div>

          <div>
            <button onclick="changeQty(${item.id},-1)">−</button>
            <button onclick="changeQty(${item.id},1)">+</button>
          </div>
        </div>
      `).join("")
    : `<p style="color:#aaa;padding:20px 0;">Your cart is empty.</p>`;

  document.getElementById("cartTotal").textContent = total;
}

/* CART OPEN/CLOSE */

function openCart() {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("cartButton").onclick = openCart;
document.getElementById("closeCart").onclick = closeCart;
cartOverlay.onclick = closeCart;

document.getElementById("clearCart").onclick = () => {
  cart = [];
  updateCart();
  renderDishes();
  showToast("Cart cleared");
};

/* WHATSAPP ORDER */

function checkout() {
  if (cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }

  // Replace with restaurant owner's WhatsApp number.
  // Format: country code + number, no + or spaces.
  const ownerNumber = "919354207257";

  const table = tableNumber || "Walk-in";

  let message = `🌶️ SPICY HUB ORDER\nTable: ${table}\n\n`;

  cart.forEach(item => {
    message += `${item.qty} x ${item.name} = ₹${item.price * item.qty}\n`;
  });

  const total = cart.reduce((sum,item) => sum + item.price * item.qty, 0);

  message += `\nTotal: ₹${total}\n`;

  const url = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}

document.getElementById("checkoutButton").onclick = checkout;

/* WAITER */

document.getElementById("waiterButton").onclick = () => {
  const table = new URLSearchParams(window.location.search).get("table") || "Not specified";

  const message = `Hello, waiter needed at Table ${table}.`;
  const phone = "919354207257";

  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
};

/* FEEDBACK */

const feedbackModal = document.getElementById("feedbackModal");

document.getElementById("feedbackButton").onclick = () => {
  feedbackModal.classList.add("open");
};

document.getElementById("closeFeedback").onclick = () => {
  feedbackModal.classList.remove("open");
};

document.getElementById("ratingStars").onclick = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const position = e.clientX - rect.left;
  selectedRating = Math.max(1,Math.min(5,Math.ceil(position / (rect.width / 5))));

  e.currentTarget.textContent = "★".repeat(selectedRating) + "☆".repeat(5-selectedRating);
};

document.getElementById("submitFeedback").onclick = () => {
  const feedback = document.getElementById("feedbackText").value.trim();

  if (!feedback) {
    showToast("Please write your feedback");
    return;
  }

  showToast("Thank you for your feedback! " + selectedRating + "/5");
  document.getElementById("feedbackText").value = "";
  selectedRating = 5;
  document.getElementById("ratingStars").textContent = "★★★★★";
  feedbackModal.classList.remove("open");
};

/* TOAST */

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 2500);
}

/* START */

renderCategories();
renderDishes();
updateCart();
