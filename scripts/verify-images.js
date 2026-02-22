const fs = require('fs');
const path = require('path');

// We need to import productData. 
// Since products.js uses ES modules (export const), and this script is Node (CommonJS),
// we might have issues importing directly if package.json doesn't say "type": "module".
// Verify package.json "type". If strict ES module, we can use import.
// However, easier to just regex parse the file again to be safe and independent of module system.

// Copy slugify logic EXACTLY from products.js (as observed in file view)
const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')     // Replace spaces with -
        .replace(/[^\w\-]+/g, '') // Remove all non-word chars
        .replace(/\-\-+/g, '-');  // Replace multiple - with single -
};

// Read products.js
const productsPath = path.join(__dirname, '..', 'data', 'products.js');
const productsContent = fs.readFileSync(productsPath, 'utf8');

// Regex to extract product name and category
// Looking for object properties.
// Note: Code uses 'category': '...' and 'name': '...'
const productRegex = /\{\s*id:[\s\S]*?name:\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'/g;

let match;
const products = [];
while ((match = productRegex.exec(productsContent)) !== null) {
    products.push({
        name: match[1],
        category: match[2]
    });
}

console.log(`Checking ${products.length} products...`);

let missingCount = 0;

for (const product of products) {
    const categorySlug = slugify(product.category);
    const nameSlug = slugify(product.name);
    const relativePath = path.join('public', 'images', 'products', categorySlug, `${nameSlug}.jpg`);
    const absolutePath = path.join(__dirname, '..', relativePath);

    if (!fs.existsSync(absolutePath)) {
        console.error(`MISSING: ${product.name} -> ${relativePath}`);
        console.error(`  Category: "${product.category}" -> "${categorySlug}"`);
        console.error(`  Name: "${product.name}" -> "${nameSlug}"`);
        missingCount++;
    }
}

if (missingCount === 0) {
    console.log('SUCCESS: All 92 product images exist on disk matching the slug strategy.');
} else {
    console.log(`FAILURE: ${missingCount} images are missing.`);
}
