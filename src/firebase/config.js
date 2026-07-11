import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB2D94p8UtyBX8Or2dhtAPC1U5ZTTGhe8M",
  authDomain: "tienda-funebrera.firebaseapp.com",
  projectId: "tienda-funebrera",
  storageBucket: "tienda-funebrera.firebasestorage.app",
  messagingSenderId: "943844682582",
  appId: "1:943844682582:web:781f79ef0c9f21fccb44f7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export {db,auth};