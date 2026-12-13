/* =====================================================
   SUGAR & CRUMB - script.js
   Part 1: product data
   Part 2: show / filter / search products
   Part 3: shopping cart
   Part 4: place order
   ===================================================== */

/* ---------- PART 1: PRODUCT DATA ----------
   Every product is one object. To add a new item, add one more line. */
const products = [
  // Cakes
  { name: "Red Velvet Cake (½ kg)",     category: "Cakes",    img: "images/red-velvet-cake.jpg",        price: 450, desc: "Cream cheese frosting" },
  { name: "Chocolate Truffle (½ kg)",   category: "Cakes",    img: "images/chocolate-truffle-cake.jpg", price: 480, desc: "Dark chocolate ganache" },
  { name: "Black Forest (½ kg)",        category: "Cakes",    img: "images/black-forest-cake.jpg",      price: 380, desc: "Cherries and cream" },
  { name: "Butterscotch (½ kg)",        category: "Cakes",    img: "images/butterscotch-cake.jpg",      price: 400, desc: "Caramel crunch" },
  { name: "Pineapple Cake (½ kg)",      category: "Cakes",    img: "images/pineapple-cake.jpg",         price: 350, desc: "Fresh fruit and cream" },
  { name: "Plum Cake (½ kg)",           category: "Cakes",    img: "images/plum-cake.jpg",              price: 350, desc: "Soaked dry fruits" },
  // Pastries
  { name: "Butter Croissant",           category: "Pastries", img: "images/butter-croissant.jpg",       price: 60,  desc: "Flaky and buttery" },
  { name: "Chocolate Eclair",           category: "Pastries", img: "images/chocolate-eclair.jpg",       price: 70,  desc: "Choux pastry with custard" },
  { name: "Fruit Tart",                 category: "Pastries", img: "images/fruit-tart.jpg",             price: 80,  desc: "Seasonal fruit" },
  { name: "Cream Puff",                 category: "Pastries", img: "images/cream-puff.jpg",             price: 40,  desc: "Vanilla cream" },
  { name: "Almond Danish",              category: "Pastries", img: "images/almond-danish.jpg",          price: 70,  desc: "Almond filling" },
  { name: "Pistachio Cupcake",          category: "Pastries", img: "images/pistachio-cupcake.jpg",      price: 50,  desc: "Pistachio buttercream" },
  // Breads
  { name: "Sourdough Loaf",             category: "Breads",   img: "images/sourdough-loaf.jpg",         price: 120, desc: "Slow fermented" },
  { name: "Garlic Bread",               category: "Breads",   img: "images/garlic-bread.jpg",           price: 80,  desc: "Herb butter" },
  { name: "Milk Buns (pack of 6)",      category: "Breads",   img: "images/milk-buns.jpg",              price: 50,  desc: "Soft and sweet" },
  { name: "Multigrain Bread",           category: "Breads",   img: "images/multigrain-bread.jpg",       price: 70,  desc: "Oats and seeds" },
  // Cookies and treats
  { name: "Choco Chip Cookies (6)",     category: "Cookies",  img: "images/choco-chip-cookies.jpg",     price: 99,  desc: "Chewy centre" },
  { name: "Fudgy Brownie",              category: "Cookies",  img: "images/fudgy-brownie.jpg",          price: 60,  desc: "Walnut brownie" },
  { name: "Glazed Donut",               category: "Cookies",  img: "images/glazed-donut.jpg",           price: 50,  desc: "Strawberry glaze" },
  { name: "Blueberry Muffin",           category: "Cookies",  img: "images/blueberry-muffin.jpg",       price: 50,  desc: "Crumbly top" }
];

/* ---------- PART 2: SHOW PRODUCTS ---------- */
let currentCategory = "All";   // which category button is selected

// Called when a category button is clicked
function setCategory(category) {
  currentCategory = category;

  // highlight only the button that was clicked
  document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.classList.toggle("active", button.dataset.cat === category);
  });

  showProducts();
}

// Builds the product cards and puts them on the page
function showProducts() {
  const searchText = document.getElementById("search").value.toLowerCase();
  let html = "";

  products.forEach(function (p, index) {
    const categoryMatches = currentCategory === "All" || p.category === currentCategory;
    const searchMatches = p.name.toLowerCase().includes(searchText);

    if (categoryMatches && searchMatches) {
      html += `
        <div class="col-6 col-md-4 col-lg-3">
          <div class="product-card">
            <div class="product-img ${p.category}">
              <img src="${p.img}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-body">
              <h3 class="h6">${p.name}</h3>
              <small>${p.desc}</small>
              <div class="d-flex justify-content-between align-items-center mt-2">
                <span class="price">₹${p.price}</span>
                <button class="btn btn-rose btn-sm" onclick="addToCart(${index})">Add</button>
              </div>
            </div>
          </div>
        </div>`;
    }
  });

  if (html === "") {
    html = "<p class='text-center'>No items found.</p>";
  }
  document.getElementById("products").innerHTML = html;
}

/* ---------- PART 3: SHOPPING CART ----------
   The cart is a list. Each cart item looks like: { name, price, qty } */
let cart = [];

function addToCart(index) {
  const product = products[index];

  // is this product already in the cart?
  const existing = cart.find(function (item) { return item.name === product.name; });

  if (existing) {
    existing.qty = existing.qty + 1;
  } else {
    cart.push({ name: product.name, price: product.price, qty: 1 });
  }

  showCart();
  // open the cart drawer (Bootstrap offcanvas)
  bootstrap.Offcanvas.getOrCreateInstance(document.getElementById("cart")).show();
}

// change = +1 or -1
function changeQty(index, change) {
  cart[index].qty = cart[index].qty + change;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);   // remove the item
  }
  showCart();
}

// Draws the cart list and calculates the bill
function showCart() {
  let html = "";
  let subtotal = 0;
  let count = 0;

  cart.forEach(function (item, index) {
    subtotal += item.price * item.qty;
    count += item.qty;
    html += `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <div>${item.name}<br><small>₹${item.price} each</small></div>
        <div>
          <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index}, -1)">−</button>
          ${item.qty}
          <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index}, 1)">+</button>
        </div>
      </div>`;
  });

  if (cart.length === 0) {
    html = "<p>Your cart is empty.</p>";
  }

  // delivery is free for orders of ₹300 or more, otherwise ₹40
  let delivery = 0;
  if (subtotal > 0 && subtotal < 300) {
    delivery = 40;
  }

  document.getElementById("cartItems").innerHTML = html;
  document.getElementById("cartCount").textContent = count;
  document.getElementById("subtotal").textContent = "₹" + subtotal;
  document.getElementById("delivery").textContent = delivery === 0 ? "Free" : "₹" + delivery;
  document.getElementById("total").textContent = "₹" + (subtotal + delivery);
}

/* ---------- PART 4: PLACE ORDER ---------- */
function placeOrder() {
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const payment = document.getElementById("payment").value;
  const message = document.getElementById("orderMessage");

  if (cart.length === 0) {
    message.innerHTML = "<div class='alert alert-warning'>Please add something to the cart first.</div>";
  } else if (name === "" || phone === "" || address === "") {
    message.innerHTML = "<div class='alert alert-warning'>Please fill in your name, phone and address.</div>";
  } else {
    const orderNumber = "SC" + Math.floor(1000 + Math.random() * 9000);
    message.innerHTML = "<div class='alert alert-success'>Thank you " + name + "! Your order " +
                        orderNumber + " is placed. Payment: " + payment + ".</div>";
    cart = [];      // empty the cart
    showCart();
  }
}

/* ---------- START: runs once when the page opens ---------- */
showProducts();
showCart();
