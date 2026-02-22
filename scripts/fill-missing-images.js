const fs = require('fs');
const path = require('path');
const https = require('https');

// Slugify function matching the one in products.js
const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]+/g, '')
        .replace(/\-\-+/g, '-');
};

const productsPath = path.join(__dirname, '..', 'data', 'products.js');
const productsContent = fs.readFileSync(productsPath, 'utf8');

const productRegex = /\{\s*id:[\s\S]*?name:\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'/g;

let match;
const products = [];

while ((match = productRegex.exec(productsContent)) !== null) {
    products.push({
        name: match[1],
        category: match[2]
    });
}

const placeholderUrl = 'https://placehold.co/600x400/EEE/31343C?text=Image+Coming+Soon';
const placeholderPath = path.join(__dirname, '..', 'public', 'images', 'placeholder.jpg');

const downloadFile = (url, dest) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close(resolve);
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => { });
            reject(err);
        });
    });
};

const main = async () => {
    // 1. Ensure placeholder exists
    if (!fs.existsSync(placeholderPath)) {
        console.log('Downloading master placeholder...');
        await downloadFile(placeholderUrl, placeholderPath);
    }

    // 2. Fill missing images
    for (const product of products) {
        const categorySlug = slugify(product.category);
        const nameSlug = slugify(product.name);
        const dir = path.join(__dirname, '..', 'public', 'images', 'products', categorySlug);
        const filePath = path.join(dir, `${nameSlug}.jpg`);

        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        if (!fs.existsSync(filePath)) {
            console.log(`Copying placeholder for ${product.name}...`);
            fs.copyFileSync(placeholderPath, filePath);
        }
    }
    console.log('All missing images filled with placeholder.');
};

main();
