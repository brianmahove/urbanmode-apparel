// Navigation functionality
class Navigation {
    constructor() {
        this.init();
    }

    init() {
        this.setupMobileMenu();
        this.setupNavigationLinks();
        this.setupCollectionButtons();
        this.setupContactForm();
        this.setupScrollListener();
    }

    setupMobileMenu() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navMenu = document.querySelector('nav ul');

        if (mobileMenuBtn && navMenu) {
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
    }

    setupNavigationLinks() {
        const navLinks = document.querySelectorAll('nav a');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href');
                
                if (target === '#') {
                    // Scroll to top for home
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } else if (target.startsWith('#')) {
                    // Scroll to section
                    const section = document.querySelector(target);
                    if (section) {
                        const headerHeight = document.querySelector('header').offsetHeight;
                        const sectionTop = section.offsetTop - headerHeight - 20;
                        
                        window.scrollTo({
                            top: sectionTop,
                            behavior: 'smooth'
                        });
                    }
                }
                
                // Update active state
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    setupCollectionButtons() {
        document.querySelectorAll('[data-collection]').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const collection = e.target.getAttribute('data-collection');
                this.filterByCollection(collection);
            });
        });
    }

    setupContactForm() {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactForm();
            });
        }
    }

    setupScrollListener() {
        window.addEventListener('scroll', () => {
            this.updateActiveNavLink();
        });

        // Initialize active nav link
        this.updateActiveNavLink();
    }

    filterByCollection(collection) {
        // Update filter buttons to show the selected collection
        const filterButtons = document.querySelectorAll('.filter-option[data-filter="gender"]');
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-value') === collection) {
                btn.classList.add('active');
            }
        });

        // Update filters and apply
        const filteredProducts = products.filter(product => 
            collection === 'all' || product.gender === collection
        );
        displayProducts(filteredProducts);

        // Scroll to products section
        const productsSection = document.querySelector('.products-section');
        const headerHeight = document.querySelector('header').offsetHeight;
        const sectionTop = productsSection.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });

        // Update navigation active state
        document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
        document.querySelector('nav a[href="#shop"]').classList.add('active');
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav a');
        const scrollPosition = window.scrollY + 100;

        // Find current section
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            
            if (href === '#' && !currentSection) {
                link.classList.add('active');
            } else if (href === `#${currentSection}`) {
                link.classList.add('active');
            } else if (href === '#shop' && currentSection === 'new-arrivals') {
                link.classList.add('active');
            }
        });
    }

    handleContactForm() {
        const form = document.getElementById('contact-form');
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const subject = document.getElementById('contact-subject').value;
        const message = document.getElementById('contact-message').value;

        // Simple validation
        if (!name || !email || !subject || !message) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        if (!this.validateEmail(email)) {
            this.showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate form submission
        this.showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        
        // Reset form
        form.reset();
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
}

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.navigation = new Navigation();
});