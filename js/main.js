// Main application functionality
class UrbanModeApp {
    constructor() {
        this.cart = [];
        this.wishlist = [];
        this.currentUser = null;
        this.orders = [];
        this.init();
    }

    init() {
        this.setupMobileMenu();
        this.setupModals();
        this.setupNewsletterForms();
        this.setupCart();
        this.setupWishlist();
        this.setupSearch();
        this.setupUserAccount();
        this.setupOrderTracking();
        this.loadUserData();
    }

    setupMobileMenu() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navMenu = document.querySelector('nav ul');

        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('show');
            mobileMenuBtn.querySelector('i').classList.toggle('fa-bars');
            mobileMenuBtn.querySelector('i').classList.toggle('fa-times');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('show');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            });
        });
    }

    setupModals() {
        const loginModal = document.getElementById('login-modal');
        const newsletterModal = document.getElementById('newsletter-modal');
        const userBtn = document.getElementById('user-btn');
        const wishlistBtn = document.getElementById('wishlist-btn');
        const cartBtn = document.getElementById('cart-btn');
        const searchBtn = document.getElementById('search-btn');
        const closeModalBtns = document.querySelectorAll('.close-modal');
        const signupLink = document.getElementById('signup-link');

        // Open modals
        userBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (this.currentUser) {
                this.showAccountModal();
            } else {
                loginModal.style.display = 'flex';
            }
        });

        wishlistBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showWishlistModal();
        });

        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showCartModal();
        });

        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showSearchModal();
        });

        // Switch to signup form
        signupLink.addEventListener('click', (e) => {
            e.preventDefault();
            this.showSignupModal();
        });

        // Close modals
        closeModalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                btn.closest('.modal').style.display = 'none';
            });
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });

        // Login form submission
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Show newsletter popup after 3 seconds
        setTimeout(() => {
            if (!localStorage.getItem('newsletterShown')) {
                newsletterModal.style.display = 'flex';
                localStorage.setItem('newsletterShown', 'true');
            }
        }, 3000);
    }

    setupNewsletterForms() {
        // Footer newsletter form
        document.getElementById('footer-newsletter').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleNewsletterSubscription('footer');
        });

        // Popup newsletter form
        document.getElementById('popup-newsletter').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleNewsletterSubscription('popup');
        });
    }

    setupCart() {
        // Add to cart functionality
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn') && 
                e.target.textContent === 'Add to Cart') {
                e.preventDefault();
                const productCard = e.target.closest('.product-card');
                const productId = parseInt(productCard.dataset.productId);
                this.addToCart(productId);
            }
        });

        // Update cart count in header
        this.updateCartCount();
    }

    setupWishlist() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.wishlist-btn')) {
                e.preventDefault();
                const productCard = e.target.closest('.product-card');
                const productId = parseInt(productCard.dataset.productId);
                this.toggleWishlist(productId, e.target.closest('.wishlist-btn'));
            }
        });

        this.updateWishlistCount();
    }

    setupSearch() {
        // Search functionality will be implemented in the modal
    }

    setupUserAccount() {
        // Account management
        document.getElementById('signup-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignup();
        });
    }

    setupOrderTracking() {
        // Order tracking functionality
        document.getElementById('track-order-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleOrderTracking();
        });
    }

    // Cart Methods
    addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.updateCartCount();
        this.showNotification(`${product.name} added to cart!`, 'success');
        
        // Visual feedback
        const button = document.querySelector(`[data-product-id="${productId}"] .btn`);
        if (button) {
            const originalText = button.textContent;
            button.textContent = 'Added!';
            button.style.backgroundColor = '#27ae60';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.backgroundColor = '';
            }, 2000);
        }
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartCount();
        this.showCartModal(); // Refresh cart modal
    }

    updateCartQuantity(productId, change) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                this.updateCartCount();
                this.showCartModal(); // Refresh cart modal
            }
        }
    }

    updateCartCount() {
        const cartBtn = document.getElementById('cart-btn');
        const count = this.cart.reduce((total, item) => total + item.quantity, 0);
        
        // Remove existing badge
        const existingBadge = cartBtn.querySelector('.cart-badge');
        if (existingBadge) {
            existingBadge.remove();
        }
        
        if (count > 0) {
            const badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.textContent = count;
            cartBtn.appendChild(badge);
        }
    }

    // Wishlist Methods
    toggleWishlist(productId, button) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const icon = button.querySelector('i');
        const isInWishlist = this.wishlist.some(item => item.id === productId);

        if (isInWishlist) {
            this.wishlist = this.wishlist.filter(item => item.id !== productId);
            icon.classList.remove('fas', 'active');
            icon.classList.add('far');
            this.showNotification(`${product.name} removed from wishlist`, 'info');
        } else {
            this.wishlist.push(product);
            icon.classList.remove('far');
            icon.classList.add('fas', 'active');
            this.showNotification(`${product.name} added to wishlist!`, 'success');
        }

        this.updateWishlistCount();
        this.saveUserData();
    }

    updateWishlistCount() {
        const wishlistBtn = document.getElementById('wishlist-btn');
        const count = this.wishlist.length;
        
        // Remove existing badge
        const existingBadge = wishlistBtn.querySelector('.wishlist-badge');
        if (existingBadge) {
            existingBadge.remove();
        }
        
        if (count > 0) {
            const badge = document.createElement('span');
            badge.className = 'wishlist-badge';
            badge.textContent = count;
            wishlistBtn.appendChild(badge);
        }
    }

    // User Account Methods
    handleLogin() {
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Simple validation
        if (!email || !password) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        // Simulate login
        this.currentUser = {
            email: email,
            name: email.split('@')[0],
            joined: new Date().toISOString()
        };

        this.saveUserData();
        document.getElementById('login-modal').style.display = 'none';
        this.showNotification('Login successful!', 'success');
        
        // Update UI
        this.updateUserInterface();
    }

    handleSignup() {
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        if (!email || !password || !confirmPassword) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        if (password !== confirmPassword) {
            this.showNotification('Passwords do not match', 'error');
            return;
        }

        // Simulate signup
        this.currentUser = {
            email: email,
            name: email.split('@')[0],
            joined: new Date().toISOString()
        };

        this.saveUserData();
        document.getElementById('signup-modal').style.display = 'none';
        this.showNotification('Account created successfully!', 'success');
        
        // Update UI
        this.updateUserInterface();
    }

    logout() {
        this.currentUser = null;
        this.saveUserData();
        this.updateUserInterface();
        this.showNotification('Logged out successfully', 'info');
    }

    // Modal Display Methods
    showAccountModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>My Account</h2>
                <div class="account-info">
                    <p><strong>Name:</strong> ${this.currentUser.name}</p>
                    <p><strong>Email:</strong> ${this.currentUser.email}</p>
                    <p><strong>Member since:</strong> ${new Date(this.currentUser.joined).toLocaleDateString()}</p>
                </div>
                <div class="account-actions">
                    <button class="btn" id="view-orders-btn">View Orders</button>
                    <button class="btn btn-outline" id="track-order-btn">Track Order</button>
                    <button class="btn btn-logout" id="logout-btn">Logout</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Event listeners for account modal
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#view-orders-btn').addEventListener('click', () => {
            modal.remove();
            this.showOrdersModal();
        });

        modal.querySelector('#track-order-btn').addEventListener('click', () => {
            modal.remove();
            this.showTrackOrderModal();
        });

        modal.querySelector('#logout-btn').addEventListener('click', () => {
            modal.remove();
            this.logout();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    showWishlistModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>My Wishlist</h2>
                <div class="wishlist-items" id="wishlist-items">
                    ${this.wishlist.length === 0 ? 
                        '<p class="empty-state">Your wishlist is empty</p>' : 
                        this.wishlist.map(item => `
                            <div class="wishlist-item" data-product-id="${item.id}">
                                <img src="${item.image}" alt="${item.name}" class="wishlist-item-image">
                                <div class="wishlist-item-info">
                                    <h4>${item.name}</h4>
                                    <p class="price">$${item.price}</p>
                                </div>
                                <div class="wishlist-item-actions">
                                    <button class="btn btn-sm add-to-cart-wishlist">Add to Cart</button>
                                    <button class="btn-remove wishlist-remove"><i class="fas fa-times"></i></button>
                                </div>
                            </div>
                        `).join('')
                    }
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Event listeners for wishlist modal
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        // Add to cart from wishlist
        modal.querySelectorAll('.add-to-cart-wishlist').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.closest('.wishlist-item').dataset.productId);
                this.addToCart(productId);
            });
        });

        // Remove from wishlist
        modal.querySelectorAll('.wishlist-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.closest('.wishlist-item').dataset.productId);
                this.toggleWishlist(productId, 
                    document.querySelector(`[data-product-id="${productId}"] .wishlist-btn`));
                modal.remove();
                this.showWishlistModal(); // Refresh
            });
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    showCartModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>Shopping Cart</h2>
                <div class="cart-items" id="cart-items">
                    ${this.cart.length === 0 ? 
                        '<p class="empty-state">Your cart is empty</p>' : 
                        this.cart.map(item => `
                            <div class="cart-item" data-product-id="${item.id}">
                                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                                <div class="cart-item-info">
                                    <h4>${item.name}</h4>
                                    <p class="price">$${item.price}</p>
                                    <div class="quantity-controls">
                                        <button class="quantity-btn" data-action="decrease">-</button>
                                        <span class="quantity">${item.quantity}</span>
                                        <button class="quantity-btn" data-action="increase">+</button>
                                    </div>
                                </div>
                                <button class="btn-remove cart-remove"><i class="fas fa-times"></i></button>
                            </div>
                        `).join('')
                    }
                </div>
                ${this.cart.length > 0 ? `
                    <div class="cart-total">
                        <strong>Total: $${this.getCartTotal().toFixed(2)}</strong>
                    </div>
                    <div class="cart-actions">
                        <button class="btn" id="checkout-btn">Proceed to Checkout</button>
                    </div>
                ` : ''}
            </div>
        `;

        document.body.appendChild(modal);

        // Event listeners for cart modal
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        // Quantity controls
        modal.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.closest('.cart-item').dataset.productId);
                const action = e.target.dataset.action;
                this.updateCartQuantity(productId, action === 'increase' ? 1 : -1);
            });
        });

        // Remove from cart
        modal.querySelectorAll('.cart-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.closest('.cart-item').dataset.productId);
                this.removeFromCart(productId);
            });
        });

        // Checkout
        modal.querySelector('#checkout-btn')?.addEventListener('click', () => {
            modal.remove();
            this.handleCheckout();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    showSearchModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>Search Products</h2>
                <div class="search-form">
                    <input type="text" id="search-input" placeholder="What are you looking for?" autocomplete="off">
                    <button class="btn" id="search-submit">Search</button>
                </div>
                <div class="search-suggestions">
                    <p>Try searching for: t-shirts, hoodies, jeans, blazers</p>
                </div>
                <div class="search-results" id="search-results" style="display: none;">
                    <h3>Search Results</h3>
                    <div class="results-grid"></div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const searchInput = modal.querySelector('#search-input');
        const searchResults = modal.querySelector('#search-results');
        const resultsGrid = modal.querySelector('.results-grid');

        // Focus on search input
        searchInput.focus();

        // Search as you type
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            if (query.length < 2) {
                searchResults.style.display = 'none';
                return;
            }

            const filteredProducts = products.filter(product => 
                product.name.toLowerCase().includes(query) ||
                product.gender.toLowerCase().includes(query) ||
                product.color.toLowerCase().includes(query)
            );

            if (filteredProducts.length > 0) {
                resultsGrid.innerHTML = filteredProducts.map(product => `
                    <div class="product-card" data-product-id="${product.id}">
                        <img src="${product.image}" alt="${product.name}" class="product-image">
                        <div class="product-info">
                            <h3 class="product-title">${product.name}</h3>
                            <p class="product-price">$${product.price}</p>
                            <div class="product-actions">
                                <button class="btn">Add to Cart</button>
                                <button class="wishlist-btn">
                                    <i class="${this.wishlist.some(item => item.id === product.id) ? 'fas active' : 'far'} fa-heart"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('');

                searchResults.style.display = 'block';
            } else {
                resultsGrid.innerHTML = '<p class="empty-state">No products found</p>';
                searchResults.style.display = 'block';
            }
        });

        // Search submit
        modal.querySelector('#search-submit').addEventListener('click', () => {
            searchInput.dispatchEvent(new Event('input'));
        });

        // Close modal
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    showSignupModal() {
        document.getElementById('login-modal').style.display = 'none';
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>Create Account</h2>
                <form id="signup-form">
                    <div class="form-group">
                        <label for="signup-email">Email</label>
                        <input type="email" id="signup-email" required>
                    </div>
                    <div class="form-group">
                        <label for="signup-password">Password</label>
                        <input type="password" id="signup-password" required>
                    </div>
                    <div class="form-group">
                        <label for="confirm-password">Confirm Password</label>
                        <input type="password" id="confirm-password" required>
                    </div>
                    <button type="submit" class="btn" style="width: 100%;">Create Account</button>
                </form>
                <p style="text-align: center; margin-top: 15px;">Already have an account? <a href="#" id="login-link">Login</a></p>
            </div>
        `;

        document.body.appendChild(modal);

        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#login-link').addEventListener('click', (e) => {
            e.preventDefault();
            modal.remove();
            document.getElementById('login-modal').style.display = 'flex';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    showTrackOrderModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>Track Your Order</h2>
                <form id="track-order-form">
                    <div class="form-group">
                        <label for="order-number">Order Number</label>
                        <input type="text" id="order-number" placeholder="e.g., UM123456" required>
                    </div>
                    <div class="form-group">
                        <label for="tracking-email">Email Address</label>
                        <input type="email" id="tracking-email" required>
                    </div>
                    <button type="submit" class="btn" style="width: 100%;">Track Order</button>
                </form>
                <div class="order-tracking-result" id="order-tracking-result" style="display: none; margin-top: 20px; padding: 15px; background: #f5f5f5; border-radius: 4px;">
                    <h3>Order Status</h3>
                    <div class="tracking-timeline"></div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    showOrdersModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>My Orders</h2>
                <div class="orders-list">
                    ${this.orders.length === 0 ? 
                        '<p class="empty-state">You have no orders yet</p>' : 
                        this.orders.map(order => `
                            <div class="order-item">
                                <div class="order-header">
                                    <span class="order-number">Order #${order.id}</span>
                                    <span class="order-date">${new Date(order.date).toLocaleDateString()}</span>
                                    <span class="order-status ${order.status}">${order.status}</span>
                                </div>
                                <div class="order-total">Total: $${order.total}</div>
                                <button class="btn btn-sm view-order-details">View Details</button>
                            </div>
                        `).join('')
                    }
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    // Utility Methods
    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    handleNewsletterSubscription(source) {
        const email = source === 'footer' 
            ? document.querySelector('#footer-newsletter input[type="email"]').value
            : document.querySelector('#popup-newsletter input[type="email"]').value;
        
        if (!this.validateEmail(email)) {
            this.showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate API call
        setTimeout(() => {
            this.showNotification('Thank you for subscribing to our newsletter!', 'success');
            
            // Clear the form
            if (source === 'footer') {
                document.querySelector('#footer-newsletter input[type="email"]').value = '';
            } else {
                document.querySelector('#popup-newsletter input[type="email"]').value = '';
                document.getElementById('newsletter-modal').style.display = 'none';
            }
        }, 1000);
    }

    handleCheckout() {
        if (this.cart.length === 0) {
            this.showNotification('Your cart is empty', 'error');
            return;
        }

        if (!this.currentUser) {
            this.showNotification('Please login to proceed with checkout', 'error');
            document.getElementById('login-modal').style.display = 'flex';
            return;
        }

        // Simulate checkout process
        const order = {
            id: 'UM' + Date.now(),
            date: new Date().toISOString(),
            items: [...this.cart],
            total: this.getCartTotal(),
            status: 'processing'
        };

        this.orders.push(order);
        this.cart = [];
        this.updateCartCount();
        this.saveUserData();

        this.showNotification(`Order #${order.id} placed successfully!`, 'success');
    }

    handleOrderTracking() {
        const orderNumber = document.getElementById('order-number').value;
        const email = document.getElementById('tracking-email').value;

        // Simulate order tracking
        const trackingInfo = {
            status: 'shipped',
            timeline: [
                { status: 'ordered', date: '2023-11-20', description: 'Order placed' },
                { status: 'processing', date: '2023-11-21', description: 'Order confirmed' },
                { status: 'shipped', date: '2023-11-22', description: 'Shipped via UPS' },
                { status: 'delivered', date: '2023-11-25', description: 'Delivered' }
            ]
        };

        const resultDiv = document.querySelector('#order-tracking-result');
        const timelineDiv = document.querySelector('.tracking-timeline');
        
        resultDiv.style.display = 'block';
        timelineDiv.innerHTML = trackingInfo.timeline.map(step => `
            <div class="tracking-step ${step.status}">
                <div class="step-dot"></div>
                <div class="step-info">
                    <strong>${step.description}</strong>
                    <span>${step.date}</span>
                </div>
            </div>
        `).join('');

        this.showNotification('Order tracking information loaded', 'success');
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        `;

        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Auto hide after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);

        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        });
    }

    updateUserInterface() {
        const userBtn = document.getElementById('user-btn');
        if (this.currentUser) {
            userBtn.querySelector('i').className = 'fas fa-user-check';
            userBtn.title = `Logged in as ${this.currentUser.name}`;
        } else {
            userBtn.querySelector('i').className = 'fas fa-user';
            userBtn.title = 'Login';
        }
    }

    saveUserData() {
        const userData = {
            currentUser: this.currentUser,
            cart: this.cart,
            wishlist: this.wishlist,
            orders: this.orders
        };
        localStorage.setItem('urbanModeUserData', JSON.stringify(userData));
    }

    loadUserData() {
        const savedData = localStorage.getItem('urbanModeUserData');
        if (savedData) {
            const userData = JSON.parse(savedData);
            this.currentUser = userData.currentUser;
            this.cart = userData.cart || [];
            this.wishlist = userData.wishlist || [];
            this.orders = userData.orders || [];
            
            this.updateCartCount();
            this.updateWishlistCount();
            this.updateUserInterface();
            
            // Update wishlist buttons in product grid
            this.updateWishlistButtons();
        }
    }

    updateWishlistButtons() {
        document.querySelectorAll('.product-card').forEach(card => {
            const productId = parseInt(card.dataset.productId);
            const wishlistBtn = card.querySelector('.wishlist-btn');
            const icon = wishlistBtn.querySelector('i');
            
            if (this.wishlist.some(item => item.id === productId)) {
                icon.classList.remove('far');
                icon.classList.add('fas', 'active');
            } else {
                icon.classList.remove('fas', 'active');
                icon.classList.add('far');
            }
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new UrbanModeApp();
});