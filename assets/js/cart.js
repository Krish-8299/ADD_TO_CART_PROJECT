const getCart = () => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; }
    catch (e) { console.error(e); return []; }
};

const saveCart = (cart) => {
    try {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartBadge();
    } catch (e) { console.error(e); }
};

const updateCartBadge = () => {
    const cart = getCart();
    const badge = document.getElementById('cart-badge');
    if (badge) badge.textContent = cart.reduce((sum, i) => sum + i.quantity, 0);
};


const renderCart = (filteredCart = null) => {
    const cart = filteredCart || getCart();
    const container = document.getElementById('cart-items-container');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p class="text-center p-4">Your cart is empty. <a href="index.html">Start shopping!</a></p>';
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item" data-product-id="${item.id}">
                <img src="${item.img}" class="cart-item-img" alt="${item.name}">
                <div class="cart-item-details">
                    <h5>${item.name}</h5>
                    <p>Price: $${item.price.toFixed(2)}</p>
                    <div class="quantity-controls">
                        <button class="quantity-minus" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-plus" data-id="${item.id}">+</button>
                    </div>
                </div>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-item-btn" data-id="${item.id}">Remove</button>
            </div>
        `).join('');

        if (checkoutBtn) checkoutBtn.disabled = false;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');
    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${subtotal.toFixed(2)}`;

    updateCartBadge();

    container.querySelectorAll('.quantity-minus').forEach(btn => {
        btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.id, -1));
    });
    container.querySelectorAll('.quantity-plus').forEach(btn => {
        btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.id, 1));
    });
    container.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => removeItem(e.target.dataset.id));
    });
};

const updateQuantity = (productId, change) => {
    const cart = getCart();
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;
        if (cart[itemIndex].quantity <= 0) cart.splice(itemIndex, 1);
        saveCart(cart);
        renderCart();
    }
};

const removeItem = (productId) => {
    const cart = getCart().filter(item => item.id !== productId);
    saveCart(cart);
    renderCart();
};

const filterCartByPrice = (cart, range) => {
    if (range === "all") return cart;
    const [min, max] = range.split("-").map(Number);
    return cart.filter(item => item.price >= min && item.price <= max);
};

const priceFilterDropdown = document.getElementById('price-filter');
if (priceFilterDropdown) {
    priceFilterDropdown.addEventListener('change', () => {
        const cart = getCart();
        const filteredCart = filterCartByPrice(cart, priceFilterDropdown.value);
        renderCart(filteredCart);
    });
}

const handleCheckout = () => {
    const cart = getCart();
    if (cart.length === 0) {
        Swal.fire("Your cart is empty!");
        return;
    }
    localStorage.removeItem('cart');
    renderCart();
    const thankYouBoard = document.getElementById('thank-you-board');
    if (thankYouBoard) thankYouBoard.classList.add('show');
};

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    updateCartBadge();

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', handleCheckout);
});
