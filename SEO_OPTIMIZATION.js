/**
 * SEO Optimization Guide for Ahmed Autoparts
 * 
 * This file documents all SEO features implemented in the website
 */

// ============================================
// 1. META TAGS & HEAD CONFIGURATION
// ============================================

/*
Every page includes:
- Descriptive page title (50-60 chars)
- Meta description (150-160 chars)
- Keywords relevant to the page
- Open Graph tags for social sharing
- Twitter card tags
- Canonical URLs
- Viewport meta tag for mobile
- Theme color
*/

// ============================================
// 2. STRUCTURED DATA (SCHEMA MARKUP)
// ============================================

/*
Local Business Schema Markup (JSON-LD):
- Business name
- Address
- Phone number
- Email
- Website URL
- Business type
- Aggregate ratings
- Social media profiles
- Price range

Location: app/layout.jsx
*/

// ============================================
// 3. KEYWORD OPTIMIZATION
// ============================================

const keywords = {
  home: 'bike spare parts, motorcycle parts, genuine parts, India, retail, wholesale',
  products: 'buy motorcycle parts, engine parts, brake pads, chains, batteries, India',
  about: 'Ahmed Autoparts, bike spare parts, trusted supplier, India',
  services: 'motorcycle parts wholesale, bulk orders, genuine parts guarantee',
  contact: 'Ahmed Autoparts contact, bike parts supplier, Delhi',
};

// ============================================
// 4. INTERNAL LINKING
// ============================================

/*
Strategic internal links throughout the site:
- Navigation menu links
- Breadcrumb navigation
- Related products links
- Category links
- Footer links
- Call-to-action buttons

All links use relative URLs for better crawling.
*/

// ============================================
// 5. IMAGE OPTIMIZATION
// ============================================

/*
All images use:
- Next.js Image component for optimization
- Descriptive alt text
- Proper file formats (WebP conversion)
- Responsive srcSet
- Lazy loading
- Proper dimensions

Example:
<Image
  src={product.image}
  alt="Brake Pads Set - Genuine motorcycle spare parts"
  layout="fill"
  objectFit="cover"
/>
*/

// ============================================
// 6. PERFORMANCE OPTIMIZATION
// ============================================

/*
Core Web Vitals:
- Largest Contentful Paint (LCP): < 2.5s
- First Input Delay (FID): < 100ms
- Cumulative Layout Shift (CLS): < 0.1

Techniques:
- Image optimization
- Code splitting
- CSS minification
- JavaScript minification
- Lazy loading components
- Next.js automatic optimization
*/

// ============================================
// 7. MOBILE OPTIMIZATION
// ============================================

/*
Mobile-friendly features:
- Responsive design (mobile-first)
- Viewport meta tag
- Touch-friendly buttons
- Fast loading on mobile networks
- Readable font sizes
- Proper spacing
- Mobile navigation menu
- Mobile-optimized images
*/

// ============================================
// 8. SITEMAPS & ROBOTS
// ============================================

/*
Create robots.txt in public/:
User-agent: *
Allow: /
Disallow: /admin
Disallow: /*.json$

Create sitemap.xml in public/:
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://ahmedautoparts.com/</loc>
    <lastmod>2026-02-13</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://ahmedautoparts.com/products</loc>
    <lastmod>2026-02-13</lastmod>
    <priority>0.8</priority>
  </url>
  <!-- Add more URLs -->
</urlset>
*/

// ============================================
// 9. CONTENT OPTIMIZATION
// ============================================

const contentTips = {
  // Use proper heading hierarchy
  headings: `
    h1: Main page title (1 per page)
    h2: Section headings
    h3: Subsection headings
  `,

  // Keyword placement
  keywords: `
    - Page title
    - Meta description
    - H1 tag
    - First paragraph
    - Subheadings
    - Image alt text
    - Internal links
  `,

  // Content length
  minLength: `
    - Home page: 300+ words
    - Product pages: 150+ words
    - Category pages: 200+ words
    - Blog posts: 500+ words
  `,

  // Readability
  readability: `
    - Short paragraphs (2-3 sentences)
    - Short sentences (15-20 words)
    - Use bullet points
    - Use subheadings
    - Active voice preferred
  `,
};

// ============================================
// 10. LOCAL SEO OPTIMIZATION
// ============================================

const localSEO = {
  businessName: 'Ahmed Autoparts',
  address: '123 Main Street, Delhi, India 110001',
  phone: '+919876543210',
  email: 'info@ahmedautoparts.com',
  businessType: 'Retail & Wholesale Motorcycle Spare Parts',

  googleBusiness: {
    url: 'https://business.google.com',
    description: 'Claim and optimize Google Business Profile',
    features: [
      'Complete business information',
      'High-quality photos',
      'Regular posts',
      'Customer reviews management',
      'Q&A section',
    ],
  },

  localCitations: {
    suggestion: 'List business on:',
    platforms: [
      'Google My Business',
      'Yelp',
      'Yellow Pages',
      'Facebook',
      'Instagram',
      'Local directories',
    ],
  },
};

// ============================================
// 11. SOCIAL MEDIA OPTIMIZATION
// ============================================

const socialOptimization = {
  openGraph: {
    og_title: 'Ahmed Autoparts | Genuine Bike Spare Parts',
    og_description: 'Premium motorcycle spare parts at best prices',
    og_image: 'https://via.placeholder.com/1200x630',
    og_url: 'https://ahmedautoparts.com',
    og_type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Ahmed Autoparts',
    description: 'Genuine bike spare parts at best prices',
    image: 'https://via.placeholder.com/1200x630',
  },

  platforms: {
    facebook: 'https://facebook.com/ahmedautoparts',
    instagram: 'https://instagram.com/ahmedautoparts',
    whatsapp: 'https://wa.me/919876543210',
  },
};

// ============================================
// 12. TECHNICAL SEO
// ============================================

const technicalSEO = {
  // SSL Certificate
  https: 'Always use HTTPS (https://)',

  // Clean URLs
  urlStructure: `
    - Use descriptive URLs
    - Use hyphens to separate words
    - Avoid special characters
    - Keep URLs short
    - Use lowercase
  `,

  // XML Sitemap
  sitemap: 'public/sitemap.xml',

  // Robots.txt
  robotsTxt: 'public/robots.txt',

  // Structured Data
  schemaMarkup: 'JSON-LD in head',

  // Page Speed
  pageSpeed: {
    tools: ['Google PageSpeed Insights', 'GTmetrix', 'WebPageTest'],
    target: '90+/100',
  },

  // Mobile Friendliness
  mobileFriendly: {
    test: 'Google Mobile Friendly Test',
    requirement: 'Responsive design on all screen sizes',
  },
};

// ============================================
// 13. SEO MONITORING & ANALYTICS
// ============================================

const monitoring = {
  tools: [
    'Google Search Console',
    'Google Analytics',
    'Bing Webmaster Tools',
    'SEMrush',
    'Ahrefs',
  ],

  metrics: [
    'Organic traffic',
    'Keyword rankings',
    'Click-through rate',
    'Bounce rate',
    'Average session duration',
    'Conversion rate',
  ],

  setupSteps: `
    1. Create Google Search Console account
    2. Verify website ownership
    3. Submit sitemap
    4. Monitor search performance
    5. Fix indexing issues
    6. Set up Google Analytics
  `,
};

// ============================================
// 14. IMPLEMENTATION CHECKLIST
// ============================================

const seoChecklist = {
  prelaunch: [
    '✓ Meta titles and descriptions on all pages',
    '✓ H1 tags on all pages',
    '✓ Internal linking structure',
    '✓ Image alt text',
    '✓ Mobile responsiveness',
    '✓ Page speed optimization',
    '✓ Schema markup implementation',
    '✓ Robots.txt and sitemap created',
    '✓ SSL certificate installed',
    '✓ Google Analytics setup',
  ],

  postlaunch: [
    '✓ Submit sitemap to Google',
    '✓ Claim Google Business Profile',
    '✓ Monitor search console',
    '✓ Track keyword rankings',
    '✓ Monitor organic traffic',
    '✓ Respond to reviews',
    '✓ Update content regularly',
    '✓ Build quality backlinks',
    '✓ Social media promotion',
    '✓ Email marketing',
  ],

  ongoing: [
    '✓ Monitor rankings weekly',
    '✓ Update content regularly',
    '✓ Build backlinks',
    '✓ Fix crawl errors',
    '✓ Improve page speed',
    '✓ Add new content',
    '✓ Update testimonials',
    '✓ Respond to comments',
    '✓ A/B test pages',
    '✓ Analyze user behavior',
  ],
};

// ============================================
// 15. EXPECTED RESULTS (3-6 MONTHS)
// ============================================

const expectedResults = {
  threMonths: {
    keywords: '50-100 keywords ranking on page 1-3',
    traffic: '500-1000 organic visitors/month',
    visibility: 'Visible in local search results',
  },

  sixMonths: {
    keywords: '100-300 keywords ranking on page 1-3',
    traffic: '1000-5000 organic visitors/month',
    visibility: 'Strong local presence, some national visibility',
  },

  oneYear: {
    keywords: '300-500 keywords ranking on page 1',
    traffic: '5000-10000+ organic visitors/month',
    visibility: 'Established authority in local market',
  },
};

export {
  keywords,
  contentTips,
  localSEO,
  socialOptimization,
  technicalSEO,
  monitoring,
  seoChecklist,
  expectedResults,
};
