// Sample product data
const products = [
    {
        id: 1,
        name: "Minimalist Black Tee",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1480&q=80",
        gender: "men",
        size: ["s", "m", "l", "xl"],
        color: "black",
        category: "tops"
    },
    {
        id: 2,
        name: "Urban Oversized Hoodie",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        gender: "women",
        size: ["s", "m", "l"],
        color: "gray",
        category: "tops"
    },
    {
        id: 3,
        name: "Classic White Shirt",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
        gender: "men",
        size: ["m", "l", "xl"],
        color: "white",
        category: "tops"
    },
    {
        id: 4,
        name: "Slim Fit Jeans",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1026&q=80",
        gender: "women",
        size: ["s", "m", "l"],
        color: "black",
        category: "bottoms"
    },
    {
        id: 5,
        name: "Urban Jogger Pants",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1098&q=80",
        gender: "men",
        size: ["s", "m", "l", "xl"],
        color: "gray",
        category: "bottoms"
    },
    {
        id: 6,
        name: "Designer Blazer",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1036&q=80",
        gender: "women",
        size: ["s", "m"],
        color: "black",
        category: "outerwear"
    },
    {
        id: 7,
        name: "Premium Leather Jacket",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80",
        gender: "men",
        size: ["m", "l", "xl"],
        color: "black",
        category: "outerwear"
    },
    {
        id: 8,
        name: "Casual Summer Dress",
        price: 69.99,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=871&q=80",
        gender: "women",
        size: ["s", "m", "l"],
        color: "white",
        category: "dresses"
    }
];

// Display products in the grid
function displayProducts(productsToShow, gridId = 'products-grid') {
    const productsGrid = document.getElementById(gridId);
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.dataset.productId = product.id;
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">$${product.price}</p>
                <div class="product-actions">
                    <button class="btn">Add to Cart</button>
                    <button class="wishlist-btn">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
    
    // Update wishlist buttons based on current state
    if (window.urbanModeApp) {
        window.urbanModeApp.updateWishlistButtons();
    }
}

// Load new arrivals
function loadNewArrivals() {
    const newArrivals = products.filter(product => product.id <= 3);
    displayProducts(newArrivals, 'new-arrivals-grid');
}

// Initialize products on page load
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    loadNewArrivals();
});