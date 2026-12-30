
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import { getFirestore } from
  "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

import { getAuth } from
  "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBKa1qwu5Z6CWeNW_pFV_Pq6FkbR8tb5T4",
  authDomain: "math-league-1eb69.firebaseapp.com",
  databaseURL: "https://math-league-1eb69-default-rtdb.firebaseio.com",
  projectId: "math-league-1eb69",
  storageBucket: "math-league-1eb69.firebasestorage.app",
  messagingSenderId: "810292245731",
  appId: "1:810292245731:web:7acc0afd53d39f165dc1d6",
  measurementId: "G-S0ZTNKFPWC"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
