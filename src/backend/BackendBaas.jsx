// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBUcZA_c1BS0SnubXOar4Yv3QDa9Y3HOGk",
    authDomain: "e-cart-2a61d.firebaseapp.com",
    projectId: "e-cart-2a61d",
    storageBucket: "e-cart-2a61d.firebasestorage.app",
    messagingSenderId: "950481823425",
    appId: "1:950481823425:web:fd722762db4f068853d640"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const _Auth = getAuth(app);
export const _DB = getFirestore(app)