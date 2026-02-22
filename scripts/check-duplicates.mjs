import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import dotenv from 'dotenv';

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

async function checkDuplicates() {
    console.log('Checking for duplicates...');
    const snapshot = await getDocs(collection(db, 'products'));
    const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    const nameMap = new Map();
    const duplicates = [];

    products.forEach(p => {
        const key = p.name + '|' + p.category; // Unique key based on name and category
        if (nameMap.has(key)) {
            duplicates.push(p);
        } else {
            nameMap.set(key, p.id);
        }
    });

    console.log(`Total products: ${products.length}`);
    console.log(`Duplicate count: ${duplicates.length}`);

    if (duplicates.length > 0) {
        console.log('Duplicate examples:');
        duplicates.slice(0, 5).forEach(d => console.log(`- ${d.name} (${d.category}) ID: ${d.id}`));

        // for (const dup of duplicates) {
        //     await deleteDoc(doc(db, 'products', dup.id));
        //     console.log(`Deleted duplicate: ${dup.id} - ${dup.name}`);
        //     await new Promise(resolve => setTimeout(resolve, 100)); // Rate limit protection
        // }
    } else {
        console.log('No duplicates found.');
    }
}

checkDuplicates().catch(console.error);
