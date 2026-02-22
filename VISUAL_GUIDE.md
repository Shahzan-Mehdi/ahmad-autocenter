# Ahmed Autoparts - Visual Guide & Quick Reference

## 🎨 Design Overview

### Color Scheme
```
Primary (Red):      #DC2626 ███
Dark (Black):       #000000 ███
Light (White):      #FFFFFF ███
Gray Shades:        #F3F4F6 to #111827
```

### Typography
```
Headings:    Bold, 24-48px
Subheading:  Semibold, 18-24px
Body:        Regular, 16px
Small:       Regular, 12-14px
```

---

## 📑 Site Navigation Map

```
HOME (/)
├── Hero Section
├── Categories Section
├── Why Choose Us
├── Testimonials
└── Footer with Links

PRODUCTS (/products)
├── Search Bar
├── Category Filters
├── Sort Options
├── Product Grid
└── Product Details

SERVICES (/services)
├── Service Cards
├── Pricing Tiers
├── Features List
└── FAQ Section

ABOUT (/about)
├── Company Story
├── Mission & Vision
├── Core Values
└── Contact CTA

CONTACT (/contact)
├── Contact Form
├── Business Info
├── Google Maps
└── FAQ Section

CART (/cart)
├── Cart Items
├── Quantity Controls
├── Order Summary
└── Payment Options

PRIVACY (/privacy)
└── Privacy Policy Text

TERMS (/terms)
└── Terms & Conditions
```

---

## 🎯 Page Layouts

### Home Page Layout
```
┌─────────────────────────────────┐
│         HEADER / NAV             │
├─────────────────────────────────┤
│                                 │
│     HERO SECTION (TALL)         │  60% height
│     - Tagline                   │
│     - CTAs                      │
│     - Background                │
│                                 │
├─────────────────────────────────┤
│   CATEGORIES GRID (3-4 cols)   │
├─────────────────────────────────┤
│   WHY CHOOSE US (4 features)   │
├─────────────────────────────────┤
│   TESTIMONIALS (3 cards)       │
├─────────────────────────────────┤
│          FOOTER                 │
└─────────────────────────────────┘
```

### Products Page Layout
```
┌─────────────────────────────────┐
│         HEADER / NAV             │
├──────┬──────────────────────────┤
│      │                          │
│FILTER│  PRODUCT GRID (2-4 cols)│
│ SIDE-│  ┌──┐┌──┐┌──┐┌──┐      │
│ BAR  │  │PC││PC││PC││PC│      │
│      │  └──┘└──┘└──┘└──┘      │
│      │  ┌──┐┌──┐┌──┐┌──┐      │
│      │  │PC││PC││PC││PC│      │
│      │  └──┘└──┘└──┘└──┘      │
│      │                          │
├──────┴──────────────────────────┤
│          FOOTER                 │
└─────────────────────────────────┘

Legend: PC = Product Card
```

### Contact Page Layout
```
┌─────────────────────────────────┐
│         HEADER / NAV             │
├──────┬──────────────────────────┤
│      │                          │
│ CONT-│  CONTACT FORM            │
│ ACT  │  ┌────────────────────┐  │
│ INFO │  │ Name Input         │  │
│      │  ├────────────────────┤  │
│      │  │ Email Input        │  │
│      │  ├────────────────────┤  │
│      │  │ Phone Input        │  │
│      │  ├────────────────────┤  │
│      │  │ Message Area       │  │
│      │  │                    │  │
│      │  └────────────────────┘  │
│      │                          │
├──────┴──────────────────────────┤
│       GOOGLE MAPS EMBED         │
├─────────────────────────────────┤
│          FAQ SECTION            │
├─────────────────────────────────┤
│          FOOTER                 │
└─────────────────────────────────┘
```

---

## 🛍️ Product Card Structure

```
┌──────────────────────────┐
│   Product Image (200x200)│
│  ┌────────────────────┐  │
│  │  [Discount Badge]  │  │
│  │  [Stock Badge]     │  │
│  └────────────────────┘  │
├──────────────────────────┤
│ Category Name (small)    │
├──────────────────────────┤
│ Product Name (bold)      │
├──────────────────────────┤
│ Short Description (gray) │
├──────────────────────────┤
│ ⭐⭐⭐⭐☆ (45 reviews)  │
├──────────────────────────┤
│ Price: ₹2,500            │
│ Original: ₹3,200 (line)  │
├──────────────────────────┤
│ [ADD TO CART Button]    │
└──────────────────────────┘
```

---

## 🎨 Component Hierarchy

```
App (Root)
├── Header
│   ├── Logo
│   ├── Navigation Menu
│   ├── Search Bar
│   ├── Cart Icon
│   └── Mobile Menu
│
├── Page Content
│   ├── Home Page
│   │   ├── HeroSection
│   │   ├── CategoriesSection
│   │   ├── WhyChooseUsSection
│   │   └── TestimonialsSection
│   │
│   ├── Products Page
│   │   ├── Filter Sidebar
│   │   └── ProductCard[] Grid
│   │
│   ├── Services/About/Contact
│   │   └── Specific Components
│   │
│   └── Cart Page
│       ├── Cart Items
│       └── Order Summary
│
├── Footer
│   ├── Company Info
│   ├── Quick Links
│   ├── Social Links
│   └── Contact Info
│
└── Zustand Store (Cart)
    ├── addToCart()
    ├── removeFromCart()
    └── updateQuantity()
```

---

## 📱 Responsive Breakpoints

### Mobile (320px - 640px)
```
┌────────────┐
│  HEADER    │ 100% width
├────────────┤
│   HERO     │ Full width, stacked
│            │
├────────────┤
│CATEGORIES │ 2 columns
│ 1  2      │
│ 3  4      │
├────────────┤
│  PRODUCTS  │ 1-2 columns
│   1  2     │
│   3  4     │
└────────────┘
```

### Tablet (641px - 1024px)
```
┌──────────────────┐
│     HEADER       │ Full width
├──────────────────┤
│      HERO        │ Full width
│                  │
├──────────────────┤
│ CATEGORIES 3COL  │
│ 1  2  3          │
│ 4  5  6          │
├──────────────────┤
│   PRODUCTS 2COL  │
│  LEFT | RIGHT    │
│  PROD | PROD     │
└──────────────────┘
```

### Desktop (1025px+)
```
┌─────────────────────────────────┐
│            HEADER               │
├──────┬──────────────────────────┤
│      │   PRODUCTS 3-4 COLUMNS   │
│ SIDE-│ ┌──┐┌──┐┌──┐┌──┐        │
│ BAR  │ │PC││PC││PC││PC│        │
│      │ └──┘└──┘└──┘└──┘        │
│      │ ┌──┐┌──┐┌──┐┌──┐        │
│      │ │PC││PC││PC││PC│        │
│      │ └──┘└──┘└──┘└──┘        │
├──────┴──────────────────────────┤
│          FOOTER                 │
└─────────────────────────────────┘
```

---

## 🔄 User Flow Diagram

```
ENTER WEBSITE
     │
     ├─→ Browse Home
     │        │
     │        ├─→ View Categories
     │        │
     │        ├─→ Read Testimonials
     │        │
     │        └─→ Learn Why Choose Us
     │
     ├─→ Go to Products
     │        │
     │        ├─→ Search Product
     │        │
     │        ├─→ Filter by Category
     │        │
     │        ├─→ View Product Details
     │        │
     │        └─→ Add to Cart ✓
     │                │
     │                └─→ View Cart
     │                     │
     │                     └─→ Order via WhatsApp
     │
     ├─→ Check Services
     │        │
     │        └─→ View Pricing & FAQ
     │
     ├─→ Read About Us
     │        │
     │        └─→ Learn Our Story
     │
     ├─→ Contact Us
     │        │
     │        ├─→ Fill Contact Form
     │        │
     │        ├─→ Call Direct
     │        │
     │        └─→ Chat on WhatsApp
     │
     └─→ Leave Website
```

---

## 💳 Shopping Cart Flow

```
PRODUCT PAGE
     │
     └─→ [Add to Cart]
            │
            ├─→ Item Added (notification)
            │
            ├─→ Cart Counter +1
            │
            └─→ User can continue shopping
                     │
                     ├─→ Or Go to Cart
                            │
                            ├─→ View Items
                            │
                            ├─→ Adjust Quantity
                            │
                            ├─→ Remove Items
                            │
                            ├─→ View Order Summary
                            │
                            └─→ [Order via WhatsApp]
                                    │
                                    └─→ WhatsApp Opens with
                                        Pre-filled Message
```

---

## 🎯 Key Interaction Points

### Header
- [Logo] → Home
- [Nav Links] → Different Pages
- [Search] → Product Search
- [Cart Icon] → Shopping Cart
- [Hamburger Menu] → Mobile Nav (< 768px)

### Product Cards
- [Image] → Hover (zoom effect)
- [Star Rating] → Show Reviews
- [+ to Cart] → Add Item
- [Price] → Show Discount

### Buttons
- [Primary Red] → Main CTA
- [White Border] → Secondary
- [Hover] → Darker shade
- [Click] → Brief scale animation

### Forms
- [Input Focus] → Red ring
- [Submit] → Loading state
- [Success] → Green confirmation
- [Error] → Red highlight

---

## 📊 Data Structure

### Product Object
```javascript
{
  id: 1,
  name: "Product Name",
  category: "Category",
  price: 2500,
  originalPrice: 3200,
  image: "url",
  description: "Full text",
  shortDesc: "Short text",
  availability: "In Stock",
  inStock: true,
  rating: 4.5,
  reviews: 23
}
```

### Cart Item Object
```javascript
{
  ...product,
  quantity: 2
}
```

### Testimonial Object
```javascript
{
  id: 1,
  name: "Name",
  role: "Role",
  message: "Message",
  rating: 5,
  image: "url"
}
```

---

## 🎨 Color Usage Guide

### Primary Red (#DC2626)
- Buttons
- Links
- Badges
- Icons
- Highlights
- Hover states

### Dark Black (#000000)
- Main text
- Headers
- Dark backgrounds
- Borders
- Dark theme sections

### Light White (#FFFFFF)
- Backgrounds
- Cards
- Text on dark
- Containers

### Gray Shades
- Secondary text
- Borders
- Disabled states
- Backgrounds
- Separators

---

## ✨ Animation Guide

### Hover Effects
- Buttons: Scale 105%, color change
- Cards: Shadow increase, border highlight
- Links: Color change, underline
- Images: Zoom 110%

### Transitions
- Duration: 300ms
- Easing: ease-in-out
- Properties: All (where applicable)

### Loading States
- Pulse animation
- Spinner for forms
- Progress bars for loading

---

## 📱 Mobile-First Features

✓ Touch-friendly tap targets (48px min)
✓ Readable font sizes (16px min)
✓ Easy form inputs
✓ Large buttons
✓ Clear call-to-actions
✓ Fast loading (< 3s)
✓ Mobile menu
✓ Responsive images

---

## 🔍 SEO Visual Elements

```
Page Structure:
┌─────────────────────┐
│     <H1> Title      │ One per page
├─────────────────────┤
│   <H2> Sections     │ Multiple
├─────────────────────┤
│   <H3> Subsections  │ As needed
├─────────────────────┤
│  <p> Body Text      │ Main content
├─────────────────────┤
│  <img alt="...">    │ Descriptive
├─────────────────────┤
│  <a href="#"> Links │ Internal
└─────────────────────┘

Meta Tags:
├─ Title (50-60 chars)
├─ Description (150-160 chars)
├─ OG Tags (Social)
├─ Twitter Tags (Social)
└─ Schema Markup (JSON-LD)
```

---

## 📊 Performance Dashboard

```
Metrics Target:
├─ FCP: < 1.8s
├─ LCP: < 2.5s
├─ FID: < 100ms
├─ CLS: < 0.1
├─ TTI: < 3.8s
├─ TTFB: < 600ms
└─ Speed Score: 90+/100
```

---

## 🎯 Conversion Points

1. **Homepage CTA** → "Shop Now" button
2. **Product Page** → "Add to Cart" button
3. **Cart** → "Order via WhatsApp"
4. **Contact** → Form submission
5. **Services** → "Get Quote" button
6. **About** → "Contact Us" link

---

**This visual guide helps understand the website layout and user interactions at a glance!**

*Last Updated: February 13, 2026*
