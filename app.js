let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'all';

function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.amount, 0);
        cartCountElement.textContent = totalItems;
    }
}

function renderProducts() {
    const container = document.getElementById('products-container');
    if (!container) return;

    container.innerHTML = '';

    const filteredProducts = currentCategory === 'all' 
        ? products 
        : products.filter(p => p.category === currentCategory);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">В корзину</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (filterButtons.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            currentCategory = e.target.dataset.category;
            renderProducts();
        });
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.amount += 1;
    } else {
        cart.push({ ...product, amount: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`"${product.title}" добавлен в корзину!`);
}

function renderCart() {
    const container = document.getElementById('cart-container');
    if (!container) return;

    container.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p style="color: #777; font-size: 18px; padding: 20px;">Ваша корзина пуста. Возвращайтесь в каталог!</p>';
        document.getElementById('total-price').textContent = '0.00';
        return;
    }

    cart.forEach(item => {
        const itemTotal = item.price * item.amount;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-details">
                <h3>${item.title}</h3>
                <p>$${item.price.toFixed(2)} за шт.</p>
            </div>
            <div class="cart-item-actions">
                <button onclick="changeAmount(${item.id}, -1)">-</button>
                <span style="font-weight:bold; font-size:18px;">${item.amount}</span>
                <button onclick="changeAmount(${item.id}, 1)">+</button>
            </div>
            <div class="cart-item-total">
                $${itemTotal.toFixed(2)}
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">✖</button>
        `;
        container.appendChild(cartItem);
    });

    document.getElementById('total-price').textContent = total.toFixed(2);
}

function changeAmount(productId, change) {
    const item = cart.find(p => p.id === productId);
    if (item) {
        item.amount += change;
        if (item.amount <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            renderCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(p => p.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (cart.length === 0) {
            showToast('Корзина пуста. Добавьте товары перед оплатой!');
            return;
        }
        showToast('Заказ оформлен! Время качать железо 💪');
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCart();
        checkoutForm.reset();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    initFilters();
    renderProducts();
    renderCart();
});