const fs = require('fs');
const path = require('path');
const https = require('https');

// Slugify function matching the one in products.js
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

// Regex to extract product objects from rawProductData
// We look for objects inside the array. 
// A simple regex approach: match all { ... } blocks that look like product data
// We specifically look for name, category, and image properties.
const productRegex = /\{\s*id:[\s\S]*?name:\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'[\s\S]*?image:\s*'([^']+)'[\s\S]*?\}/g;

let match;
const products = [];

while ((match = productRegex.exec(productsContent)) !== null) {
    products.push({
        name: match[1],
        category: match[2],
        imageUrl: match[3]
    });
}

console.log(`Found ${products.length} products.`);

const downloadImage = (url, dest) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            if (response.statusCode === 200) {
                response.pipe(file);
                file.on('finish', () => {
                    file.close(resolve);
                });
            } else {
                file.close();
                fs.unlink(dest, () => { }); // Delete the file async
                // If it fails, maybe try to redirect or just log it
                if (response.statusCode === 301 || response.statusCode === 302) {
                    downloadImage(response.headers.location, dest).then(resolve).catch(reject);
                    return;
                }
                reject(`Server responded with ${response.statusCode}: ${url}`);
            }
        }).on('error', (err) => {
            fs.unlink(dest, () => { });
            reject(err.message);
        });
    });
};

const main = async () => {
    for (const product of products) {
        const categorySlug = slugify(product.category);
        const nameSlug = slugify(product.name);
        const dir = path.join(__dirname, '..', 'public', 'images', 'products', categorySlug);
        const filePath = path.join(dir, `${nameSlug}.jpg`);

        // Ensure directory exists (it should, but safety first)
        if (!fs.existsSync(dir)) {
            console.log(`Creating directory: ${dir}`);
            fs.mkdirSync(dir, { recursive: true });
        }

        // Skip if file already exists
        if (fs.existsSync(filePath)) {
            console.log(`Skipping ${product.name} (already exists)`);
            continue;
        }

        try {
            console.log(`Downloading ${product.name}...`);
            await downloadImage(product.imageUrl, filePath);
            console.log(`Saved to ${categorySlug}/${nameSlug}.jpg`);
        } catch (err) {
            console.error(`Failed to download ${product.name}: ${err}`);
            // Create a colored placeholder if download fails?
            // For now just log error.
        }
    }
};

main();
