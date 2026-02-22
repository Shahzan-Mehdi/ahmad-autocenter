
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, writeBatch } from 'firebase/firestore';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

// Load env vars
dotenv.config({ path: '.env.local' });

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Helper to read product data since we can't easily import ES modules in this context without package.json changes
// We'll read the file and extract the array using regex/eval or just require it if we were in CommonJS.
// But since the project is a mix, let's try a dynamic import or reading the file content and implementing a simple parser if needed.
// actually, let's just use dynamic import() which works in Node mjs.
import { productData } from '../data/products.js';

async function syncProducts() {
    console.log('Starting product sync...');

    try {
        // 1. Fetch Existing Products
        console.log('Fetching existing products...');
        const snapshot = await getDocs(collection(db, 'products'));
        const existingMap = new Map();
        snapshot.docs.forEach(d => {
            const data = d.data();
            if (data.oldId) {
                existingMap.set(String(data.oldId), d.id);
            }
        });

        console.log(`Found ${existingMap.size} existing products.`);

        // 2. Update/Create
        const batchSize = 400;
        const batches = [];
        let currentBatch = writeBatch(db);
        let operationCount = 0;
        let updatedCount = 0;
        let createdCount = 0;

        for (const product of productData) {
            const cleanProduct = {
                ...product,
                oldId: product.id,
                price: Number(product.price),
                originalPrice: Number(product.originalPrice),
                rating: Number(product.rating),
                reviews: Number(product.reviews),
                inStock: Boolean(product.inStock),
                compatibleModels: product.compatibleModels || [],
                // Fix potential undefined issues
                isUniversal: product.isUniversal !== undefined ? product.isUniversal : true,
                brand: product.brand || 'Generic',
                // Don't update createdAt for existing
            };
            delete cleanProduct.id;

            const existingDocId = existingMap.get(String(product.id));

            if (existingDocId) {
                const docRef = doc(db, 'products', existingDocId);
                // Preserve createdAt
                delete cleanProduct.createdAt;
                currentBatch.update(docRef, cleanProduct);
                updatedCount++;
            } else {
                cleanProduct.createdAt = new Date();
                const docRef = doc(collection(db, 'products'));
                currentBatch.set(docRef, cleanProduct);
                createdCount++;
            }

            operationCount++;
            if (operationCount >= batchSize) {
                batches.push(currentBatch.commit());
                currentBatch = writeBatch(db);
                operationCount = 0;
            }
        }

        if (operationCount > 0) {
            batches.push(currentBatch.commit());
        }

        console.log('Committing batches...');
        await Promise.all(batches);
        console.log('Sync Complete!');
        console.log(`Updated: ${updatedCount}`);
        console.log(`Created: ${createdCount}`);

    } catch (error) {
        console.error('Sync failed:', error);
    }
}

syncProducts();
