import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBy_02rPkf-DI-NbLxOY5ze5htpHW2Pkdk",
  authDomain: "debatrix-d09e6.firebaseapp.com",
  projectId: "debatrix-d09e6",
  storageBucket: "debatrix-d09e6.firebasestorage.app",
  messagingSenderId: "396699580697",
  appId: "1:396699580697:web:a0f74de2f35bf9d695ad88",
  measurementId: "G-SC7M28PP7J"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); 