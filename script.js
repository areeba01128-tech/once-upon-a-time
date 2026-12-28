
// =============================================
// ONCE UPON A TIME - COMPLETE STORE SYSTEM
// =============================================


// 1. WHATSAPP NUMBER

const whatsappNumber = "923001234567";


// 2. PRODUCT DATABASE

const products = [

    // JEWELLERY

    {id:1, name:"Golden Rings", category:"Jewellery", subcategory:"Rings", image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600"},
    {id:2, name:"Elegant Silver Rings", category:"Jewellery", subcategory:"Rings", image:"https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600"},
    {id:3, name:"Fashion Ring Set", category:"Jewellery", subcategory:"Rings", image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600"},
    {id:4, name:"Pretty Earrings", category:"Jewellery", subcategory:"Earrings", image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600"},
    {id:5, name:"Pearl Earrings", category:"Jewellery", subcategory:"Earrings", image:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600"},
    {id:6, name:"Fashion Stud Earrings", category:"Jewellery", subcategory:"Earrings", image:"https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600"},
    {id:7, name:"Beautiful Necklace", category:"Jewellery", subcategory:"Necklaces", image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600"},
    {id:8, name:"Pearl Necklace", category:"Jewellery", subcategory:"Necklaces", image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"},
    {id:9, name:"Fashion Bracelets", category:"Jewellery", subcategory:"Bracelets", image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600"},
    {id:10, name:"Stylish Bangles", category:"Jewellery", subcategory:"Bracelets", image:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600"},
    {id:11, name:"Cute Hair Bands", category:"Jewellery", subcategory:"Hair Accessories", image:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600"},
    {id:12, name:"Fashion Hair Clips", category:"Jewellery", subcategory:"Hair Accessories", image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"},
    {id:13, name:"Pretty Hair Claws", category:"Jewellery", subcategory:"Hair Accessories", image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600"},
    {id:14, name:"Stylish Anklets", category:"Jewellery", subcategory:"Anklets", image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"},

    // BEAUTY AND MAKEUP

    {id:15, name:"Waterproof Mascara", category:"Beauty", subcategory:"Eye Makeup", image:"https://images.unsplash.com/photo-1631214540242-6b6f1f1e7f3d?w=600"},
    {id:16, name:"Liquid Eyeliner", category:"Beauty", subcategory:"Eye Makeup", image:"https://images.unsplash.com/photo-1512207846876-bb54ef5056fe?w=600"},
    {id:17, name:"Eyeshadow Palette", category:"Beauty", subcategory:"Eye Makeup", image:"https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600"},
    {id:18, name:"Beautiful Lipsticks", category:"Beauty", subcategory:"Lip Products", image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600"},
    {id:19, name:"Lip Gloss Collection", category:"Beauty", subcategory:"Lip Products", image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"},
    {id:20, name:"Lip Balm", category:"Beauty", subcategory:"Lip Products", image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600"},
    {id:21, name:"Makeup Foundation", category:"Beauty", subcategory:"Face Makeup", image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"},
    {id:22, name:"Blush Palette", category:"Beauty", subcategory:"Face Makeup", image:"https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=600"},
    {id:23, name:"Beauty Blender Set", category:"Beauty", subcategory:"Makeup Tools", image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600"},
    {id:24, name:"Makeup Brush Set", category:"Beauty", subcategory:"Makeup Tools", image:"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600"},
    {id:25, name:"Nail Polish Set", category:"Beauty", subcategory:"Nail Care", image:"https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600"},
    {id:26, name:"Nail Art Accessories", category:"Beauty", subcategory:"Nail Care", image:"https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600"},

    // HOUSEHOLD

    {id:27, name:"Storage Basket", category:"Household", subcategory:"Storage", image:"https://images.unsplash.com/photo-1593085260707-5377ba37f868?w=600"},
    {id:28, name:"Storage Boxes", category:"Household", subcategory:"Storage", image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"},
    {id:29, name:"Laundry Basket", category:"Household", subcategory:"Organisers", image:"https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600"},
    {id:30, name:"Multipurpose Organiser", category:"Household", subcategory:"Organisers", image:"https://images.unsplash.com/photo-1618220179428-22790b461013?w=600"},
    {id:31, name:"Household Essentials", category:"Household", subcategory:"Daily Essentials", image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600"},

    // CLEANING

    {id:32, name:"Cleaning Brush Set", category:"Cleaning", subcategory:"Brushes", image:"https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600"},
    {id:33, name:"Cleaning Tools", category:"Cleaning", subcategory:"Tools", image:"https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600"},
    {id:34, name:"Kitchen Cleaning Tools", category:"Cleaning", subcategory:"Kitchen Cleaning", image:"https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600"},
    {id:35, name:"Cleaning Cloth Set", category:"Cleaning", subcategory:"Tools", image:"https://images.unsplash.com/photo-1585421514738-01798e348b17?w=600"},

    // GIFTS AND TOYS

    {id:36, name:"Beautiful Gift Box", category:"Gifts", subcategory:"Gift Sets", image:"https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600"},
    {id:37, name:"Cute Teddy Bear", category:"Gifts", subcategory:"Toys", image:"https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600"},
    {id:38, name:"Gift Wrapping Set", category:"Gifts", subcategory:"Gift Wrapping", image:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600"},
    {id:39, name:"Decorative Gift Items", category:"Gifts", subcategory:"Gift Sets", image:"https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600"},
    {id:40, name:"Cute Soft Toys", category:"Gifts", subcategory:"Toys", image:"https://images.unsplash.com/photo-1562040506-a9b32cb51b94?w=600"},

    // HOME DECOR

    {id:41, name:"Decorative Vase", category:"Decor", subcategory:"Vases", image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600"},
    {id:42, name:"Artificial Flowers", category:"Decor", subcategory:"Flowers", image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"},
    {id:43, name:"Wall Decoration", category:"Decor", subcategory:"Wall Decor", image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600"},
    {id:44, name:"Decorative Candles", category:"Decor", subcategory:"Candles", image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600"},

    // KITCHEN

    {id:45, name:"Kitchen Utensils", category:"Kitchen", subcategory:"Utensils", image:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600"},
    {id:46, name:"Serving Bowls", category:"Kitchen", subcategory:"Crockery", image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600"},
    {id:47, name:"Kitchen Storage Jars", category:"Kitchen", subcategory:"Storage", image:"https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600"},
    {id:48, name:"Dining Accessories", category:"Kitchen", subcategory:"Dining", image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600"},
    {id:49, name:"Kitchen Organisers", category:"Kitchen", subcategory:"Storage", image:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600"},

    // STATIONERY

    {id:50, name:"Cute Notebook Set", category:"Stationery", subcategory:"Notebooks", image:"https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600"},
    {id:51, name:"Colourful Pens", category:"Stationery", subcategory:"Pens", image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600"},
    {id:52, name:"Art Supplies", category:"Stationery", subcategory:"Art Supplies", image:"https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600"},
    {id:53, name:"Cute Sticky Notes", category:"Stationery", subcategory:"Notes", image:"https://images.unsplash.com/photo-1517842645767-c639042777db?w=600"}

];


// =============================================
// 3. WEBSITE ELEMENTS
// =============================================

let cart = [];

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const subcategoryFilter = document.getElementById("subcategory-filter");
const emptyMessage = document.getElementById("empty-message");


// =============================================
// 4. DISPLAY PRODUCTS
// =============================================

function displayProducts(list) {

    productGrid.innerHTML = "";

    emptyMessage.hidden = list.length > 0;

    list.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/600x400/fce5ef/874b83?text=Lovely+Finds'"
                >
                <span class="product-tag">${product.subcategory}</span>
            </div>

            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>

                <div class="product-bottom">
                    <span class="product-price">Price on request</span>
                    <button class="add-button" onclick="addToCart(${product.id})">
                        + Add
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);

    });

}


// =============================================
// 5. UPDATE SUBCATEGORY OPTIONS
// =============================================

function updateSubcategories() {

    const selectedCategory = categoryFilter.value;

    const previousSubcategory = subcategoryFilter.value;

    subcategoryFilter.innerHTML = '<option value="All">All Products</option>';

    if (selectedCategory === "All") {
        return;
    }

    const subcategories = [
        ...new Set(
            products
                .filter(product => product.category === selectedCategory)
                .map(product => product.subcategory)
        )
    ];

    subcategories.forEach(subcategory => {

        const option = document.createElement("option");

        option.value = subcategory;

        option.textContent = subcategory;

        subcategoryFilter.appendChild(option);

    });

    if (subcategories.includes(previousSubcategory)) {
        subcategoryFilter.value = previousSubcategory;
    }

}


// =============================================
// 6. SEARCH AND FILTER SYSTEM
// =============================================

function applyFilters() {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const selectedSubcategory = subcategoryFilter.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText) ||
            product.subcategory.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSubcategory =
            selectedSubcategory === "All" ||
            product.subcategory === selectedSubcategory;

        return matchesSearch && matchesCategory && matchesSubcategory;

    });

    displayProducts(filteredProducts);

}


// =============================================
// 7. CATEGORY AND SUBCATEGORY EVENTS
// =============================================

searchInput.addEventListener("input", applyFilters);

categoryFilter.addEventListener("change", () => {

    updateSubcategories();

    applyFilters();

});

subcategoryFilter.addEventListener("change", applyFilters);


// =============================================
// 8. CATEGORY BUTTONS
// =============================================

function filterProducts(category) {

    categoryFilter.value = category;

    searchInput.value = "";

    updateSubcategories();

    subcategoryFilter.value = "All";

    applyFilters();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// =============================================
// 9. SHOW ALL PRODUCTS
// =============================================

function showAllProducts() {

    searchInput.value = "";

    categoryFilter.value = "All";

    updateSubcategories();

    subcategoryFilter.value = "All";

    displayProducts(products);

}


// =============================================
// 10. SHOPPING CART
// =============================================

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

    const button = document.querySelector(".cart-button");

    button.classList.add("cart-bounce");

    setTimeout(() => {
        button.classList.remove("cart-bounce");
    }, 350);

}


// =============================================
// 11. UPDATE CART
// =============================================

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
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
            <img
                src="${item.image}"
                alt="${item.name}"
                onerror="this.onerror=null;this.src='https://placehold.co/100x100/fce5ef/874b83?text=Item'"
            >

            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <small>Price on request</small>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>

                </div>
            </div>

            <button class="remove-item" onclick="removeFromCart(${item.id})">
                Remove
            </button>
        `;

        cartItems.appendChild(cartItem);

    });

    cartTotal.textContent = "Price on request";

}


// =============================================
// 12. QUANTITY CONTROLS
// =============================================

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


// =============================================
// 13. REMOVE PRODUCTS
// =============================================

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    updateCart();

}


// =============================================
// 14. OPEN AND CLOSE CART
// =============================================

function toggleCart() {

    document.getElementById("cart-panel").classList.add("active");

    document.getElementById("cart-overlay").classList.add("active");

    document.body.style.overflow = "hidden";

}

function closeCart() {

    document.getElementById("cart-panel").classList.remove("active");

    document.getElementById("cart-overlay").classList.remove("active");

    document.body.style.overflow = "";

}


// =============================================
// 15. MOBILE NAVIGATION
// =============================================

function toggleMenu() {

    document.getElementById("navbar").classList.toggle("active");

}

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navbar").classList.remove("active");

    });

});


// =============================================
// 16. WHATSAPP ORDER
// =============================================

function orderOnWhatsApp() {

    if (cart.length === 0) {

        alert("Your shopping bag is empty! Add some lovely finds first 💗");

        return;

    }

    const orderDetails = cart.map(item => {

        return `${item.name} (${item.subcategory}) x ${item.quantity}`;

    }).join("\n");

    const message = `Hello Once Upon a Time! 💗

I would like to enquire about these products:

${orderDetails}

Please share the prices and availability.

Thank you!`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

}


// =============================================
// 17. CONTACT BUTTON
// =============================================

document.getElementById("contact-whatsapp").href =
    `https://wa.me/${whatsappNumber}`;


// =============================================
// 18. ESCAPE KEY SUPPORT
// =============================================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeCart();

        document.getElementById("navbar").classList.remove("active");

    }

});


// =============================================
// 19. INITIALISE WEBSITE
// =============================================

updateSubcategories();

displayProducts(products);

updateCart();

