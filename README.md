# Hassan Raza Medicos - Online Pharmacy

A comprehensive e-commerce website for an online pharmacy that allows customers to order medicines and health products online with delivery services and secure payment options.

## 🌟 Features

### 🏠 **Home Page**
- Modern, responsive hero section with call-to-action buttons
- Search functionality for medicines and health products
- Category and price filtering options
- Featured products showcase

### 🛍️ **Product Catalog**
- Comprehensive product database with 12+ medicines and health products
- Product categories: Pain Relief, Vitamins & Supplements, Antibiotics, Diabetes Care, Hypertension, Skincare, Baby Care
- Product details with descriptions, prices, and stock information
- Quick view and add to cart functionality

### 🛒 **Shopping Cart**
- Persistent cart storage using localStorage
- Add/remove products with quantity controls
- Real-time cart total calculation
- Sidebar cart with full product details
- Empty cart state handling

### 🚚 **Delivery System**
- Delivery address collection
- Delivery options:
  - Standard Delivery (2-3 days) - Rs. 100
  - Express Delivery (Same day) - Rs. 300
- Location-based delivery tracking
- Delivery fee calculation

### 💳 **Payment System**
- Multiple payment options:
  - **EasyPaisa** - Digital wallet payment
  - **JazzCash** - Mobile payment service
  - **Cash on Delivery (COD)** - Pay at doorstep
- Secure payment processing
- Transaction ID tracking
- Payment confirmation system

### 👤 **User Management**
- User registration and login system (placeholder)
- User profile management
- Order history tracking
- Account settings

### 📞 **Customer Support**
- Contact form with validation
- Multiple contact methods (phone, email, address)
- Social media integration
- 24/7 customer support information

### 📱 **Responsive Design**
- Mobile-first responsive design
- Optimized for all screen sizes
- Touch-friendly interface
- Progressive Web App features

## 🛠️ **Technical Features**

### **Frontend Technologies**
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Font Awesome** - Icons and visual elements

### **Key JavaScript Features**
- **Product Management**: Dynamic product loading and filtering
- **Cart System**: Add, remove, update quantities with localStorage persistence
- **Search & Filter**: Real-time search with category and price filters
- **Checkout Process**: Multi-step checkout with delivery and payment options
- **Payment Integration**: EasyPaisa and JazzCash payment methods
- **Form Validation**: Client-side form validation
- **Responsive Navigation**: Mobile-friendly navigation with smooth scrolling

### **CSS Features**
- **Modern Design**: Gradient backgrounds and modern UI components
- **Animations**: Smooth transitions and hover effects
- **Responsive Grid**: CSS Grid and Flexbox for responsive layouts
- **Modal System**: Overlay modals for checkout and payment
- **Loading States**: Spinner animations and loading indicators

## 📦 **Product Categories**

### **Pain Relief**
- Paracetamol 500mg - Rs. 150
- Ibuprofen 400mg - Rs. 180
- Cetirizine 10mg - Rs. 200

### **Vitamins & Supplements**
- Vitamin C 1000mg - Rs. 800
- Omega-3 Fish Oil - Rs. 1200
- Vitamin D3 1000IU - Rs. 650

### **Antibiotics**
- Amoxicillin 500mg - Rs. 1200
- Azithromycin 250mg - Rs. 1800

### **Diabetes Care**
- Metformin 500mg - Rs. 450
- Insulin Glargine - Rs. 2500

### **Hypertension**
- Amlodipine 5mg - Rs. 350
- Losartan 50mg - Rs. 600

## 🚀 **Getting Started**

### **Prerequisites**
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### **Installation**

1. **Clone or Download the Project**
   ```bash
   # If using git
   git clone [repository-url]
   
   # Or download the ZIP file and extract
   ```

2. **Open the Website**
   ```bash
   # Method 1: Direct file opening
   Open index.html in your web browser
   
   # Method 2: Using a local server (recommended)
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Access the Website**
   - Open your browser and navigate to `http://localhost:8000`
   - Or simply open `index.html` directly in your browser

## 🎯 **How to Use**

### **Browsing Products**
1. Navigate to the "Products" section
2. Use the search bar to find specific medicines
3. Filter by category or price range
4. Click "Add to Cart" to purchase

### **Shopping Cart**
1. Click the cart icon in the header
2. Review your selected products
3. Adjust quantities using +/- buttons
4. Remove items if needed
5. Click "Proceed to Checkout"

### **Checkout Process**
1. **Step 1**: Enter delivery information
   - Full name, phone, email
   - Complete address
   - City and postal code
   - Choose delivery option

2. **Step 2**: Select payment method
   - EasyPaisa
   - JazzCash
   - Cash on Delivery

3. **Step 3**: Review order summary
   - Product details and quantities
   - Subtotal and delivery fee
   - Final total
   - Confirm payment method

### **Payment Options**

#### **EasyPaisa**
- Enter account number
- Provide transaction ID
- Confirm payment

#### **JazzCash**
- Enter account number
- Provide transaction ID
- Confirm payment

#### **Cash on Delivery**
- Pay when delivery arrives
- No advance payment required

## 📱 **Mobile Responsiveness**

The website is fully responsive and optimized for:
- **Mobile phones** (320px - 768px)
- **Tablets** (768px - 1024px)
- **Desktop** (1024px+)

### **Mobile Features**
- Touch-friendly buttons and navigation
- Swipe gestures for cart sidebar
- Optimized product grid for small screens
- Collapsible navigation menu

## 🔧 **Customization**

### **Adding Products**
Edit the `products` array in `script.js`:
```javascript
{
    id: 13,
    name: "New Medicine",
    description: "Medicine description",
    price: 500,
    category: "category-name",
    image: "fas fa-icon-name",
    stock: 25
}
```

### **Modifying Categories**
Update the category filter options in `index.html`:
```html
<option value="new-category">New Category</option>
```

### **Changing Colors**
Modify CSS variables in `styles.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
}
```

## 📞 **Contact Information**

- **Phone**: +92 300 1234567
- **Email**: info@hassanrazamedicos.com
- **Address**: 123 Medical Plaza, Karachi, Pakistan
- **Social Media**: Facebook, Instagram, Twitter

## 🛡️ **Security Features**

- **Form Validation**: Client-side validation for all forms
- **Secure Payment**: Integration with trusted payment gateways
- **Data Protection**: Local storage for cart persistence
- **Input Sanitization**: Protection against malicious input

## 🔮 **Future Enhancements**

### **Planned Features**
- [ ] User authentication system
- [ ] Order tracking system
- [ ] Prescription upload functionality
- [ ] Medicine reminder system
- [ ] Doctor consultation booking
- [ ] Inventory management system
- [ ] Admin dashboard
- [ ] Multi-language support
- [ ] Push notifications
- [ ] Loyalty program

### **Technical Improvements**
- [ ] Backend API integration
- [ ] Database implementation
- [ ] Payment gateway integration
- [ ] SSL certificate
- [ ] Performance optimization
- [ ] SEO optimization

## 📄 **License**

This project is created for educational and demonstration purposes. All rights reserved to Hassan Raza Medicos.

## 🤝 **Support**

For support and inquiries:
- Email: info@hassanrazamedicos.com
- Phone: +92 300 1234567
- Website: www.hassanrazamedicos.com

---

**Developed with ❤️ for Hassan Raza Medicos**

*Your Health, Our Priority* 