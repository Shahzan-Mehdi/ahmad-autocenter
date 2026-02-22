# Ahmed Autoparts - Genuine Bike Spare Parts Website

A modern, responsive, and SEO-friendly ecommerce website for Ahmed Autoparts - Your trusted source for genuine motorcycle spare parts in India.

## 📸 Website Preview

### 🏠 Home Page
![Home Page](./screenshots/home.png)

### 🛒 Products Page
![Products Page](./screenshots/products.png)

### 👨‍💼 Admin Dashboard
![Admin Dashboard](./screenshots/admin.png)

### 🔐 Login Page
![Login Page](./screenshots/login.png)

### 🛍 Cart Page
![Cart Page](./screenshots/cart.png)

### 📞 Contact Page
![Contact Page](./screenshots/contact.png



## 🌟 Features

### Core Features
- ✅ **Responsive Design** - Optimized for Mobile, Tablet, and Desktop
- ✅ **Modern UI** - Clean and professional design with Red, Black, and White theme
- ✅ **Fast Loading** - Built with Next.js for optimal performance
- ✅ **SEO Optimized** - Complete SEO implementation with meta tags and schema markup
- ✅ **Shopping Cart** - Fully functional shopping cart with Zustand state management
- ✅ **Product Filtering** - Filter by category and search functionality
- ✅ **WhatsApp Integration** - Quick order placement via WhatsApp
- ✅ **Responsive Navigation** - Mobile-friendly hamburger menu

### Pages

1. **Home Page**
   - Hero section with compelling tagline
   - Featured categories
   - Why Choose Us section
   - Customer testimonials
   - Call-to-action buttons

2. **Products Page**
   - Advanced filtering and sorting
   - Search functionality
   - 10 sample products across all categories
   - Product cards with ratings and prices
   - Add to cart functionality

3. **Services Page**
   - Retail sales information
   - Bulk order/Wholesale details
   - Genuine parts guarantee
   - Fast delivery information
   - Special discounts for mechanics
   - Pricing tiers

4. **About Us Page**
   - Company story and history
   - Mission and vision
   - Core values
   - Reasons to trust us
   - Experience highlights

5. **Contact Page**
   - Contact form (Name, Email, Phone, Subject, Message)
   - Shop address with Google Maps
   - Business hours
   - Direct phone and email links
   - WhatsApp chat integration
   - FAQ section

### Categories

- Engine Parts
- Brake System
- Clutch Plates
- Chains & Sprockets
- Headlights & Indicators
- Tyres & Tubes
- Batteries
- Oil & Lubricants
- Accessories

## 📊 Product Data

The website includes 10 demo products with:
- Product images
- Product names and descriptions
- Pricing and discounts
- Availability status
- Customer ratings and reviews
- Add to cart functionality

## 🛠️ Tech Stack

- **Frontend Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS 3
- **State Management**: Zustand
- **Icons**: React Icons
- **Image Optimization**: Next.js Image
- **Responsive Design**: React Responsive

## 📁 Project Structure

```
ahmed-autoparts/
├── app/
│   ├── layout.jsx           # Root layout with metadata
│   ├── page.jsx             # Home page
│   ├── products/
│   │   └── page.jsx         # Products page with filtering
│   ├── services/
│   │   └── page.jsx         # Services page
│   ├── about/
│   │   └── page.jsx         # About us page
│   ├── contact/
│   │   └── page.jsx         # Contact page
│   └── cart/
│       └── page.jsx         # Shopping cart page
├── components/
│   ├── Header.jsx           # Navigation header
│   ├── Footer.jsx           # Footer component
│   ├── HeroSection.jsx      # Hero section
│   ├── CategoriesSection.jsx # Categories grid
│   ├── WhyChooseUsSection.jsx # Why choose us
│   ├── TestimonialsSection.jsx # Testimonials
│   ├── ProductCard.jsx      # Product card component
│   └── CustomHead.jsx       # SEO head component
├── data/
│   └── products.js          # Product and category data
├── store/
│   └── cartStore.js         # Zustand cart store
├── styles/
│   └── globals.css          # Global styles
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn package manager

### Installation

1. **Navigate to project directory**
   ```bash
   cd ahmed-autoparts
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## 📱 Responsive Design

The website is fully responsive across all devices:
- **Desktop**: Full-featured layout with sidebar filters
- **Tablet**: Optimized grid and layout
- **Mobile**: Touch-friendly interface with mobile menu

## 🔍 SEO Features

- ✅ Meta titles and descriptions on all pages
- ✅ Schema markup for local business
- ✅ Structured data (JSON-LD)
- ✅ Open Graph tags for social sharing
- ✅ Canonical URLs
- ✅ Mobile-friendly design
- ✅ Fast loading times (Core Web Vitals optimized)
- ✅ Keyword optimization
- ✅ Semantic HTML structure

## 🎨 Design System

### Color Scheme
- **Primary**: #DC2626 (Red)
- **Dark**: #000000 (Black)
- **Light**: #FFFFFF (White)
- **Gray**: Multiple shades for contrast

### Typography
- **Font Family**: Segoe UI, Roboto, Sans-serif
- **Headings**: Bold, various sizes
- **Body**: Regular weight, readable sizes

### Components
- Cards with hover effects
- Buttons with multiple variants
- Form inputs with validation states
- Icons throughout for visual hierarchy

## 💳 Payment & Order Options

- WhatsApp Integration for quick orders
- Shopping cart for easy product selection
- Order summary with tax calculation
- Multiple payment methods supported
- Free shipping on orders above ₹2000

## 📞 Contact Information

- **Phone**: +91 98765 43210
- **Email**: info@ahmedautoparts.com
- **Address**: 123 Main Street, Delhi, India 110001
- **Business Hours**: 9 AM - 9 PM IST (Mon-Fri), 10 AM - 8 PM (Sat), 10 AM - 6 PM (Sun)

## 📈 Performance

- ⚡ Fast page load times
- 📦 Optimized images
- 🎯 Code splitting with Next.js
- 🔄 Efficient state management
- 📱 Mobile-first approach

## 🔐 Security

- HTTPS ready for deployment
- Secure form submissions
- Data privacy protection
- No sensitive data stored locally

## 🚢 Deployment Options

### Vercel (Recommended for Next.js)
```bash
npm install -g vercel
vercel
```

### Netlify
- Connect your GitHub repository
- Configure build settings
- Deploy automatically on git push

### Traditional Hosting
```bash
npm run build
# Upload 'out' and '.next' folders to server
npm start
```

## 📄 License

This project is proprietary to Ahmed Autoparts. All rights reserved.

## 👨‍💼 Support

For support and inquiries:
- **Phone**: +91 98765 43210
- **Email**: info@ahmedautoparts.com
- **WhatsApp**: Direct chat available
- **Website**: www.ahmedautoparts.com

---

**Made with ❤️ for Ahmed Autoparts**
