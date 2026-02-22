# Ahmed Autoparts - Quick Start Guide

## Installation & Setup

### 1. Prerequisites
Make sure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager

### 2. Install Dependencies

```bash
cd ahmed-autoparts
npm install
```

### 3. Environment Configuration

Create a `.env.local` file by copying `.env.example`:

```bash
cp .env.example .env.local
```

Update the configuration as needed for your business.

### 4. Run Development Server

```bash
npm run dev
```

The website will be available at `http://localhost:3000`

### 5. Build for Production

```bash
npm run build
npm start
```

## 🎯 Key Features Overview

### Product Management
- Add/edit products by modifying `data/products.js`
- Support for 9 different product categories
- Automatic pricing and discount calculation
- Stock status management

### Shopping Cart
- Items persist in local storage (can be upgraded to backend)
- Real-time cart updates
- Quantity adjustment
- Remove items functionality

### WhatsApp Integration
- Direct order links: `https://wa.me/[PHONE_NUMBER]`
- Pre-filled message templates with cart details
- Click-to-chat functionality throughout the site

### SEO Optimization
- Automatic sitemap generation
- Meta tags on all pages
- Schema markup for local business
- Open Graph tags for social sharing
- Mobile-friendly design

## 📝 Customization Guide

### 1. Update Business Information

Edit `data/products.js` and components to update:
- Business name and tagline
- Contact details
- Address and hours
- Product catalog

### 2. Customize Colors

Edit `tailwind.config.js` to modify the color theme:

```javascript
colors: {
  primary: '#DC2626', // Change red to your brand color
  dark: '#000000',    // Change black if needed
  light: '#FFFFFF',   // Change white if needed
}
```

### 3. Add More Products

Add new products to `data/products.js`:

```javascript
{
  id: 11,
  name: 'Your Product Name',
  category: 'Category Name',
  price: 1000,
  originalPrice: 1500,
  image: 'image-url',
  description: 'Product description',
  shortDesc: 'Short description',
  availability: 'In Stock',
  inStock: true,
  rating: 4.5,
  reviews: 10,
}
```

### 4. Modify Pages

All page content is in the `app/` directory:
- `app/page.jsx` - Home page
- `app/products/page.jsx` - Products page
- `app/about/page.jsx` - About page
- `app/services/page.jsx` - Services page
- `app/contact/page.jsx` - Contact page

### 5. Update Testimonials

Edit testimonials in `data/products.js`:

```javascript
{
  id: 1,
  name: 'Customer Name',
  role: 'Role/Profession',
  message: 'Their testimonial message',
  rating: 5,
  image: 'avatar-url',
}
```

## 🚀 Deployment

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Go to `vercel.com` and sign up
3. Click "New Project" and import your GitHub repo
4. Click "Deploy"

```bash
npm install -g vercel
vercel
```

### Option 2: Netlify

1. Push your code to GitHub
2. Go to `netlify.com` and sign up
3. Click "New site from Git"
4. Select your GitHub repo
5. Click "Deploy"

### Option 3: Traditional Hosting

1. Build the project: `npm run build`
2. Upload the `.next` folder to your server
3. Run: `npm start`

## 📊 Analytics Setup

### Google Analytics

Add to `app/layout.jsx`:

```javascript
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=GA_ID"
></script>
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'GA_ID');
    `,
  }}
/>
```

## 🔧 Advanced Configuration

### Adding Payment Gateway

To add payment processing:

1. **Razorpay Integration**
   - Sign up at razorpay.com
   - Install: `npm install razorpay`
   - Add payment button to cart page

2. **PhonePe Integration**
   - Register at phonepe.com
   - Follow their SDK documentation
   - Integrate with order form

### Database Integration

To add a backend database:

1. **Firebase** (Recommended for quick setup)
   ```bash
   npm install firebase
   ```

2. **MongoDB**
   ```bash
   npm install mongoose
   ```

3. **PostgreSQL**
   ```bash
   npm install pg
   ```

### Admin Panel

To create an admin panel for product management:

1. Create `app/admin/` directory
2. Add protected routes with authentication
3. Build forms to add/edit products
4. Save to database instead of hardcoded data

## 📱 Mobile App

To convert to a mobile app:

1. **React Native**
   ```bash
   npx create-expo-app ahmed-autoparts-mobile
   ```

2. **Flutter** (Dart)
   - Create separate Flutter project
   - Share API with web version

## 🔐 Security Best Practices

- ✅ Use HTTPS in production
- ✅ Validate all form inputs
- ✅ Sanitize user data
- ✅ Use environment variables for secrets
- ✅ Enable CORS properly
- ✅ Implement rate limiting
- ✅ Add authentication for admin panel

## 📞 Support & Help

For issues and questions:
- Check GitHub documentation
- Review Next.js docs: https://nextjs.org/docs
- Contact: info@ahmedautoparts.com
- WhatsApp: +919876543210

## 📚 Additional Resources

- **Next.js Documentation**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **React Documentation**: https://react.dev
- **Zustand Guide**: https://github.com/pmndrs/zustand

---

**Happy coding! 🚀**
