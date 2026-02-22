# 🚀 Ahmed Autoparts - Quick Reference Guide

## ⚡ Quick Start (2 Minutes)

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
# http://localhost:3000
```

## 📂 File Structure Quick Reference

| File/Folder | Purpose |
|---|---|
| `app/` | All pages and routes |
| `components/` | Reusable React components |
| `data/products.js` | Product, category, testimonial data |
| `store/cartStore.js` | Shopping cart state |
| `styles/globals.css` | Global CSS and Tailwind |
| `public/` | Static files (robots.txt, sitemap.xml) |

## 🔧 Common Tasks

### Add a New Product
**File**: `data/products.js`
```javascript
{
  id: 11,
  name: 'Product Name',
  category: 'Category Name',
  price: 1000,
  originalPrice: 1500,
  image: 'https://...',
  description: 'Description',
  shortDesc: 'Short desc',
  availability: 'In Stock',
  inStock: true,
  rating: 4.5,
  reviews: 10,
}
```

### Change Business Info
**Files**: `app/layout.jsx`, `components/Header.jsx`, `components/Footer.jsx`
- Phone: `+919876543210`
- Email: `info@ahmedautoparts.com`
- Address: `123 Main Street, Delhi`

### Change Color Theme
**File**: `tailwind.config.js`
```javascript
primary: '#DC2626',  // Red - Change this
dark: '#000000',     // Black
light: '#FFFFFF',    // White
```

### Add Navigation Link
**File**: `components/Header.jsx`
```javascript
const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/new-page', label: 'New Page' }, // Add here
];
```

### Create New Page
1. Create folder: `app/new-page/`
2. Create file: `app/new-page/page.jsx`
3. Add content and export component
4. Update navigation menu

## 📱 Pages Available

| Page | URL | Component |
|---|---|---|
| Home | `/` | `app/page.jsx` |
| Products | `/products` | `app/products/page.jsx` |
| Services | `/services` | `app/services/page.jsx` |
| About | `/about` | `app/about/page.jsx` |
| Contact | `/contact` | `app/contact/page.jsx` |
| Cart | `/cart` | `app/cart/page.jsx` |

## 🛠️ Commands

```bash
# Development
npm run dev          # Start dev server on http://localhost:3000

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint

# Clean
rm -rf .next         # Clear Next.js cache
rm -rf node_modules  # Clear dependencies
```

## 🎨 Component Examples

### Using ProductCard
```jsx
import ProductCard from '@/components/ProductCard';
import { productData } from '@/data/products';

<ProductCard product={productData[0]} />
```

### Using HeroSection
```jsx
import HeroSection from '@/components/HeroSection';

<HeroSection />
```

### Adding to Cart
```jsx
import useCartStore from '@/store/cartStore';

const { addToCart, cart } = useCartStore();
addToCart(product);
```

## 🎯 Features Checklist

- ✅ Home page with hero section
- ✅ Products page with filtering
- ✅ Shopping cart system
- ✅ About us page
- ✅ Services page
- ✅ Contact page with form
- ✅ Mobile responsive design
- ✅ WhatsApp integration
- ✅ SEO optimization
- ✅ Product ratings & reviews

## 📊 Data Structure

### Product Object
```javascript
{
  id: number,
  name: string,
  category: string,
  price: number,
  originalPrice: number,
  image: string,
  description: string,
  shortDesc: string,
  availability: string,
  inStock: boolean,
  rating: number,
  reviews: number,
}
```

### Testimonial Object
```javascript
{
  id: number,
  name: string,
  role: string,
  message: string,
  rating: number,
  image: string,
}
```

## 🌐 SEO Quick Checklist

- ✅ Meta titles & descriptions
- ✅ Schema markup included
- ✅ Robots.txt created
- ✅ Sitemap.xml created
- ✅ Mobile responsive
- ✅ Fast loading
- ✅ Image optimization
- ✅ Internal linking

## 🚀 Deployment Quick Steps

### Vercel
```bash
npm i -g vercel
vercel
# Follow prompts
```

### Netlify
1. Push to GitHub
2. Go to netlify.com
3. Click "New site from Git"
4. Select repo and deploy

## 📞 Contact Integration

**WhatsApp Link Format**:
```
https://wa.me/919876543210?text=Your%20message
```

**Phone Link**:
```
tel:+919876543210
```

**Email Link**:
```
mailto:info@ahmedautoparts.com
```

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---|---|
| Port 3000 in use | Use `npm run dev -- -p 3001` |
| Styles not working | Restart dev server |
| Images not loading | Check image URL and config |
| Cart not saving | Use localStorage persistence |
| Mobile menu not working | Check JavaScript console |

## 📚 Documentation Files

| File | Purpose |
|---|---|
| `README.md` | Project overview |
| `SETUP_GUIDE.md` | Detailed setup instructions |
| `DOCUMENTATION.md` | Complete documentation |
| `SEO_OPTIMIZATION.js` | SEO implementation guide |

## 💡 Tips & Tricks

1. **Use Next/Image for images** - Better performance
2. **Zustand for state** - Lightweight state management
3. **Tailwind CSS** - Utility-first styling
4. **Mobile-first** - Design mobile first, then scale up
5. **SEO matters** - Add meta tags on all pages

## 🎓 Learning Resources

- **Next.js**: https://nextjs.org/docs
- **React**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Zustand**: https://github.com/pmndrs/zustand

## 📈 Next Steps

1. ✅ Install and run locally
2. ✅ Customize business info
3. ✅ Add your products
4. ✅ Update images
5. ✅ Test functionality
6. ✅ Deploy to Vercel
7. ✅ Submit to Google
8. ✅ Monitor analytics

## 🆘 Need Help?

- **Documentation**: See DOCUMENTATION.md
- **Setup Issues**: See SETUP_GUIDE.md
- **SEO Help**: See SEO_OPTIMIZATION.js
- **Email**: info@ahmedautoparts.com
- **Phone**: +919876543210
- **WhatsApp**: +919876543210

---

**Last Updated**: February 13, 2026
**Version**: 1.0.0
**Status**: ✅ Production Ready
