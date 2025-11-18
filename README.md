# UrbanMode Apparel - Professional Clothing Store

A modern, responsive e-commerce website for UrbanMode Apparel featuring a sleek minimalist design with complete shopping functionality.

## 🚀 Features

### Core E-commerce Functionality
- **Product Catalog** - Display products with images, prices, and descriptions
- **Shopping Cart** - Add/remove items, quantity controls, persistent storage
- **Wishlist** - Save favorite items for later
- **Product Filtering** - Filter by gender, size, color, and price range
- **Search** - Real-time product search with suggestions

### User Experience
- **Responsive Design** - Mobile-first approach works on all devices
- **Smooth Navigation** - Single-page application with smooth scrolling
- **Modal System** - Login, cart, wishlist, and search modals
- **Notifications** - Toast notifications for user actions
- **Newsletter Popup** - Automated subscription prompt

### User Account Features
- **User Authentication** - Login/signup functionality
- **Order Tracking** - Track order status with timeline
- **Order History** - View past orders and details
- **Account Management** - User profile and preferences

### Design & UI/UX
- **Minimalist Urban Aesthetic** - Black, white, and silver color scheme
- **Modern Typography** - Clean, readable fonts (Inter, Helvetica Neue)
- **Professional Layout** - Grid-based design with ample white space
- **Interactive Elements** - Hover effects, transitions, and animations

## 📁 Project Structure

```
urbanmode-apparel/
│
├── index.html                 # Main HTML file
├── css/
│   ├── style.css             # Main stylesheet
│   └── responsive.css        # Responsive styles
├── js/
│   ├── main.js               # Core application logic
│   ├── products.js           # Product data and display
│   ├── filters.js            # Product filtering functionality
│   ├── cart.js               # Shopping cart and wishlist
│   └── navigation.js         # Navigation and routing
└── README.md                 # Project documentation
```

## 🛠️ Technical Implementation

### Frontend Technologies
- **HTML5** - Semantic markup structure
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)** - Modular, object-oriented programming
- **Font Awesome** - Icon library for UI elements

### Key JavaScript Classes
- **UrbanModeApp** - Main application controller
- **Cart** - Shopping cart and wishlist management
- **ProductFilters** - Product filtering and search
- **Navigation** - Routing and mobile menu handling

### Data Management
- **Local Storage** - Persistent cart, wishlist, and user data
- **Product Data** - Structured product catalog with categories
- **User Sessions** - Login state and order history

## 🎨 Design System

### Color Palette
- **Primary Black** - `#000000`
- **Secondary Black** - `#1a1a1a`
- **Primary White** - `#ffffff`
- **Silver** - `#e8e8e8`
- **Light Gray** - `#f5f5f5`
- **Accent Gray** - `#888888`
- **Highlight** - `#d4af37` (Gold)

### Typography
- **Headings** - Montserrat/Poppins (Bold weights)
- **Body Text** - Inter/Lato (Regular weight)
- **Font Sizes** - Responsive scaling from mobile to desktop

### Spacing System
- **XS** - `0.5rem`
- **SM** - `1rem`
- **MD** - `2rem`
- **LG** - `3rem`
- **XL** - `5rem`

## 📱 Responsive Breakpoints

- **Mobile**: 0px - 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px and above

## 🚀 Getting Started

### Prerequisites
- Modern web browser with JavaScript enabled
- Local server for development (optional)

### Installation
1. Clone or download the project files
2. Ensure all files maintain the directory structure:
   ```
   urbanmode-apparel/
   ├── index.html
   ├── css/
   │   ├── style.css
   │   └── responsive.css
   ├── js/
   │   ├── main.js
   │   ├── products.js
   │   ├── filters.js
   │   ├── cart.js
   │   └── navigation.js
   └── README.md
   ```

3. Open `index.html` in a web browser
4. No build process or dependencies required

### Development
- All CSS is vanilla CSS3 with modern features
- JavaScript uses ES6+ features (classes, modules, arrow functions)
- No external dependencies beyond Font Awesome CDN

## 🛒 E-commerce Features Detail

### Product Management
- 8 sample products with realistic data
- Categories: Tops, Bottoms, Outerwear, Dresses
- Gender filtering: Men, Women, All
- Size options: S, M, L, XL
- Color options: Black, White, Gray

### Shopping Cart
- Add/remove products
- Quantity adjustments
- Persistent storage across sessions
- Real-time total calculation
- Visual feedback for user actions

### User Experience
- Smooth animations and transitions
- Loading states and feedback
- Error handling and validation
- Mobile-optimized interactions

## 🔧 Customization

### Adding New Products
Edit the `products` array in `js/products.js`:

```javascript
{
    id: 9,
    name: "New Product Name",
    price: 99.99,
    image: "path/to/image.jpg",
    gender: "men", // or "women"
    size: ["s", "m", "l", "xl"],
    color: "black", // or "white", "gray"
    category: "category-name"
}
```

### Modifying Styles
- Update CSS variables in `css/style.css` for theme changes
- Modify component styles in respective CSS files
- Adjust responsive breakpoints in `css/responsive.css`

### Extending Functionality
- Add new JavaScript modules for additional features
- Extend existing classes with new methods
- Integrate with backend APIs by modifying data handling

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

This project is for demonstration purposes. Feel free to use as a starting point for your own e-commerce projects.

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For questions or issues:
1. Check the browser console for errors
2. Verify all file paths are correct
3. Ensure JavaScript is enabled in your browser
4. Check that all files are properly linked in `index.html`

---

**UrbanMode Apparel** - Elevating urban fashion with premium quality and minimalist design since 2025.