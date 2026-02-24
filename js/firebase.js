import { initializeApp } from 
"https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js";

import { getAuth } from 
"https://www.gstatic.com/firebasejs/10.12.4/firebase-auth.js";

import { getFirestore } from 
"https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";

import { getStorage }
from "https://www.gstatic.com/firebasejs/10.12.4/firebase-storage.js";


const firebaseConfig = {
  apiKey: "AIzaSyCdupKVVr-OZcV4Cb01IKJbCwOB9E_Njbs",
  authDomain: "hospital-operation-sched-4a623.firebaseapp.com",
  projectId: "hospital-operation-sched-4a623",
  storageBucket: "hospital-operation-sched-4a623.firebasestorage.app",
  messagingSenderId: "234876274628",
  appId: "1:234876274628:web:62bde67789a9b5597f8691"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
