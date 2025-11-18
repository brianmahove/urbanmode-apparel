// Cart functionality
class Cart {
    constructor() {
        this.cart = [];
        this.wishlist = [];
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.updateCartCount();
        this.updateWishlistCount();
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
        this.saveToStorage();
        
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
        this.saveToStorage();
        
        if (window.urbanModeApp) {
            window.urbanModeApp.showCartModal();
        }
    }

    updateCartQuantity(productId, change) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                this.updateCartCount();
                this.saveToStorage();
                
                if (window.urbanModeApp) {
                    window.urbanModeApp.showCartModal();
                }
            }
        }
    }

    updateCartCount() {
        const cartBtn = document.getElementById('cart-btn');
        if (!cartBtn) return;
        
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

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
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
        this.saveToStorage();
    }

    updateWishlistCount() {
        const wishlistBtn = document.getElementById('wishlist-btn');
        if (!wishlistBtn) return;
        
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

    // Storage Methods
    saveToStorage() {
        const cartData = {
            cart: this.cart,
            wishlist: this.wishlist
        };
        localStorage.setItem('urbanModeCart', JSON.stringify(cartData));
    }

    loadFromStorage() {
        const savedData = localStorage.getItem('urbanModeCart');
        if (savedData) {
            const cartData = JSON.parse(savedData);
            this.cart = cartData.cart || [];
            this.wishlist = cartData.wishlist || [];
        }
    }

    // Utility Methods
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
}

// Initialize cart when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.cart = new Cart();
});