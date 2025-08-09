// Global variables
let cart = [];
let currentUser = null;
let currentStep = 1;
let selectedPaymentMethod = null;
let users = JSON.parse(localStorage.getItem('hassanRazaUsers')) || [];

// Sample product data with real images from Dawko pharmacy
const products = [
    {
        id: 1,
        name: "Panadol 500mg",
        description: "Pain relief and fever reduction tablets - 20 tablets",
        price: 85,
        category: "pain-relief",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/panadol-500mg-20-tablets.jpg",
        stock: 50,
        brand: "GSK"
    },
    {
        id: 2,
        name: "Vitamin C 1000mg",
        description: "Immune system booster and antioxidant - 30 tablets",
        price: 450,
        category: "vitamins",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/vitamin-c-1000mg-30-tablets.jpg",
        stock: 30,
        brand: "Nature's Bounty"
    },
    {
        id: 3,
        name: "Augmentin 625mg",
        description: "Antibiotic for bacterial infections - 10 tablets",
        price: 1200,
        category: "antibiotics",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/augmentin-625mg-10-tablets.jpg",
        stock: 25,
        brand: "GSK"
    },
    {
        id: 4,
        name: "Metformin 500mg",
        description: "Diabetes medication for blood sugar control - 30 tablets",
        price: 180,
        category: "diabetes",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/metformin-500mg-30-tablets.jpg",
        stock: 40,
        brand: "Getz Pharma"
    },
    {
        id: 5,
        name: "Amlodipine 5mg",
        description: "Blood pressure medication - 30 tablets",
        price: 120,
        category: "hypertension",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/amlodipine-5mg-30-tablets.jpg",
        stock: 35,
        brand: "Getz Pharma"
    },
    {
        id: 6,
        name: "Cetirizine 10mg",
        description: "Antihistamine for allergies - 10 tablets",
        price: 95,
        category: "pain-relief",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/cetirizine-10mg-10-tablets.jpg",
        stock: 45,
        brand: "Getz Pharma"
    },
    {
        id: 7,
        name: "Omega-3 Fish Oil",
        description: "Heart health and brain function supplement - 60 capsules",
        price: 1200,
        category: "vitamins",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/omega-3-fish-oil-60-capsules.jpg",
        stock: 20,
        brand: "Nature's Bounty"
    },
    {
        id: 8,
        name: "Azithromycin 250mg",
        description: "Broad-spectrum antibiotic - 6 tablets",
        price: 800,
        category: "antibiotics",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/azithromycin-250mg-6-tablets.jpg",
        stock: 15,
        brand: "Getz Pharma"
    },
    {
        id: 9,
        name: "Insulin Glargine",
        description: "Long-acting insulin for diabetes - 10ml vial",
        price: 2500,
        category: "diabetes",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/insulin-glargine-10ml-vial.jpg",
        stock: 10,
        brand: "Sanofi"
    },
    {
        id: 10,
        name: "Losartan 50mg",
        description: "Angiotensin receptor blocker for hypertension - 30 tablets",
        price: 350,
        category: "hypertension",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/losartan-50mg-30-tablets.jpg",
        stock: 30,
        brand: "Getz Pharma"
    },
    {
        id: 11,
        name: "Brufen 400mg",
        description: "Anti-inflammatory pain reliever - 20 tablets",
        price: 75,
        category: "pain-relief",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/brufen-400mg-20-tablets.jpg",
        stock: 55,
        brand: "Abbott"
    },
    {
        id: 12,
        name: "Vitamin D3 1000IU",
        description: "Bone health and immune support - 60 tablets",
        price: 650,
        category: "vitamins",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/vitamin-d3-1000iu-60-tablets.jpg",
        stock: 25,
        brand: "Nature's Bounty"
    },
    {
        id: 13,
        name: "Paracetamol 500mg",
        description: "Pain relief and fever reduction - 20 tablets",
        price: 45,
        category: "pain-relief",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/paracetamol-500mg-20-tablets.jpg",
        stock: 60,
        brand: "Getz Pharma"
    },
    {
        id: 14,
        name: "Calcium Carbonate",
        description: "Bone health supplement - 30 tablets",
        price: 280,
        category: "vitamins",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/calcium-carbonate-30-tablets.jpg",
        stock: 35,
        brand: "Getz Pharma"
    },
    {
        id: 15,
        name: "Amoxicillin 500mg",
        description: "Antibiotic for bacterial infections - 20 capsules",
        price: 450,
        category: "antibiotics",
        image: "https://dawko.com.pk/wp-content/uploads/2023/01/amoxicillin-500mg-20-capsules.jpg",
        stock: 20,
        brand: "Getz Pharma"
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    setupEventListeners();
    loadCartFromStorage();
    checkUserLoginStatus();
});

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }

    // Category and price filters
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }
    
    if (priceFilter) {
        priceFilter.addEventListener('change', filterProducts);
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Authentication forms
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Load products into the grid
function loadProducts(productsToShow = products) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';

    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search criteria or filters</p>
            </div>
        `;
        return;
    }

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card element with real images
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <i class="fas fa-pills" style="display: none;"></i>
        </div>
        <div class="product-info">
            <div class="product-brand">${product.brand}</div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">Rs. ${product.price}</div>
            <div class="product-stock">In Stock: ${product.stock} units</div>
            <div class="product-actions">
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
                <button class="quick-view" onclick="quickView(${product.id})">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
        </div>
    `;
    return card;
}

// Filter products based on search and filters
function filterProducts() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('categoryFilter')?.value || '';
    const priceFilter = document.getElementById('priceFilter')?.value || '';

    let filteredProducts = products.filter(product => {
        // Search filter
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm) ||
                            product.brand.toLowerCase().includes(searchTerm);

        // Category filter
        const matchesCategory = !categoryFilter || product.category === categoryFilter;

        // Price filter
        let matchesPrice = true;
        if (priceFilter) {
            const [min, max] = priceFilter.split('-').map(Number);
            if (max) {
                matchesPrice = product.price >= min && product.price <= max;
            } else {
                matchesPrice = product.price >= min;
            }
        }

        return matchesSearch && matchesCategory && matchesPrice;
    });

    loadProducts(filteredProducts);
}

// Shopping Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showMessage('Product added to cart!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showMessage('Product removed from cart!', 'success');
}

function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCart();
        }
    }
}

function updateCart() {
    updateCartCount();
    updateCartDisplay();
    saveCartToStorage();
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h4>Your cart is empty</h4>
                <p>Add some products to get started!</p>
            </div>
        `;
        cartTotal.textContent = 'Rs. 0';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <i class="fas fa-pills" style="display: none;"></i>
            </div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-brand">${item.brand}</div>
                <div class="cart-item-price">Rs. ${item.price}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `Rs. ${total.toLocaleString()}`;
}

// Cart sidebar toggle
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('show');
    }
}

// User menu toggle
function toggleUserMenu() {
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.classList.toggle('show');
    }
}

// Storage functions
function saveCartToStorage() {
    localStorage.setItem('hassanRazaCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('hassanRazaCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// User Authentication Functions
function showLoginForm() {
    closeAllModals();
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.classList.add('show');
    }
}

function closeLoginModal() {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.classList.remove('show');
    }
}

function showRegisterForm() {
    closeAllModals();
    const registerModal = document.getElementById('registerModal');
    if (registerModal) {
        registerModal.classList.add('show');
    }
}

function closeRegisterModal() {
    const registerModal = document.getElementById('registerModal');
    if (registerModal) {
        registerModal.classList.remove('show');
    }
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.classList.remove('show');
    });
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('hassanRazaCurrentUser', JSON.stringify(user));
        closeLoginModal();
        showMessage(`Welcome back, ${user.firstName}!`, 'success');
        updateUserMenu();
    } else {
        showMessage('Invalid email or password', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('phoneNumber').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const address = document.getElementById('address').value;
    const termsAccepted = document.getElementById('termsAccepted').checked;
    
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword || !address) {
        showMessage('Please fill in all required fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'error');
        return;
    }
    
    if (!termsAccepted) {
        showMessage('Please accept the terms and conditions', 'error');
        return;
    }
    
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        showMessage('An account with this email already exists', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        phone,
        password,
        address,
        createdAt: new Date().toISOString(),
        orders: []
    };
    
    users.push(newUser);
    localStorage.setItem('hassanRazaUsers', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('hassanRazaCurrentUser', JSON.stringify(newUser));
    
    closeRegisterModal();
    showMessage('Account created successfully! Welcome to Hassan Raza Medicos!', 'success');
    updateUserMenu();
}

function checkUserLoginStatus() {
    const savedUser = localStorage.getItem('hassanRazaCurrentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserMenu();
    }
}

function updateUserMenu() {
    const userMenu = document.getElementById('userMenu');
    if (!userMenu) return;
    
    if (currentUser) {
        userMenu.innerHTML = `
            <div class="user-info">
                <span>Welcome, ${currentUser.firstName}!</span>
            </div>
            <a href="#" onclick="showProfile()">My Profile</a>
            <a href="#" onclick="showOrders()">My Orders</a>
            <a href="#" onclick="logout()">Logout</a>
        `;
    } else {
        userMenu.innerHTML = `
            <a href="#" onclick="showLoginForm()">Login</a>
            <a href="#" onclick="showRegisterForm()">Create Account</a>
        `;
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('hassanRazaCurrentUser');
    updateUserMenu();
    showMessage('Logged out successfully', 'success');
}

function showProfile() {
    if (!currentUser) {
        showMessage('Please login to view your profile', 'error');
        return;
    }
    showMessage(`Profile: ${currentUser.firstName} ${currentUser.lastName} (${currentUser.email})`, 'success');
}

function showOrders() {
    if (!currentUser) {
        showMessage('Please login to view your orders', 'error');
        return;
    }
    showMessage('Order history will be implemented soon!', 'success');
}

function showForgotPassword() {
    showMessage('Password reset functionality will be implemented soon!', 'success');
}

function showTerms() {
    showMessage('Terms & Conditions will be displayed here', 'success');
}

// Checkout functions
function proceedToCheckout() {
    if (cart.length === 0) {
        showMessage('Your cart is empty!', 'error');
        return;
    }

    if (!currentUser) {
        showMessage('Please login to proceed with checkout', 'error');
        showLoginForm();
        return;
    }

    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
        checkoutModal.classList.add('show');
        currentStep = 1;
        updateCheckoutSteps();
    }
}

function closeCheckoutModal() {
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
        checkoutModal.classList.remove('show');
    }
}

function nextStep() {
    if (currentStep < 3) {
        currentStep++;
        updateCheckoutSteps();
        updateCheckoutContent();
    }
}

function updateCheckoutSteps() {
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        const stepNumber = index + 1;
        if (stepNumber <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

function updateCheckoutContent() {
    const checkoutContent = document.getElementById('checkoutContent');
    if (!checkoutContent) return;

    if (currentStep === 2) {
        checkoutContent.innerHTML = `
            <div class="checkout-step" id="step2">
                <h4>Payment Method</h4>
                <div class="payment-options">
                    <div class="payment-option" onclick="selectPayment('easypaisa')">
                        <img src="https://www.easypaisa.com.pk/wp-content/uploads/2021/03/easypaisa-logo.png" alt="EasyPaisa" class="payment-logo">
                        <span>EasyPaisa</span>
                    </div>
                    <div class="payment-option" onclick="selectPayment('jazzcash')">
                        <img src="https://www.jazzcash.com.pk/wp-content/uploads/2021/03/jazzcash-logo.png" alt="JazzCash" class="payment-logo">
                        <span>JazzCash</span>
                    </div>
                    <div class="payment-option" onclick="selectPayment('cod')">
                        <i class="fas fa-money-bill-wave"></i>
                        <span>Cash on Delivery</span>
                    </div>
                </div>
            </div>
        `;
    } else if (currentStep === 3) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const deliveryFee = selectedPaymentMethod === 'cod' ? 100 : 0;
        const finalTotal = total + deliveryFee;

        checkoutContent.innerHTML = `
            <div class="checkout-step" id="step3">
                <h4>Order Summary</h4>
                <div class="order-summary">
                    ${cart.map(item => `
                        <div class="order-item">
                            <span>${item.name} x ${item.quantity}</span>
                            <span>Rs. ${(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                    `).join('')}
                    <div class="order-total">
                        <span>Subtotal:</span>
                        <span>Rs. ${total.toLocaleString()}</span>
                    </div>
                    <div class="order-total">
                        <span>Delivery Fee:</span>
                        <span>Rs. ${deliveryFee}</span>
                    </div>
                    <div class="order-total final">
                        <span>Total:</span>
                        <span>Rs. ${finalTotal.toLocaleString()}</span>
                    </div>
                </div>
                <div class="payment-method">
                    <h5>Payment Method: ${selectedPaymentMethod?.toUpperCase() || 'Not Selected'}</h5>
                </div>
            </div>
        `;
    }
}

function selectPayment(method) {
    selectedPaymentMethod = method;
    
    // Update payment option styling
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(option => {
        option.classList.remove('selected');
    });
    
    event.target.closest('.payment-option').classList.add('selected');
    
    // Show payment form for digital payments
    if (method !== 'cod') {
        const paymentForm = document.getElementById('paymentForm');
        if (paymentForm) {
            paymentForm.style.display = 'block';
        }
    }
}

// Payment modal functions
function showPaymentModal() {
    const paymentModal = document.getElementById('paymentModal');
    if (paymentModal) {
        paymentModal.classList.add('show');
    }
}

function closePaymentModal() {
    const paymentModal = document.getElementById('paymentModal');
    if (paymentModal) {
        paymentModal.classList.remove('show');
    }
}

// Utility functions
function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

function scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function showDeliveryInfo() {
    showMessage('Standard delivery: 2-3 days (Rs. 100) | Express delivery: Same day (Rs. 300)', 'success');
}

function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        showMessage(`${product.name} - ${product.description}`, 'success');
    }
}

// Contact form handler
function handleContactForm(e) {
    e.preventDefault();
    showMessage('Thank you for your message! We will get back to you soon.', 'success');
    e.target.reset();
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
});

// Close user menu when clicking outside
document.addEventListener('click', function(e) {
    const userMenu = document.getElementById('userMenu');
    const userBtn = document.querySelector('.user-btn');
    
    if (userMenu && userBtn) {
        if (!userMenu.contains(e.target) && !userBtn.contains(e.target)) {
            userMenu.classList.remove('show');
        }
    }
});

// Payment form handler
document.addEventListener('submit', function(e) {
    if (e.target.id === 'paymentDetailsForm') {
        e.preventDefault();
        showMessage('Payment processed successfully! Your order has been placed.', 'success');
        closePaymentModal();
        closeCheckoutModal();
        cart = [];
        updateCart();
    }
});

// Add CSS for additional styles
const additionalCSS = `
.product-brand {
    font-size: 0.8rem;
    color: #667eea;
    font-weight: 600;
    margin-bottom: 0.5rem;
}

.product-stock {
    font-size: 0.8rem;
    color: #28a745;
    margin-bottom: 1rem;
}

.cart-item-image {
    width: 60px;
    height: 60px;
    border-radius: 5px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f8f9fa;
}

.cart-item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.cart-item-image i {
    font-size: 1.5rem;
    color: #667eea;
}

.cart-item-brand {
    font-size: 0.8rem;
    color: #666;
    margin-bottom: 0.25rem;
}

.user-info {
    padding: 0.75rem 1.5rem;
    background: #f8f9fa;
    border-bottom: 1px solid #eee;
    font-weight: 600;
    color: #333;
}
`;

// Inject CSS
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style); 