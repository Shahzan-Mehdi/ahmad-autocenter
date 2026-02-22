# ⚡ Ahmed Autoparts - Quick Commands & Shortcuts

## 🚀 Essential Commands

### Installation & Setup
```bash
# Install dependencies
npm install

# Or with yarn
yarn install
```

### Development
```bash
# Start development server
npm run dev

# Visit in browser
http://localhost:3000

# Stop server
Ctrl + C
```

### Building & Production
```bash
# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## 🔧 Environment Setup

### Create .env File
```bash
# Copy example to .env.local
cp .env.example .env.local

# Edit with your details
# Phone, email, business name, etc.
```

### Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_BUSINESS_PHONE=+919876543210
NEXT_PUBLIC_BUSINESS_EMAIL=info@ahmedautoparts.com
NEXT_PUBLIC_BUSINESS_ADDRESS=123 Main Street, Delhi, India 110001
NEXT_PUBLIC_BUSINESS_WHATSAPP=919876543210
```

---

## 📂 Important File Paths

### Quick Access
```
Home Page:              app/page.jsx
Products Page:          app/products/page.jsx
Services Page:          app/services/page.jsx
About Page:             app/about/page.jsx
Contact Page:           app/contact/page.jsx
Cart Page:              app/cart/page.jsx

Header:                 components/Header.jsx
Footer:                 components/Footer.jsx
Product Card:           components/ProductCard.jsx

Product Data:           data/products.js
Cart Store:             store/cartStore.js

Colors & Theme:         tailwind.config.js
Global Styles:          styles/globals.css
```

---

## 🎨 Customization Commands

### Change Colors
```javascript
// File: tailwind.config.js
colors: {
  primary: '#DC2626',  // Change this
  dark: '#000000',
  light: '#FFFFFF',
}
```

### Update Business Info
```javascript
// File: .env.local
NEXT_PUBLIC_BUSINESS_PHONE=YOUR_PHONE
NEXT_PUBLIC_BUSINESS_EMAIL=YOUR_EMAIL
NEXT_PUBLIC_BUSINESS_ADDRESS=YOUR_ADDRESS
```

### Add New Product
```javascript
// File: data/products.js
{
  id: 11,
  name: 'Your Product',
  category: 'Category Name',
  price: 1000,
  originalPrice: 1500,
  image: 'image-url',
  description: 'Description',
  shortDesc: 'Short text',
  availability: 'In Stock',
  inStock: true,
  rating: 4.5,
  reviews: 10,
}
```

### Add New Page
```bash
# Create new directory
mkdir app/yourpage

# Create page.jsx
cat > app/yourpage/page.jsx << 'EOF'
export default function YourPage() {
  return (
    <main>
      Your content here
    </main>
  );
}
EOF
```

---

## 🐛 Debugging Commands

### Check for Errors
```bash
# Run linter
npm run lint

# Check build
npm run build
```

### Debug in Browser
```bash
# Open browser console
F12 or Right-click → Inspect

# Check for errors in Console tab
# Check Network tab for load times
# Check Sources tab for breakpoints
```

### Common Issues
```bash
# Port 3000 already in use
npm run dev -- -p 3001

# Clear cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## 📁 File Operations

### View Directory Structure
```bash
# List all files
ls -la

# Show tree structure (if installed)
tree

# Find specific file
find . -name "*.jsx"
```

### Edit Files
```bash
# Edit in VS Code
code filename.jsx

# Or use any text editor
nano filename.jsx
```

---

## 🌐 Deployment Commands

### Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Visit URL provided
```

### Deploy to Netlify
```bash
# Build first
npm run build

# Push to GitHub
git add .
git commit -m "message"
git push origin main

# Then deploy via netlify.com UI
```

### Traditional Hosting
```bash
# Build
npm run build

# Upload .next/ and node_modules/
# Then run:
npm start
```

---

## 📊 Performance Monitoring

### Check Page Speed
```bash
# Use Google PageSpeed Insights
# https://pagespeed.web.dev

# Paste your URL and analyze
```

### Monitor Performance Locally
```bash
# Use browser DevTools
# Performance tab → Record → Interact → Stop

# Analyze the results
```

---

## 🔍 SEO Checks

### Verify SEO
```bash
# Use SEO analysis tools
# https://www.seobest.com/tools/seo-checker
# https://www.woorank.com
# https://moz.com/pro

# Check meta tags:
# Open page source (Ctrl+U)
# Look for <title>, <meta>
```

### Submit Sitemap
```
1. Visit Google Search Console
2. Go to Sitemaps
3. Add: https://yourdomain.com/sitemap.xml
4. Submit
```

---

## 📱 Mobile Testing

### Test on Mobile
```bash
# Using DevTools
1. Open DevTools (F12)
2. Click device icon
3. Select mobile device
4. Test responsive design

# Using actual device
1. Find local IP: ipconfig (Windows) or ifconfig (Mac/Linux)
2. Visit http://YOUR_IP:3000 on mobile
```

### Testing Checklist
```
✓ Header responsive
✓ Navigation menu works
✓ Products display correctly
✓ Cart functions properly
✓ Forms are usable
✓ Images load
✓ Loading is fast
```

---

## 🔄 Git Commands

### Initialize Repository
```bash
# Initialize git
git init

# Add remote (if using GitHub)
git remote add origin https://github.com/username/ahmed-autoparts

# First commit
git add .
git commit -m "Initial commit"
git push -u origin main
```

### Regular Updates
```bash
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "Your message"

# Push
git push origin main
```

---

## 🚀 Quick Shortcuts

### Common Workflows

**Start Development**
```bash
cd ahmed-autoparts
npm install
npm run dev
# Visit http://localhost:3000
```

**Make Changes**
```bash
# Edit file
# Changes auto-save in browser
# Dev server watches for changes
```

**Build for Production**
```bash
npm run build
npm start
# Test production build
```

**Deploy to Vercel**
```bash
vercel
# Follow prompts
# Done!
```

---

## 📝 Documentation Quick Links

| Task | Document | Command |
|------|----------|---------|
| Get Started | README.md | `cat README.md` |
| Installation | SETUP_GUIDE.md | `cat SETUP_GUIDE.md` |
| Technical Info | DOCUMENTATION.md | `cat DOCUMENTATION.md` |
| Features | FEATURES.md | `cat FEATURES.md` |
| Design Guide | VISUAL_GUIDE.md | `cat VISUAL_GUIDE.md` |
| SEO Info | SEO_OPTIMIZATION.js | `cat SEO_OPTIMIZATION.js` |
| File Index | INDEX.md | `cat INDEX.md` |
| Status | COMPLETION_STATUS.md | `cat COMPLETION_STATUS.md` |

---

## 🎯 Customization Checklist

```bash
# 1. Setup
cp .env.example .env.local
# Edit .env.local with your details

# 2. Change Theme
# Edit tailwind.config.js
# Change primary color

# 3. Add Products
# Edit data/products.js
# Add your products

# 4. Update Business Info
# Edit components/Header.jsx
# Edit components/Footer.jsx
# Update phone, email, address

# 5. Test
npm run dev
# Visit http://localhost:3000

# 6. Build & Deploy
npm run build
vercel
# Follow prompts
```

---

## 💡 Pro Tips

### Speed Up Development
```bash
# Use VS Code for best experience
# Install extensions:
# - ES7+ React/Redux/React-Native snippets
# - Tailwind CSS IntelliSense
# - Prettier

# Format code on save
# Settings → Format On Save
```

### Browser DevTools
```bash
# F12 opens DevTools
# Ctrl+Shift+I alternative
# Right-click → Inspect

# Useful tabs:
# - Console: Errors & logs
# - Network: Load times
# - Performance: Speed
# - Sources: Debugging
```

### VS Code Commands
```bash
# Open command palette
Ctrl+Shift+P

# Quick open file
Ctrl+P

# Find in file
Ctrl+F

# Replace in file
Ctrl+H

# Format document
Shift+Alt+F

# Go to line
Ctrl+G
```

---

## 📞 Troubleshooting Commands

### Port Already in Use
```bash
# Find process on port 3000
netstat -ano | findstr :3000

# Kill process (Windows)
taskkill /PID <PID> /F

# Or use different port
npm run dev -- -p 3001
```

### Clear Cache
```bash
# NPM cache
npm cache clean --force

# Next.js cache
rm -rf .next

# Full reset
rm -rf node_modules package-lock.json
npm install
```

### Module Errors
```bash
# Reinstall dependencies
npm install

# Check if module exists
ls node_modules/module-name

# Update npm
npm install -g npm@latest
```

---

## 🎓 Learning Resources

### Official Documentation
- Next.js: https://nextjs.org/docs
- React: https://react.dev
- Tailwind: https://tailwindcss.com/docs
- Zustand: https://github.com/pmndrs/zustand

### Video Tutorials
- Search "Next.js tutorial" on YouTube
- Search "Tailwind CSS tutorial"
- Search "React shopping cart"

### Community
- GitHub Issues
- Stack Overflow
- Reddit: /r/nextjs

---

## ✅ Pre-Deployment Checklist

```bash
# 1. Test locally
npm run dev
# Check all pages, forms, cart

# 2. Build production
npm run build
# Ensure no errors

# 3. Lint code
npm run lint
# Fix any issues

# 4. Test production build
npm start
# Verify it works

# 5. Check performance
# Use browser DevTools or PageSpeed Insights

# 6. Test mobile
# Use device mode or actual phone

# 7. Verify SEO
# Check meta tags in page source

# 8. Deploy
vercel
# Follow prompts

# 9. Monitor
# Set up Google Analytics
# Monitor performance
```

---

## 🚀 One-Line Quick Start

```bash
cd ahmed-autoparts && npm install && npm run dev
```

Then visit: **http://localhost:3000**

---

## 📞 Support

Having issues? 

1. **Check Documentation**: Read relevant .md files
2. **Check Errors**: Open browser console (F12)
3. **Check Network**: See if assets load
4. **Troubleshoot**: Use debugging commands above

---

## 🎉 You're All Set!

You now have all the commands and shortcuts needed to:
- ✅ Develop locally
- ✅ Customize the site
- ✅ Test thoroughly
- ✅ Deploy to production
- ✅ Monitor performance
- ✅ Fix issues

**Happy coding!** 🚀

---

**Version**: 1.0.0
**Last Updated**: February 13, 2026
