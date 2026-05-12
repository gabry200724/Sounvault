// Versione anteprima senza PHP/XAMPP.
// Qui puoi personalizzare i tuoi CD e vinili:
const albums = [
    {
        id: 1,
        artist: "The Weeknd",
        title: "After Hours",
        format: "CD",
        genre: "Pop",
        condition: "Come nuovo",
        price: 14.90,
        image: "assets/img/after-hours.jpg",
        sellerId: 1,
        seller: "MarcoVinyl",
        rating: 4.9
    },
    {
        id: 2,
        artist: "David Bowie",
        title: "Heroes",
        format: "Vinile",
        genre: "Rock",
        condition: "Ottime condizioni",
        price: 29.90,
        image: "assets/img/heroes.jpg",
        sellerId: 2,
        seller: "VintageSound",
        rating: 4.7
    },
    {
        id: 3,
        artist: "Nas",
        title: "Illmatic",
        format: "Vinile",
        genre: "Rap",
        condition: "Usato buono",
        price: 26.50,
        image: "assets/img/illmatic.jpg",
        sellerId: 3,
        seller: "HipHopStore",
        rating: 4.8
    },
    {
        id: 4,
        artist: "Travis Scott",
        title: "Astroworld",
        format: "CD",
        genre: "Trap",
        condition: "Come nuovo",
        price: 16.90,
        image: "assets/img/astroworld.jpg",
        sellerId: 4,
        seller: "TrapCollector",
        rating: 4.6
    },
    {
        id: 5,
        artist: "Michael Jackson",
        title: "Thriller",
        format: "Vinile",
        genre: "Pop",
        condition: "Ottime condizioni",
        price: 34.90,
        image: "assets/img/thriller.jpg",
        sellerId: 5,
        seller: "DiscoMania",
        rating: 5.0
    },
    {
        id: 6,
        artist: "Frank Ocean",
        title: "Blonde",
        format: "CD",
        genre: "Pop",
        condition: "Usato buono",
        price: 18.00,
        image: "assets/img/blonde.jpg",
        sellerId: 6,
        seller: "WaveRecords",
        rating: 4.5
    },
    {
        id: 7,
        artist: "Nirvana",
        title: "Nevermind",
        format: "Vinile",
        genre: "Rock",
        condition: "Usato discreto",
        price: 22.90,
        image: "assets/img/never-mind.jpg",
        sellerId: 7,
        seller: "RockCorner",
        rating: 4.4
    },
    {
        id: 8,
        artist: "Marracash",
        title: "Persona",
        format: "CD",
        genre: "Rap",
        condition: "Come nuovo",
        price: 13.90,
        image: "assets/img/persona.jpg",
        sellerId: 8,
        seller: "MilanoRecords",
        rating: 4.9
    }
];


const sellers = [
    {
        id: 1,
        name: "MarcoVinyl",
        rating: 4.9,
        sales: 32,
        avatar: "🎧",
        bio: "Venditore affidabile specializzato in pop e CD in ottime condizioni.",
        reviews: [
            {stars: 5, author: "Luca", comment: "Spedizione velocissima e disco perfetto."},
            {stars: 5, author: "Giulia", comment: "Molto gentile, tutto come descritto."},
            {stars: 4, author: "Alessio", comment: "Buona comunicazione e ottimo imballaggio."}
        ]
    },
    {
        id: 2,
        name: "VintageSound",
        rating: 4.7,
        sales: 21,
        avatar: "💿",
        bio: "Collezionista di vinili rock e ristampe vintage.",
        reviews: [
            {stars: 5, author: "Sara", comment: "Vinile tenuto benissimo, venditore top."},
            {stars: 4, author: "Marco", comment: "Ottima esperienza, consigliato."}
        ]
    },
    {
        id: 3,
        name: "HipHopStore",
        rating: 4.8,
        sales: 18,
        avatar: "🔥",
        bio: "Specializzato in rap classico e pezzi da collezione.",
        reviews: [
            {stars: 5, author: "Nico", comment: "Illmatic arrivato in condizioni ottime."},
            {stars: 5, author: "Fra", comment: "Venditore serio, perfetto."}
        ]
    },
    {
        id: 4,
        name: "TrapCollector",
        rating: 4.6,
        sales: 14,
        avatar: "🚀",
        bio: "CD e merch trap, pezzi moderni e sempre ricercati.",
        reviews: [
            {stars: 5, author: "Mati", comment: "Astroworld bellissimo, tutto perfetto."},
            {stars: 4, author: "Dani", comment: "Spedizione un po' lenta ma prodotto ottimo."}
        ]
    },
    {
        id: 5,
        name: "DiscoMania",
        rating: 5.0,
        sales: 40,
        avatar: "⭐",
        bio: "Vinili pop e dischi iconici in stato eccellente.",
        reviews: [
            {stars: 5, author: "Anna", comment: "Thriller stupendo, venditore eccezionale."},
            {stars: 5, author: "Teo", comment: "Tutto perfetto, super consigliato."}
        ]
    },
    {
        id: 6,
        name: "WaveRecords",
        rating: 4.5,
        sales: 12,
        avatar: "🌊",
        bio: "Dischi pop/R&B con attenzione ai dettagli.",
        reviews: [
            {stars: 4, author: "Vale", comment: "Album come da descrizione."},
            {stars: 5, author: "Gio", comment: "Ottimo venditore e buon prezzo."}
        ]
    },
    {
        id: 7,
        name: "RockCorner",
        rating: 4.4,
        sales: 17,
        avatar: "🎸",
        bio: "Negozio per appassionati rock e grunge.",
        reviews: [
            {stars: 4, author: "Ste", comment: "Nevermind arrivato bene, consigliato."},
            {stars: 4, author: "Marta", comment: "Buon venditore, esperienza positiva."}
        ]
    },
    {
        id: 8,
        name: "MilanoRecords",
        rating: 4.9,
        sales: 28,
        avatar: "🎤",
        bio: "Rap italiano, CD e edizioni speciali.",
        reviews: [
            {stars: 5, author: "Riky", comment: "Persona in condizioni perfette."},
            {stars: 5, author: "Simo", comment: "Venditore precisissimo e veloce."}
        ]
    }
];

function getSellerById(id) {
    return sellers.find(seller => seller.id === id);
}


function euro(value) {
    return "€" + value.toFixed(2).replace(".", ",");
}

function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function showToast(message, type = "success") {
    let toast = document.getElementById("siteToast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "siteToast";
        document.body.appendChild(toast);
    }

    toast.className = "site-toast " + type;
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2300);
}

function updateCartCount() {
    const count = document.getElementById("cartCount");
    const cart = getData("cart");

    if (count) {
        count.textContent = cart.length;
    }
}

function renderAlbums() {
    const grid = document.getElementById("albumGrid");
    if (!grid) return;

    const search = document.getElementById("search").value.toLowerCase();
    const genre = document.getElementById("genre").value;
    const format = document.getElementById("format").value;
    const conditionInput = document.getElementById("condition");
    const condition = conditionInput ? conditionInput.value : "";
    const maxPrice = document.getElementById("maxPrice").value;

    const filtered = albums.filter(album => {
        const matchesSearch =
            album.artist.toLowerCase().includes(search) ||
            album.title.toLowerCase().includes(search);

        const matchesGenre = genre === "" || album.genre === genre;
        const matchesFormat = format === "" || album.format === format;
        const matchesCondition = condition === "" || album.condition === condition;
        const matchesPrice = maxPrice === "" || album.price <= Number(maxPrice);

        return matchesSearch && matchesGenre && matchesFormat && matchesCondition && matchesPrice;
    });

    if (filtered.length === 0) {
        grid.innerHTML = "<p>Nessun album trovato.</p>";
        return;
    }

    grid.innerHTML = filtered.map(album => `
        <article class="card">
            <!-- FOTO ALBUM: cambia image dentro assets/js/script.js oppure sostituisci il file in assets/img/ -->
            <img src="${album.image}" alt="${album.title}">
            <div class="card-body">
                <div class="card-top">
                    <span class="tag">${album.format}</span>
                    <span class="price">${euro(album.price)}</span>
                </div>

                <!-- PERSONALIZZA QUI: artista e titolo dentro assets/js/script.js -->
                <h3><a class="album-link" href="album.html?id=${album.id}">${album.title}</a></h3>
                <p class="artist">${album.artist}</p>

                <p class="meta">${album.genre} · ${album.condition}</p>
                <p class="seller">Venditore: <a class="seller-link" href="seller.html?id=${album.sellerId}">${album.seller}</a> ⭐ ${album.rating}</p>

                <div class="actions">
                    <button class="btn small ghost" onclick="addFavorite(${album.id})">♡ Preferiti</button>
                    <button class="btn small primary" onclick="addCart(${album.id})">Aggiungi</button>
                </div>
            </div>
        </article>
    `).join("");
}

function addCart(id) {
    const album = albums.find(item => item.id === id);
    const cart = getData("cart");

    cart.push({
        id: album.id,
        title: album.title,
        price: album.price
    });

    saveData("cart", cart);
    updateCartCount();
    showToast("Album aggiunto al carrello!");
}

function addFavorite(id) {
    const favorites = getData("favorites");

    if (!favorites.includes(id)) {
        favorites.push(id);
    }

    saveData("favorites", favorites);
    showToast("Album salvato nei preferiti!");
}

function renderCart() {
    const container = document.getElementById("cartItems");
    const totalText = document.getElementById("cartTotal");
    const checkoutButton = document.getElementById("checkoutButton");

    if (!container) return;

    const cart = getData("cart");
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-row">
                <strong>Il carrello è vuoto.</strong>
                <p>Torna alla home e aggiungi un CD o un vinile.</p>
            </div>
        `;

        if (checkoutButton) {
            checkoutButton.classList.add("warning-link");
            checkoutButton.textContent = "Vai al checkout";
        }
    } else {
        container.innerHTML = cart.map((item, index) => {
            total += item.price;

            return `
                <div class="cart-row">
                    <strong>${item.title}</strong>
                    <p>${euro(item.price)}</p>
                    <button class="btn small ghost" onclick="removeCartItem(${index})">Rimuovi</button>
                </div>
            `;
        }).join("");

        if (checkoutButton) {
            checkoutButton.classList.remove("warning-link");
            checkoutButton.textContent = "Procedi all’ordine";
        }
    }

    totalText.textContent = "Totale: " + euro(total);
}

function removeCartItem(index) {
    const cart = getData("cart");
    cart.splice(index, 1);
    saveData("cart", cart);
    renderCart();
    updateCartCount();
}

function checkoutDemo() {
    showToast("Ordine creato! Stato: in corso");
    localStorage.removeItem("cart");
    renderCart();
    updateCartCount();
}

function renderFavorites() {
    const container = document.getElementById("favoriteItems");
    if (!container) return;

    const favoriteIds = getData("favorites");
    const favoriteAlbums = albums.filter(album => favoriteIds.includes(album.id));

    if (favoriteAlbums.length === 0) {
        container.innerHTML = `
            <div class="order-box">
                <strong>Nessun preferito salvato.</strong>
                <p>Vai alla home e clicca “Preferiti” su un album.</p>
                <a class="btn primary" href="index.html">Sfoglia album</a>
            </div>
        `;
        return;
    }

    container.innerHTML = favoriteAlbums.map(album => `
        <a class="favorite-row favorite-clickable" href="album.html?id=${album.id}">
            <img src="${album.image}" alt="${album.title}">
            <div>
                <strong>${album.title}</strong>
                <p>${album.artist} · ${album.format} · ${album.genre} · ${album.condition}</p><p>Venditore: <span class="seller-link-inline">${album.seller}</span></p>
                <p class="price">${euro(album.price)}</p>
                <span class="btn small primary">Vedi dettaglio</span>
            </div>
        </a>
    `).join("");
}

function fakeSell(event) {
    event.preventDefault();

    const title = document.getElementById("sellTitle").value;
    const artist = document.getElementById("sellArtist").value;

    showToast("Album '" + title + "' di " + artist + " pronto per la pubblicazione!");
}

document.querySelectorAll("#search, #genre, #format, #condition, #maxPrice").forEach(input => {
    input.addEventListener("input", renderAlbums);
});

updateCartCount();
renderAlbums();
renderCart();
renderFavorites();



function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser")) || null;
}

function setCurrentUser(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    updateAccountNav();
}

function updateAccountNav() {
    const link = document.getElementById("accountNav");
    const user = getCurrentUser();

    if (link && user) {
        link.textContent = user.name;
        link.href = "profile.html";
    } else if (link) {
        link.textContent = "Account";
        link.href = "account.html";
    }
}

function registerUser(event) {
    event.preventDefault();

    const form = event.target;
    const users = getData("users");
    const email = form.email.value.trim().toLowerCase();

    const exists = users.some(user => user.email === email);

    if (exists) {
        showToast("Esiste già un account con questa email.", "error");
        return;
    }

    const user = {
        id: Date.now(),
        name: form.name.value.trim(),
        email: email,
        password: form.password.value,
        createdAt: new Date().toLocaleString("it-IT")
    };

    users.push(user);
    saveData("users", users);
    setCurrentUser(user);

    showToast("Account creato con successo!");
    renderCurrentUserBox();

    setTimeout(() => {
        window.location.href = "profile.html";
    }, 900);
}

function loginUser(event) {
    event.preventDefault();

    const form = event.target;
    const users = getData("users");
    const email = form.email.value.trim().toLowerCase();
    const password = form.password.value;

    const user = users.find(item => item.email === email && item.password === password);

    if (!user) {
        showToast("Email o password non corretti.", "error");
        return;
    }

    setCurrentUser(user);
    showToast("Accesso effettuato!");
    renderCurrentUserBox();

    setTimeout(() => {
        window.location.href = "profile.html";
    }, 900);
}

function logoutUser() {
    localStorage.removeItem("currentUser");
    updateAccountNav();
    showToast("Logout effettuato.");
    renderCurrentUserBox();
}

function renderCurrentUserBox() {
    const box = document.getElementById("currentUserBox");
    if (!box) return;

    const user = getCurrentUser();

    if (!user) {
        box.innerHTML = "<p>Non hai effettuato l’accesso.</p>";
        return;
    }

    box.innerHTML = `
        <p><strong>Nome:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
    `;
}

function renderCheckoutUserNotice() {
    const box = document.getElementById("checkoutUserNotice");
    const form = document.getElementById("checkoutForm");
    if (!box || !form) return;

    const user = getCurrentUser();

    if (!user) {
        box.innerHTML = `
            <div class="notice-box">
                <strong>Non hai ancora un account.</strong>
                <p>Puoi continuare lo stesso, oppure <a href="account.html">creare un account</a> per ritrovare più facilmente i tuoi ordini.</p>
            </div>
        `;
        return;
    }

    box.innerHTML = `
        <div class="notice-box success-light">
            Ordine collegato all’account: <strong>${user.name}</strong>
        </div>
    `;

    form.customerName.value = user.name;
    form.email.value = user.email;
}


function getShippingPrice() {
    const selected = document.querySelector("input[name='shipping']:checked");
    if (!selected) return 0;
    return Number(selected.dataset.price || 0);
}

function renderCheckoutSummary() {
    const container = document.getElementById("checkoutSummary");
    const totalText = document.getElementById("checkoutTotal");
    if (!container || !totalText) return;

    const cart = getData("cart");
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-row">
                <strong>Il carrello è vuoto.</strong>
                <p>Torna alla home e aggiungi un album prima di confermare l’ordine.</p>
            </div>
        `;
        totalText.textContent = "Totale: €0,00";
        return;
    }

    container.innerHTML = cart.map(item => {
        total += item.price;
        return `
            <div class="cart-row">
                <strong>${item.title}</strong>
                <p>${euro(item.price)}</p>
            </div>
        `;
    }).join("");

    const shipping = getShippingPrice();
    totalText.textContent = "Totale: " + euro(total + shipping);
}

function createRealPreviewOrder(event) {
    event.preventDefault();

    const cart = getData("cart");
    const form = document.getElementById("checkoutForm");

    if (!form) return;

    if (cart.length === 0) {
        showToast("Prima aggiungi almeno un album al carrello.", "error");
        return;
    }

    const currentUser = getCurrentUser();
    const order = {
        code: "ORD-" + Date.now(),
        status: "in corso",
        userEmail: currentUser ? currentUser.email : form.email.value.trim().toLowerCase(),
        customer: {
            name: form.customerName.value.trim(),
            email: form.email.value.trim().toLowerCase(),
            phone: form.phone.value.trim(),
            address: form.address.value.trim(),
            city: form.city.value.trim(),
            cap: form.cap.value.trim(),
            notes: form.notes.value.trim()
        },
        shipping: form.shipping.value,
        payment: form.payment.value,
        items: cart,
        createdAt: new Date().toLocaleString("it-IT")
    };

    const orders = getData("orders");
    orders.push(order);
    saveData("orders", orders);

    localStorage.removeItem("cart");
    localStorage.setItem("lastSuccessOrderCode", order.code);
    updateCartCount();

    window.location.href = "order-confirmation.html?code=" + encodeURIComponent(order.code);
}

function renderOrderConfirmation() {
    const container = document.getElementById("orderConfirmation");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const code = params.get("code") || localStorage.getItem("lastSuccessOrderCode");
    const orders = getData("orders");
    const order = orders.find(item => item.code === code);

    if (!order) {
        container.innerHTML = `
            <div class="success-hero">
                <div class="success-icon error-icon">!</div>
                <h1>Ordine non trovato</h1>
                <p>Torna al carrello e riprova.</p>
            </div>
            <a class="btn primary" href="cart.html">Vai al carrello</a>
        `;
        return;
    }

    container.innerHTML = `
        <div class="success-hero">
            <div class="success-icon">✓</div>
            <h1>Ordine confermato con successo!</h1>
            <p>Il tuo ordine è stato creato. Stato attuale: <strong>${order.status}</strong>.</p>
            <p>Codice ordine: <strong>${order.code}</strong></p>
        </div>

        ${renderTrackingCard(order)}

        <div class="checkout-actions">
            <a class="btn primary" href="tracking.html">Vedi i miei ordini</a>
            <a class="btn ghost" href="profile.html">Vai al profilo</a>
            <a class="btn ghost" href="index.html">Torna alla home</a>
        </div>
    `;

    showToast("Ordine confermato con successo!");
}

function getOrdersForCurrentUser() {
    const user = getCurrentUser();
    const orders = getData("orders");

    if (!user) return [];

    return orders.filter(order => {
        return order.userEmail === user.email || order.customer.email === user.email;
    });
}

function renderMyOrdersPage() {
    const result = document.getElementById("trackingResult");
    const title = document.getElementById("trackingTitle");
    const subtitle = document.getElementById("trackingSubtitle");

    if (!result) return;

    const user = getCurrentUser();

    if (!user) {
        if (title) title.textContent = "I miei ordini";
        if (subtitle) subtitle.textContent = "Accedi o crea un account per vedere automaticamente i tuoi ordini.";
        result.innerHTML = `
            <div class="order-box">
                <strong>Non hai effettuato l’accesso.</strong>
                <p>Per vedere i tuoi ordini devi entrare nel tuo account.</p>
                <a class="btn primary" href="account.html">Vai all’account</a>
            </div>
        `;
        return;
    }

    const orders = getOrdersForCurrentUser().reverse();

    if (title) title.textContent = "I miei ordini";
    if (subtitle) subtitle.textContent = "Qui trovi tutti gli ordini collegati al tuo account e il loro stato.";

    if (orders.length === 0) {
        result.innerHTML = `
            <div class="order-box">
                <strong>Nessun ordine trovato.</strong>
                <p>Aggiungi un album al carrello e completa il checkout.</p>
                <a class="btn primary" href="index.html">Vai agli album</a>
            </div>
        `;
        return;
    }

    result.innerHTML = orders.map(order => renderTrackingCard(order)).join("");
}

function renderProfilePage() {
    const profileBox = document.getElementById("profileBox");
    const ordersBox = document.getElementById("myOrders");

    if (!profileBox || !ordersBox) return;

    const user = getCurrentUser();

    if (!user) {
        profileBox.innerHTML = `
            <div class="avatar">👤</div>
            <div>
                <h1>Non hai effettuato l’accesso</h1>
                <p>Crea un account o accedi per vedere il tuo profilo.</p>
                <a class="btn primary" href="account.html">Vai all’account</a>
            </div>
        `;
        ordersBox.innerHTML = "<p>Accedi per vedere i tuoi ordini.</p>";
        return;
    }

    profileBox.innerHTML = `
        <div class="avatar">👤</div>
        <div>
            <h1>${user.name}</h1>
            <p>Email: ${user.email}</p>
            <p>Account creato: ${user.createdAt}</p>
        </div>
    `;

    const orders = getData("orders").filter(order => {
        return order.userEmail === user.email || order.customer.email === user.email;
    });

    if (orders.length === 0) {
        ordersBox.innerHTML = "<p>Non hai ancora creato ordini.</p>";
        return;
    }

    ordersBox.innerHTML = orders.reverse().map(order => `
        <div class="order-box">
            <span class="order-code">${order.code}</span>
            <p><strong>Stato:</strong> ${order.status}</p>
            <p><strong>Data:</strong> ${order.createdAt}</p>
            <p><strong>Totale prodotti:</strong> ${order.items.length}</p>
            <a class="btn small primary" href="tracking.html?code=${order.code}">Traccia ordine</a>
        </div>
    `).join("");
}

function getStatusStep(status) {
    if (status === "in corso") return 1;
    if (status === "spedito") return 2;
    if (status === "completato") return 3;
    return 1;
}

function renderTrackingCard(order) {
    const itemsTotal = order.items.reduce((sum, item) => sum + item.price, 0);
    const shippingPrice = order.shipping.includes("Corriere") ? 6.90 : 0;
    const step = getStatusStep(order.status);

    return `
        <div class="order-box">
            <span class="order-code">${order.code}</span>
            <h2>Stato ordine: ${order.status}</h2>

            <div class="tracking-steps">
                <div class="step ${step >= 1 ? "active" : ""}">
                    <span>1</span>
                    <p>In corso</p>
                </div>
                <div class="step ${step >= 2 ? "active" : ""}">
                    <span>2</span>
                    <p>Spedito</p>
                </div>
                <div class="step ${step >= 3 ? "active" : ""}">
                    <span>3</span>
                    <p>Completato</p>
                </div>
            </div>

            <h3>Dati spedizione</h3>
            <p><strong>Cliente:</strong> ${order.customer.name}</p>
            <p><strong>Indirizzo:</strong> ${order.customer.address}, ${order.customer.cap} ${order.customer.city}</p>
            <p><strong>Spedizione:</strong> ${order.shipping}</p>
            <p><strong>Pagamento:</strong> ${order.payment}</p>

            <h3>Album</h3>
            ${order.items.map(item => `<p>${item.title} — ${euro(item.price)}</p>`).join("")}

            <h3>Totale: ${euro(itemsTotal + shippingPrice)}</h3>
        </div>
    `;
}

function trackOrder(event) {
    event.preventDefault();

    const code = event.target.code.value.trim();
    const result = document.getElementById("trackingResult");
    const orders = getData("orders");
    const order = orders.find(item => item.code === code);

    if (!order) {
        result.innerHTML = `<div class="order-box"><strong>Ordine non trovato.</strong><p>Controlla il codice e riprova.</p></div>`;
        showToast("Ordine non trovato.", "error");
        return;
    }

    result.innerHTML = renderTrackingCard(order);
    showToast("Ordine trovato!");
}

function checkTrackingFromUrl() {
    const form = document.querySelector("form");
    const result = document.getElementById("trackingResult");
    if (!result) return;

    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");

    if (!code) return;

    const orders = getData("orders");
    const order = orders.find(item => item.code === code);

    if (form && form.code) {
        form.code.value = code;
    }

    if (order) {
        result.innerHTML = renderTrackingCard(order);
    }
}

updateAccountNav();
checkTrackingFromUrl();



function getAlbumByIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));
    return albums.find(album => album.id === id);
}

function renderAlbumDetail() {
    const container = document.getElementById("albumDetail");
    if (!container) return;

    const album = getAlbumByIdFromUrl();

    if (!album) {
        container.innerHTML = `
            <section class="panel">
                <h1>Album non trovato</h1>
                <p class="muted">L’album che stai cercando non esiste o è stato rimosso.</p>
                <a class="btn primary" href="index.html">Torna agli album</a>
            </section>
        `;
        return;
    }

    container.innerHTML = `
        <section class="album-detail">
            <div class="album-detail-image">
                <img src="${album.image}" alt="${album.title}">
            </div>

            <div class="album-detail-info">
                <span class="tag">${album.format}</span>
                <h1>${album.title}</h1>
                <p class="detail-artist">${album.artist}</p>

                <div class="detail-price">${euro(album.price)}</div>

                <div class="detail-list">
                    <p><strong>Genere:</strong> ${album.genre}</p>
                    <p><strong>Condizioni:</strong> ${album.condition}</p>
                    <p><strong>Venditore:</strong> <a class="seller-link" href="seller.html?id=${album.sellerId}">${album.seller}</a> ⭐ ${album.rating}</p>
                    <p><strong>Disponibilità:</strong> disponibile</p>
                </div>

                <p class="muted">
                    Qui puoi inserire una descrizione più completa dell’album:
                    edizione, anno, stato della copertina, eventuali difetti o dettagli speciali.
                </p>

                <div class="checkout-actions">
                    <button class="btn primary" onclick="addCart(${album.id})">Aggiungi al carrello</button>
                    <button class="btn ghost" onclick="addFavorite(${album.id})">♡ Salva nei preferiti</button>
                    <a class="btn ghost" href="index.html">Torna agli album</a>
                </div>
            </div>
        </section>
    `;

    document.title = album.title + " - VinylHub";
}



function renderSellerPage() {
    const container = document.getElementById("sellerDetail");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));
    const seller = getSellerById(id);

    if (!seller) {
        container.innerHTML = `
            <section class="panel">
                <h1>Venditore non trovato</h1>
                <p class="muted">Il venditore che stai cercando non esiste.</p>
                <a class="btn primary" href="index.html">Torna alla home</a>
            </section>
        `;
        return;
    }

    const sellerAlbums = albums.filter(album => album.sellerId === seller.id);

    container.innerHTML = `
        <section class="seller-profile-page">
            <div class="seller-hero">
                <div class="seller-avatar">${seller.avatar}</div>
                <div>
                    <h1>${seller.name}</h1>
                    <p class="muted">${seller.bio}</p>
                    <p><strong>Valutazione:</strong> ⭐ ${seller.rating}</p>
                    <p><strong>Vendite effettuate:</strong> ${seller.sales}</p>
                </div>
            </div>

            <div class="panel">
                <h2>Album in vendita</h2>
                <div class="grid seller-grid">
                    ${sellerAlbums.map(album => `
                        <article class="card">
                            <img src="${album.image}" alt="${album.title}">
                            <div class="card-body">
                                <span class="tag">${album.format}</span>
                                <h3><a class="album-link" href="album.html?id=${album.id}">${album.title}</a></h3>
                                <p class="artist">${album.artist}</p>
                                <p class="price">${euro(album.price)}</p>
                            </div>
                        </article>
                    `).join("")}
                </div>
            </div>

            <div class="panel">
                <h2>Recensioni del venditore</h2>
                <div class="reviews">
                    ${seller.reviews.map(review => `
                        <div class="review">
                            <strong>${"⭐".repeat(5).slice(0, review.stars)}</strong>
                            <p><strong>${review.author}</strong></p>
                            <p>${review.comment}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        </section>
    `;

    document.title = seller.name + " - SoundVault";
}
