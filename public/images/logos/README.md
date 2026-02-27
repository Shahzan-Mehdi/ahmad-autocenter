# Ahmad Autocenter Logo

## Instructions to Add Your Logo

1. **Save your logo image** with the filename: `ahmad-autocenter-logo.png`
2. **Place it in this folder** (public/images/logos/)
3. **Recommended specifications:**
   - Format: PNG with transparent background (recommended)
   - Size: 200x200 pixels or larger
   - Dimensions: Square or rectangular format
   - The logo will automatically scale to fit the header

## Logo Usage Locations

Your logo will appear in:
1. **Header** - Top left of all pages (64x64px display size)
2. **Browser Tab** - As the favicon (shown in browser tab)
3. **Mobile Menu** - On small screen devices

## Steps to Add the Logo

1. Open your Ahmad Autocenter logo in an image editor
2. Export/Save it as `ahmad-autocenter-logo.png`
3. Place the file in: `public/images/logos/`
4. Restart the development server (`npm run dev`)
5. Hard refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)
6. The new logo will appear throughout the website!

## Logo Specifications Used in Code

```jsx
// Header Logo (64x64px)
<Image
  src="/images/logos/ahmad-autocenter-logo.png"
  alt="Ahmad Autocenter Logo"
  width={64}
  height={64}
/>

// Favicon (appears in browser tab)
<link rel="icon" href="/images/logos/ahmad-autocenter-logo.png" />
```

---
Last Updated: February 27, 2026
