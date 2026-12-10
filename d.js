// ===== بيانات المنتجات =====
const products = [
    { id: 1, brand: 'Dévora', name: 'أحمر شفاه مات - وردي كلاسيك', icon: '💋', price: 180, oldPrice: 240, category: 'makeup', rating: 4.8, reviews: 245, badge: 'الأكثر مبيعاً' },
    { id: 2, brand: 'Glow', name: 'سيروم فيتامين C المركز', icon: '🧴', price: 320, oldPrice: 400, category: 'skincare', rating: 4.9, reviews: 512, badge: 'جديد' },
    { id: 3, brand: 'Luxury', name: 'عطر نسائي - زهور الفانيليا', icon: '🌸', price: 550, oldPrice: 700, category: 'fragrance', rating: 4.7, reviews: 189 },
    { id: 4, brand: 'Dévora', name: 'فاونديشن سائل تغطية كاملة', icon: '🎨', price: 260, oldPrice: 320, category: 'makeup', rating: 4.6, reviews: 378 },
    { id: 5, brand: 'Pure', name: 'كريم مرطب بزبدة الشيا', icon: '🧴', price: 210, oldPrice: 280, category: 'skincare', rating: 4.8, reviews: 423, badge: 'مميز' },
    { id: 6, brand: 'Shine', name: 'ملمع شفاه لامع - بيري', icon: '💄', price: 95, oldPrice: 130, category: 'makeup', rating: 4.5, reviews: 156 },
    { id: 7, brand: 'Luxury', name: 'عطر مسك أبيض فاخر', icon: '🌸', price: 620, oldPrice: 780, category: 'fragrance', rating: 4.9, reviews: 267 },
    { id: 8, brand: 'Glow', name: 'واقي شمس SPF 50+', icon: '☀️', price: 280, oldPrice: 350, category: 'skincare', rating: 4.7, reviews: 534, badge: 'الأكثر مبيعاً' },
    { id: 9, brand: 'Dévora', name: 'باليت ظلال عيون 12 لون', icon: '🎨', price: 340, oldPrice: 450, category: 'makeup', rating: 4.8, reviews: 298, badge: 'جديد' },
    { id: 10, brand: 'Care', name: 'شامبو مغذي للشعر الجاف', icon: '💇‍♀️', price: 150, oldPrice: 200, category: 'haircare', rating: 4.5, reviews: 187 },
    { id: 11, brand: 'Pure', name: 'تونر مائي لتنظيف البشرة', icon: '💧', price: 190, oldPrice: 250, category: 'skincare', rating: 4.6, reviews: 342 },
    { id: 12, brand: 'Care', name: 'زيت الأرغان للشعر', icon: '🌿', price: 175, oldPrice: 230, category: 'haircare', rating: 4.8, reviews: 412, badge: 'مميز' }
];

let cart = [];
let currentFilter = 'all';

// ===== عرض المنتجات =====
const productsGrid = document.getElementById('productsGrid');

function renderProducts(filter = 'all') {
    const filtered = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    productsGrid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <button class="product-wishlist" title="أضيفي للمفضلة">🤍</button>
                ${product.icon}
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${'⭐'.repeat(Math.floor(product.rating))}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${product.price} ج.م</span>
                    ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ج.م</span>` : ''}
                </div>
                <button class="add-to-cart" data-id="${product.id}">
                    🛒 أضيفي للسلة
                </button>
            </div>
        </div>
    `).join('');

    // ربط الأزرار
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            addToCart(parseInt(e.target.dataset.id), e.target);
        });
    });

    // ربط زر المفضلة
    document.querySelectorAll('.product-wishlist').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const heart = e.target;
            if (heart.textContent === '🤍') {
                heart.textContent = '❤️';
                showToast('💖 تمت الإضافة للمفضلة');
            } else {
                heart.textContent = '🤍';
            }
        });
    });
}

renderProducts();

// ===== فلترة المنتجات =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderProducts(currentFilter);
    });
});

// ===== أقسام التصنيف =====
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.dataset.category;
        const mapCategory = {
            'makeup': 'makeup',
            'skincare': 'skincare',
            'fragrance': 'fragrance',
            'haircare': 'haircare',
            'nails': 'all',
            'accessories': 'all'
        };
        const targetCategory = mapCategory[category] || 'all';

        // تفعيل زر الفلتر المناسب
        document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.filter === targetCategory);
        });
        currentFilter = targetCategory;
        renderProducts(targetCategory);

        // التمرير لقسم المنتجات
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        showToast(`🛍️ اخترتِ قسم: ${card.querySelector('h3').textContent}`);
    });
});

// ===== السلة =====
function addToCart(id, btnElement) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showToast(`✅ تم إضافة "${product.name}" للسلة`);

    if (btnElement) {
        btnElement.textContent = '✓ تمت الإضافة';
        btnElement.classList.add('added');
        setTimeout(() => {
            btnElement.textContent = '🛒 أضيفي للسلة';
            btnElement.classList.remove('added');
        }, 1500);
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `${totalPrice} ج.م`;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">سلتك فارغة حالياً 🛍️</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-icon">${item.icon}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name} × ${item.quantity}</div>
                    <div class="cart-item-price">${item.price * item.quantity} ج.م</div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" title="حذف">🗑️</button>
            </div>
        `).join('');

        cartItems.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                removeFromCart(parseInt(e.target.dataset.id));
            });
        });
    }
}

// ===== فتح/إغلاق السلة =====
const cartModal = document.getElementById('cartModal');
document.getElementById('cartBtn').addEventListener('click', () => {
    cartModal.classList.add('active');
});
document.getElementById('closeCart').addEventListener('click', () => {
    cartModal.classList.remove('active');
});
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// ===== إتمام الطلب =====
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('⚠️ سلتك فارغة، أضيفي منتجات أولاً');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showToast(`🎉 تم تأكيد طلبك بمبلغ ${total} ج.م — شكراً لثقتك بديفورا!`);
    cart = [];
    updateCart();
    cartModal.classList.remove('active');
});

// ===== قائمة الموبايل =====
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// ===== التمرير السلس =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== أزرار CTA =====
document.getElementById('shopBtn').addEventListener('click', () => {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('offersBtn').addEventListener('click', () => {
    document.querySelector('.promo').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('promoBtn').addEventListener('click', () => {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    showToast('🎁 استخدمي كود GLOW25 للحصول على خصم 25%');
});

// ===== البحث =====
document.getElementById('searchBtn').addEventListener('click', () => {
    const query = prompt('🔍 ابحثي عن منتج:');
    if (query && query.trim()) {
        const found = products.filter(p => 
            p.name.includes(query) || p.brand.includes(query)
        );
        if (found.length > 0) {
            productsGrid.innerHTML = found.map(product => `
                <div class="product-card">
                    <div class="product-image">
                        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                        ${product.icon}
                    </div>
                    <div class="product-info">
                        <div class="product-brand">${product.brand}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-rating">${'⭐'.repeat(Math.floor(product.rating))} <span>(${product.reviews})</span></div>
                        <div class="product-price">
                            <span class="current-price">${product.price} ج.م</span>
                            ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ج.م</span>` : ''}
                        </div>
                        <button class="add-to-cart" data-id="${product.id}">🛒 أضيفي للسلة</button>
                    </div>
                </div>
            `).join('');
            document.querySelectorAll('.add-to-cart').forEach(btn => {
                btn.addEventListener('click', (e) => addToCart(parseInt(e.target.dataset.id), e.target));
            });
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            showToast(`🔍 وجدنا ${found.length} منتج`);
        } else {
            showToast('😔 لم نجد منتجات مطابقة');
        }
    }
});

// ===== نموذج التواصل =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = e.target.querySelector('input[type="text"]').value;
    showToast(`شكراً ${name}! 💖 تم إرسال رسالتك، سنرد عليك قريباً`);
    e.target.reset();
});

// ===== النشرة البريدية =====
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('🎉 تم اشتراكك بنجاح! خصم 10% في انتظارك');
    e.target.reset();
});

// ===== رسالة Toast =====
function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ===== تأثير ظهور العناصر عند التمرير =====
const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .category-card, .testimonial-card, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});