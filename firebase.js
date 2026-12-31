// SeepSeal Waterproofings Firebase client configuration
// Firebase web config is public by design. Never place a service-account key here.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDoXYEVbsSkh_GDbbicu-yPeHwEbOAfqYw",
  authDomain: "seep-seal-waterproofings.firebaseapp.com",
  projectId: "seep-seal-waterproofings",
  storageBucket: "seep-seal-waterproofings.firebasestorage.app",
  messagingSenderId: "178428902189",
  appId: "1:178428902189:web:2c91ae4b8c74443dd431a4",
  measurementId: "G-QEPC86SLPT"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
