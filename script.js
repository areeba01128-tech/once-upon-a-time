
// WHATSAPP NUMBER
// Replace this with your shop's WhatsApp number.
// Use country code, without + or spaces.
const whatsappNumber = "923001234567";

// SAMPLE PRODUCTS
// You can change names, categories and image links later.
// Prices are intentionally not fixed.

const products = [
    {
        id: 1,
        name: "Cute Storage Basket",
        category: "Household",
        image: "https://images.unsplash.com/photo-1593085260707-5377ba37f868?w=600"
    },
    {
        id: 2,
        name: "Makeup Essentials",
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600"
    },
    {
        id: 3,
        name: "Elegant Jewellery",
        category: "Jewellery",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
    },
    {
        id: 4,
        name: "Home Cleaning Essentials",
        category: "Cleaning",
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600"
    },
    {
        id: 5,
        name: "Gift Box Collection",
        category: "Gifts",
        image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600"
    },
    {
        id: 6,
        name: "Beautiful Home Décor",
        category: "Decor",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"
    },
    {
        id: 7,
        name: "Kitchen Collection",
        category: "Kitchen",
        image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600"
    },
    {
        id: 8,
        name: "Creative Stationery",
        category: "Stationery",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600"
    }
];

// SHOPPING CART
let cart = [];

// HTML ELEMENTS
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const emptyMessage = document.getElementById("empty-message");

// DISPLAY PRODUCTS
function displayProducts(list) {
    productGrid.innerHTML = "";

    emptyMessage.hidden = list.length !== 0;

    list.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy"
                     onerror="this.onerror=null;this.src='https://placehold.co/600x400/fce5ef/874b83?text=Lovely+Finds'">
                <span class="product-tag">${product.category}</span>
            </div>

            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>

                <div class="product-bottom">
                    <span class="product-price">Price on request</span>
                    <button class="add-button"
                        onclick="addToCart(${product.id})">
                        + Add
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// SEARCH AND CATEGORY FILTER
function applyFilters() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

// CATEGORY BUTTONS
function filterProducts(category) {
    categoryFilter.value = category;
    applyFilters();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

// SHOW ALL PRODUCTS
function showAllProducts() {
    searchInput.value = "";
    categoryFilter.value = "All";
    displayProducts(products);
}

// ADD PRODUCT TO CART
function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    const cartButton = document.querySelector(".cart-button");
    cartButton.classList.add("cart-bounce");

    setTimeout(() => {
        cartButton.classList.remove("cart-bounce");
    }, 350);
}

// UPDATE CART DISPLAY
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    cartCount.textContent = totalQuantity;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="cart-empty">Your shopping bag is empty 💗</p>';
        cartTotal.textContent = "Price on request";
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach(item => {
        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}"
                 onerror="this.onerror=null;this.src='https://placehold.co/100x100/fce5ef/874b83?text=Item'">

            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <small>Price on request</small>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>

            <button class="remove-item"
                onclick="removeFromCart(${item.id})">
                Remove
            </button>
        `;

        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = "Price on request";
}

// CHANGE QUANTITY
function changeQuantity(productId, amount) {
    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

// REMOVE PRODUCT
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// OPEN CART
function toggleCart() {
    document.getElementById("cart-panel").classList.add("active");
    document.getElementById("cart-overlay").classList.add("active");
    document.body.style.overflow = "hidden";
}

// CLOSE CART
function closeCart() {
    document.getElementById("cart-panel").classList.remove("active");
    document.getElementById("cart-overlay").classList.remove("active");
    document.body.style.overflow = "";
}

// MOBILE MENU
function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

// CLOSE MOBILE MENU AFTER CLICKING A LINK
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navbar").classList.remove("active");
    });
});

// WHATSAPP CHECKOUT
function orderOnWhatsApp() {
    if (cart.length === 0) {
        alert("Your shopping bag is empty. Add something first! 💗");
        return;
    }

    const orderDetails = cart.map(item =>
        `${item.name} x ${item.quantity}`
    ).join("\n");

    const message =
        `Hello Once Upon a Time! 💗\n\nI would like to enquire about these products:\n\n${orderDetails}\n\nPlease share the prices and availability. Thank you!`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}

// CONTACT WHATSAPP LINK
document.getElementById("contact-whatsapp").href =
    `https://wa.me/${whatsappNumber}`;

// INITIAL DISPLAY
displayProducts(products);
updateCart();

