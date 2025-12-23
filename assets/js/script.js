const heroProducts = [
    {
        id: "hero-1",
        name: "Anime #004",
        price: 5000,
        img: "./assets/image/product-17.png"
    },
    {
        id: "hero-2",
        name: "Anime #001",
        price: 5000,
        img: "./assets/image/product-16.png"
    },
    {
        id: "hero-3",
        name: "Anime #002",
        price: 5000,
        img: "./assets/image/product-15.png"
    },
    {
        id: "hero-4",
        name: "Anime #005",
        price: 6500,
        img: "./assets/image/product-33.png"
    },
    {
        id: "hero-5",
        name: "Anime #006",
        price: 3200,
        img: "./assets/image/product-31.png"
    }
];

const categories = [
    {
        name: "Art",
        img: "./assets/image/cat-09.png",
        alt: "Art Category"
    },
    {
        name: "Music",
        img: "./assets/image/cat-10.png",
        alt: "Music Category"
    },
    {
        name: "Photography",
        img: "./assets/image/cat-11.png",
        alt: "Photography Category"
    },
    {
        name: "Sports",
        img: "./assets/image/cat-12.png",
        alt: "Sports Category"
    },
    {
        name: "Utility",
        img: "./assets/image/cat-13.png",
        alt: "Utility Category"
    },
    {
        name: "Virtual World",
        img: "./assets/image/cat-14.png",
        alt: "Virtual World Category"
    },
    {
        name: "Extra",
        img: "./assets/image/cat-09.png",
        alt: "Extra Category"
    }
];

const mostSoldProducts = [
    {
        id: "most-1",
        name: "Anime #200",
        price: 5000,
        img: "./assets/image/product-18.jpg"
    },
    {
        id: "most-2",
        name: "Anime #201",
        price: 7955,
        img: "./assets/image/product-19.jpg"
    },
    {
        id: "most-3",
        name: "Anime #202",
        price: 2999,
        img: "./assets/image/product-20.jpg"
    },
    {
        id: "most-4",
        name: "Anime #203",
        price: 5000,
        img: "./assets/image/product-22.jpg"
    },
    {
        id: "most-5",
        name: "Anime #204",
        price: 7955,
        img: "./assets/image/product-23.jpg"
    },
    {
        id: "most-6",
        name: "Anime #205",
        price: 2999,
        img: "./assets/image/product-24.jpg"
    },
    {
        id: "most-7",
        name: "Anime #206",
        price: 3999,
        img: "./assets/image/product-25.jpg"
    },
    {
        id: "most-8",
        name: "Anime #207",
        price: 4999,
        img: "./assets/image/product-26.jpg"
    },
    {
        id: "most-9",
        name: "Anime #208",
        price: 5999,
        img: "./assets/image/product-28.jpg"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const heroWrapper = document.getElementById("hero-cards-wrapper");
    if (heroWrapper) {
        heroWrapper.innerHTML = heroProducts.map((product, index) => `
            <div class="nft-card ${index === 1 ? "center-card" : "side-card"}" data-index="${index}">
                <img src="${product.img}" class="nft-img" alt="${product.name}">
                <h6 class="nft-title">${product.name}</h6>
                <p class="nft-price">$${product.price}</p>
                <button class="nft-btn add-to-cart-btn"
                    data-product-id="${product.id}"
                    data-name="${product.name}"
                    data-price="${product.price}"
                    data-img="${product.img}">
                    Add to Cart
                </button>
            </div>
        `).join("");
    }

    const categoryWrapper = document.getElementById("category-boxes-wrapper");
    if (categoryWrapper) {
        categoryWrapper.innerHTML = categories.map(cat => `
            <div class="cat-box-col">
                <div class="cat-card">
                    <img src="${cat.img}" class="cat-img" alt="${cat.alt}">
                    <h6 class="cat-name">${cat.name}</h6>
                </div>
            </div>
        `).join("");
    }

    const mostWrapper = document.getElementById("most-sold-wrapper");
    if (mostWrapper) {
        mostWrapper.innerHTML = mostSoldProducts.map(product => `
            <div class="col-lg-4 col-md-6">
                <div class="most-card">
                    <img src="${product.img}" class="most-img" alt="${product.name}">
                    <div>
                        <h6 class="most-name">${product.name} <i class="ri-verified-badge-fill verified"></i></h6>
                        <h4 class="price">$${product.price}</h4>
                        <button class="most-buy add-to-cart-btn"
                            data-product-id="${product.id}"
                            data-name="${product.name}"
                            data-price="${product.price}"
                            data-img="${product.img}">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join("");
    }

    // Hero slider
    const heroCards = heroWrapper ? heroWrapper.querySelectorAll(".nft-card") : [];
    const prevHero = document.getElementById("prev-card");
    const nextHero = document.getElementById("next-card");
    let currentIndex = 1;
    const updateHeroSlider = () => {
        if (!heroWrapper) return;
        heroCards.forEach((c, i) => {
            c.classList.toggle("center-card", i === currentIndex);
            c.classList.toggle("side-card", i !== currentIndex);
            c.style.transform = i === currentIndex ? "translateY(-18px)" : "translateY(0)";
        });
        const cardWidth = heroCards[0].offsetWidth;
        const wrapperCenter = heroWrapper.parentElement.offsetWidth / 2;
        const transformX = wrapperCenter - ((currentIndex + 0.5) * cardWidth);
        heroWrapper.style.transform = `translateX(${transformX}px)`;
    };
    if (nextHero) nextHero.addEventListener("click", () => { if (currentIndex < heroCards.length - 1) currentIndex++; updateHeroSlider(); });
    if (prevHero) prevHero.addEventListener("click", () => { if (currentIndex > 0) currentIndex--; updateHeroSlider(); });
    window.addEventListener("resize", updateHeroSlider);
    setTimeout(updateHeroSlider, 100);

    // Category slider
    const prevCat = document.getElementById('cat-prev');
    const nextCat = document.getElementById('cat-next');
    const catCard = document.querySelector('.cat-box-col');
    if (categoryWrapper && prevCat && nextCat && catCard) {
        const step = catCard.offsetWidth + 24;
        nextCat.addEventListener('click', () => categoryWrapper.scrollBy({ left: step, behavior: 'smooth' }));
        prevCat.addEventListener('click', () => categoryWrapper.scrollBy({ left: -step, behavior: 'smooth' }));
    }

    updateCartBadge();
});

const getCart = () => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; }
    catch (e) { console.error(e); return []; }
};

const saveCart = (cart) => {
    try { localStorage.setItem('cart', JSON.stringify(cart)); updateCartBadge(); }
    catch (e) { console.error(e); }
};

const updateCartBadge = () => {
    const cart = getCart();
    const badge = document.getElementById('cart-badge');
    if (badge) badge.textContent = cart.reduce((sum, i) => sum + i.quantity, 0);
};

const showAlertCard = (message, type = "success") => {
    const card = document.createElement('div');
    card.className = `alert-card ${type}`;
    card.innerHTML = `<p>${message}</p>`;
    document.body.appendChild(card);

    setTimeout(() => card.classList.add('show'), 10);
    setTimeout(() => {
        card.classList.remove('show');
        setTimeout(() => card.remove(), 500);
    }, 3000);
};

const addToCart = (product) => {
    const cart = getCart();
    const existing = cart.find(p => p.id === product.id);

    if (existing) {
        showAlertCard(`${product.name} is already in your cart.`, "info");
    } else {
        cart.push({ ...product, quantity: 1 });
        saveCart(cart);
        showAlertCard(`${product.name} added to cart!`, "success");
    }
};

document.addEventListener("click", (event) => {
    if (!event.target.classList.contains("add-to-cart-btn")) return;
    const btn = event.target;
    const product = {
        id: btn.dataset.productId,
        name: btn.dataset.name,
        price: parseFloat(btn.dataset.price),
        img: btn.dataset.img
    };
    addToCart(product);
});
