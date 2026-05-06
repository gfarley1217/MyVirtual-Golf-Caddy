import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAkWWhZ_isxjswlDtWGEeHNtNr7bZqzJjw",
  authDomain: "vue-app-sfc.firebaseapp.com",
  projectId: "vue-app-sfc",
  storageBucket: "vue-app-sfc.firebasestorage.app",
  messagingSenderId: "778684383132",
  appId: "1:778684383132:web:cec33c9d98da8679425259"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
