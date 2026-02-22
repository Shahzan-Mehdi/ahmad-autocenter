// run this in browser console on your running app
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';

// Replace with desired admin credentials
const email = "admin@ahmedautoparts.com";
const password = "adminpassword123";

createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
        console.log("Admin user created:", userCredential.user);
        alert("Admin user created successfully!");
    })
    .catch((error) => {
        console.error("Error creating admin:", error);
        alert("Error: " + error.message);
    });
