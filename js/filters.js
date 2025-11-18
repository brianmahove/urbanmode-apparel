// Filter functionality
class ProductFilters {
    constructor() {
        this.filters = {
            gender: 'all',
            size: 'all',
            color: 'all',
            category: 'all',
            maxPrice: 200
        };
        this.init();
    }

    init() {
        this.setupFilterListeners();
        this.setupPriceRange();
    }

    setupFilterListeners() {
        // Filter options
        document.querySelectorAll('.filter-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const filterType = e.target.getAttribute('data-filter');
                const filterValue = e.target.getAttribute('data-value');
                
                // Remove active class from all options in the same filter group
                const parent = e.target.parentElement;
                parent.querySelectorAll('.filter-option').forEach(opt => {
                    opt.classList.remove('active');
                });
                
                // Add active class to clicked option
                e.target.classList.add('active');
                
                // Update filters
                this.filters[filterType] = filterValue;
                this.applyFilters();
            });
        });
    }

    setupPriceRange() {
        const priceRange = document.querySelector('.price-range');
        const priceDisplay = document.querySelector('.price-display');
        
        if (priceRange && priceDisplay) {
            priceRange.addEventListener('input', (e) => {
                const maxPrice = e.target.value;
                this.filters.maxPrice = parseFloat(maxPrice);
                priceDisplay.textContent = `$0 - $${maxPrice}`;
                this.applyFilters();
            });
        }
    }

    applyFilters() {
        const filteredProducts = products.filter(product => {
            // Gender filter
            if (this.filters.gender !== 'all' && product.gender !== this.filters.gender) {
                return false;
            }
            
            // Size filter
            if (this.filters.size !== 'all' && !product.size.includes(this.filters.size)) {
                return false;
            }
            
            // Color filter
            if (this.filters.color !== 'all' && product.color !== this.filters.color) {
                return false;
            }
            
            // Price filter
            if (product.price > this.filters.maxPrice) {
                return false;
            }
            
            return true;
        });
        
        // Display filtered products
        displayProducts(filteredProducts);
        
        // Show message if no products found
        const productsGrid = document.getElementById('products-grid');
        if (filteredProducts.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'no-results';
            noResults.innerHTML = `
                <h3>No products found</h3>
                <p>Try adjusting your filters to see more results.</p>
                <button class="btn" id="reset-filters">Reset All Filters</button>
            `;
            productsGrid.appendChild(noResults);
            
            document.getElementById('reset-filters').addEventListener('click', () => {
                this.resetFilters();
            });
        }
    }

    resetFilters() {
        // Reset all filters to default
        this.filters = {
            gender: 'all',
            size: 'all',
            color: 'all',
            category: 'all',
            maxPrice: 200
        };
        
        // Update UI
        document.querySelectorAll('.filter-option').forEach(option => {
            if (option.getAttribute('data-value') === 'all') {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
        
        document.querySelector('.price-range').value = 200;
        document.querySelector('.price-display').textContent = '$0 - $200';
        
        this.applyFilters();
    }
}

// Initialize filters when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.productFilters = new ProductFilters();
});