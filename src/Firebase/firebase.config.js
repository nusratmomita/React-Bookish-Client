import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCBS2ozcyQoXMTpHjfxdyNWR6n-Hh8KmME",
  authDomain: "bookish-e6a22.firebaseapp.com",
  projectId: "bookish-e6a22",
  storageBucket: "bookish-e6a22.firebasestorage.app",
  messagingSenderId: "311120264853",
  appId: "1:311120264853:web:036bd1df9379537581e59c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);