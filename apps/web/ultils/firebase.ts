// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration

const firebaseConfig = {
  apiKey: "AIzaSyCUDAvVWiy09fNZDhMRYadWr216u9PMVZk",
  authDomain: "readify-ecommerce.firebaseapp.com",
  projectId: "readify-ecommerce",
  storageBucket: "readify-ecommerce.firebasestorage.app",
  messagingSenderId: "559739932019",
  appId: "1:559739932019:web:19987bb6ed232e3aef4906"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth()
export const googleProvider = new GoogleAuthProvider();

