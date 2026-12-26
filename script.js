
const categories = [
    ["all", "✨", "Barchasi"],
    ["pc", "🖥️", "Kompyuter"],
    ["monitor", "🖥️", "Monitor"],
    ["keyboard", "⌨️", "Klaviatura"],
    ["mouse", "🖱️", "Sichqoncha"],
    ["headset", "🎧", "Quloqchin"],
    ["chair", "💺", "Kreslo"],
    ["desk", "🪑", "Stol"],
    ["accessory", "🎮", "Aksessuar"]
];

const names = [
    ["Gaming PC RTX 4070", 14500000, "pc", "photo-1587202372775-e229f172b9d7"],
    ["Gaming PC RGB", 12000000, "pc", "photo-1593640408182-31c70c8268f5"],
    ["Gaming PC Pro", 18500000, "pc", "photo-1587202372616-b43abea06c2a"],
    ["Gaming PC Ultra", 22000000, "pc", "photo-1591488320449-011701bb6704"],
    ["Ultra Gaming Monitor", 3500000, "monitor", "photo-1527443224154-c4a3942d3acf"],
    ["Curved Monitor", 4200000, "monitor", "photo-1527219525722-f9767a7f2884"],
    ["4K Gaming Monitor", 6500000, "monitor", "photo-1593640408182-31c70c8268f5"],
    ["Wide Monitor", 5500000, "monitor", "photo-1527443224154-c4a3942d3acf"],
    ["RGB Mechanical Keyboard", 850000, "keyboard", "photo-1595225476474-87563907a212"],
    ["Gaming Keyboard Pro", 650000, "keyboard", "photo-1587829741301-dc798b83add3"],
    ["Mini Keyboard", 550000, "keyboard", "photo-1541140532154-b024d705b90a"],
    ["Wireless Keyboard", 950000, "keyboard", "photo-1587829741301-dc798b83add3"],
    ["Wireless Gaming Mouse", 450000, "mouse", "photo-1527814050087-3793815479db"],
    ["RGB Gaming Mouse", 350000, "mouse", "photo-1615663245857-ac93bb7c39e7"],
    ["Pro Mouse", 600000, "mouse", "photo-1527814050087-3793815479db"],
    ["Lightweight Mouse", 500000, "mouse", "photo-1615663245857-ac93bb7c39e7"],
    ["Gaming Headset", 750000, "headset", "photo-1599669454699-248893623440"],
    ["Pro Gaming Headset", 950000, "headset", "photo-1505740420928-5e560c06d30e"],
    ["Wireless Headset", 1100000, "headset", "photo-1546435770-a3e426bf472b"],
    ["Studio Headset", 1250000, "headset", "photo-1599669454699-248893623440"],
    ["Gaming Chair Black", 2200000, "chair", "photo-1598300056393-4aac492f4344"],
    ["Pro Gaming Chair", 2800000, "chair", "photo-1580480055273-228ff5388ef8"],
    ["Comfort Gaming Chair", 1900000, "chair", "photo-1598300056393-4aac492f4344"],
    ["RGB Gaming Chair", 3200000, "chair", "photo-1580480055273-228ff5388ef8"],
    ["Gaming Desk", 1800000, "desk", "photo-1496181133206-80ce9b88a853"],
    ["Pro Gaming Desk", 2500000, "desk", "photo-1497366754035-f200968a6e72"],
    ["RGB Desk", 2900000, "desk", "photo-1497366811353-6870744d04b2"],
    ["Compact Desk", 1500000, "desk", "photo-1497366754035-f200968a6e72"],
    ["Gaming Mouse Pad", 180000, "accessory", "photo-1615663245857-ac93bb7c39e7"],
    ["RGB Mouse Pad", 250000, "accessory", "photo-1527814050087-3793815479db"],
    ["Headphone Stand", 200000, "accessory", "photo-1599669454699-248893623440"],
    ["Webcam HD", 550000, "accessory", "photo-1587826080692-f439cd0b70da"],
    ["USB Hub", 180000, "accessory", "photo-1527443224154-c4a3942d3acf"],
    ["Microphone", 750000, "accessory", "photo-1590602847861-f357a9332bbc"],
    ["Gaming Controller", 650000, "accessory", "photo-1600080972464-8e5f35f63d08"],
    ["LED Light", 300000, "accessory", "photo-1507473885765-e6ed057f782c"],
    ["Laptop Stand", 350000, "accessory", "photo-1527443224154-c4a3942d3acf"],
    ["Cable Organizer", 90000, "accessory", "photo-1498050108023-c5249f4df085"]
];

const products = names.map((item, index) => ({
    id: index + 1,
    name: item[0],
    price: item[1],
    category: item[2],
    image: `https://images.unsplash.com/${item[3]}?auto=format&fit=crop&w=700&q=80`
}));

let cart = JSON.parse(localStorage.getItem("nexusCart") || "[]");
let favorites = JSON.parse(localStorage.getItem("nexusFavorites") || "[]");
let activeCategory = "all";

const $ = id => document.getElementById(id);

function money(value) {
    return value.toLocaleString("uz-UZ") + " so'm";
}

function saveData() {
    localStorage.setItem("nexusCart", JSON.stringify(cart));
    localStorage.setItem("nexusFavorites", JSON.stringify(favorites));
}

function renderCategories() {
    $("categories").innerHTML = categories.map(category => `
        <button data-category="${category[0]}"
            class="category-btn ${activeCategory === category[0] ? "active" : ""}
            bg-[#17171c] border border-white/10 rounded-xl p-5 hover:border-[#a3ff12]">
            <span class="text-2xl block mb-2">${category[1]}</span>
            <span class="font-bold">${category[2]}</span>
        </button>
    `).join("");
}

function renderProducts() {
    const search = $("searchInput").value.toLowerCase();
    const sort = $("sortSelect").value;

    let list = products.filter(product =>
        (activeCategory === "all" || product.category === activeCategory) &&
        product.name.toLowerCase().includes(search)
    );

    if (sort === "cheap") list.sort((a, b) => a.price - b.price);
    if (sort === "expensive") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    $("emptyState").classList.toggle("hidden", list.length > 0);

    $("productsGrid").innerHTML = list.map(product => `
        <article class="product-card bg-[#17171c] border border-white/10 rounded-2xl overflow-hidden">
            <div class="relative">
                <img src="${product.image}" alt="${product.name}"
                    class="w-full h-48 object-cover"
                    onerror="this.src='https://placehold.co/600x400/17171c/a3ff12?text=NEXUS+GEAR'">
                <button data-favorite="${product.id}"
                    class="absolute top-3 right-3 bg-black/70 rounded-full w-10 h-10 text-xl">
                    ${favorites.includes(product.id) ? "❤️" : "🤍"}
                </button>
            </div>
            <div class="p-5">
                <p class="text-xs text-gray-400 uppercase mb-2">${product.category}</p>
                <h3 class="font-bold text-lg mb-3">${product.name}</h3>
                <p class="text-[#a3ff12] font-black text-xl mb-4">${money(product.price)}</p>
                <div class="grid grid-cols-2 gap-2">
                    <button data-detail="${product.id}"
                        class="border border-white/20 py-3 rounded-xl text-sm">Batafsil</button>
                    <button data-add="${product.id}"
                        class="bg-[#a3ff12] text-black font-bold py-3 rounded-xl text-sm">+ Savat</button>
                </div>
            </div>
        </article>
    `).join("");
}

function updateCart() {
    $("cartCount").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (!cart.length) {
        $("cartItems").innerHTML = '<p class="text-gray-400">Savatingiz bo‘sh.</p>';
    } else {
        $("cartItems").innerHTML = cart.map(item => `
            <div class="flex justify-between items-center gap-3 border-b border-white/10 py-4">
                <div>
                    <p class="font-bold">${item.name}</p>
                    <p class="text-[#a3ff12]">${money(item.price)}</p>
                    <div class="flex items-center gap-3 mt-2">
                        <button data-minus="${item.id}" class="bg-white/10 px-3 py-1 rounded">−</button>
                        <span>${item.quantity}</span>
                        <button data-plus="${item.id}" class="bg-white/10 px-3 py-1 rounded">+</button>
                    </div>
                </div>
                <button data-remove="${item.id}" class="text-red-400">O‘chirish</button>
            </div>
        `).join("");
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    $("cartTotal").textContent = money(total);
    saveData();
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const found = cart.find(p => p.id === id);

    if (found) found.quantity++;
    else cart.push({ ...product, quantity: 1 });

    updateCart();
}

function openModal(id) {
    $(id).classList.remove("hidden");
}

function closeModal(id) {
    $(id).classList.add("hidden");
}

$("categories").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    activeCategory = button.dataset.category;
    renderCategories();
    renderProducts();
});

$("productsGrid").addEventListener("click", event => {
    const add = event.target.closest("[data-add]");
    const favorite = event.target.closest("[data-favorite]");
    const detail = event.target.closest("[data-detail]");

    if (add) addToCart(Number(add.dataset.add));

    if (favorite) {
        const id = Number(favorite.dataset.favorite);
        favorites = favorites.includes(id)
            ? favorites.filter(item => item !== id)
            : [...favorites, id];

        saveData();
        renderProducts();
    }

    if (detail) {
        const product = products.find(p => p.id === Number(detail.dataset.detail));

        $("detailContent").innerHTML = `
            <img src="${product.image}" class="w-full h-56 object-cover rounded-xl mb-5" alt="${product.name}">
            <h2 class="text-2xl font-black mb-3">${product.name}</h2>
            <p class="text-[#a3ff12] text-xl font-bold mb-5">${money(product.price)}</p>
            <p class="text-gray-400 mb-5">NEXUS GEAR gaming jihozlari to‘plamidan.</p>
            <button data-detail-add="${product.id}" class="w-full bg-[#a3ff12] text-black font-bold py-3 rounded-xl">Savatga qo‘shish</button>
        `;

        openModal("detailModal");
    }
});

$("detailContent").addEventListener("click", event => {
    const button = event.target.closest("[data-detail-add]");
    if (!button) return;

    addToCart(Number(button.dataset.detailAdd));
    closeModal("detailModal");
});

$("cartItems").addEventListener("click", event => {
    const plus = event.target.closest("[data-plus]");
    const minus = event.target.closest("[data-minus]");
    const remove = event.target.closest("[data-remove]");

    if (plus) {
        const item = cart.find(p => p.id === Number(plus.dataset.plus));
        item.quantity++;
    }

    if (minus) {
        const item = cart.find(p => p.id === Number(minus.dataset.minus));
        item.quantity--;
        if (item.quantity <= 0) cart = cart.filter(p => p.id !== item.id);
    }

    if (remove) {
        cart = cart.filter(p => p.id !== Number(remove.dataset.remove));
    }

    updateCart();
});

$("searchInput").addEventListener("input", renderProducts);
$("sortSelect").addEventListener("change", renderProducts);

$("cartBtn").addEventListener("click", () => openModal("cartModal"));
$("profileBtn").addEventListener("click", () => openModal("profileModal"));

document.querySelectorAll(".closeModal").forEach(button => {
    button.addEventListener("click", () => closeModal(button.dataset.modal));
});

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal(modal.id);
    });
});

$("themeBtn").addEventListener("click", function() {
    document.body.classList.toggle("light");
    this.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
});

$("profileForm").addEventListener("submit", event => {
    event.preventDefault();

    localStorage.setItem("nexusUser", JSON.stringify({
        name: $("userName").value,
        email: $("userEmail").value
    }));

    $("profileMessage").textContent = "Profil saqlandi!";
});

$("checkoutBtn").addEventListener("click", () => {
    if (!cart.length) {
        alert("Avval savatga mahsulot qo‘shing!");
        return;
    }

    openModal("orderModal");
});

$("orderForm").addEventListener("submit", event => {
    event.preventDefault();

    const order = {
        name: $("orderName").value,
        phone: $("orderPhone").value,
        address: $("orderAddress").value,
        products: cart,
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
        date: new Date().toLocaleString()
    };

    const history = JSON.parse(localStorage.getItem("nexusOrders") || "[]");
    history.push(order);
    localStorage.setItem("nexusOrders", JSON.stringify(history));

    cart = [];
    updateCart();

    $("orderMessage").textContent = "Buyurtmangiz demo tarzida qabul qilindi!";
    $("orderForm").reset();

    setTimeout(() => {
        closeModal("orderModal");
        closeModal("cartModal");
        $("orderMessage").textContent = "";
    }, 1800);
});

const savedUser = JSON.parse(localStorage.getItem("nexusUser") || "null");

if (savedUser) {
    $("userName").value = savedUser.name;
    $("userEmail").value = savedUser.email;
}

renderCategories();
renderProducts();
updateCart();
