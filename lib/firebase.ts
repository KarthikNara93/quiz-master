import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { initializeFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD6prFRGKyhHVfeInT0atckdWXD-zJQI1U",
  authDomain: "quiz-master-80855.firebaseapp.com",
  projectId: "quiz-master-80855",
  storageBucket: "quiz-master-80855.firebasestorage.app",
  messagingSenderId: "1081764155754",
  appId: "1:1081764155754:web:b360e6b9d9983aa8a25513",
  measurementId: "G-RNYY68GXPC"
};

const app = initializeApp(firebaseConfig);

export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
});

export const auth = getAuth(app);

let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

export { analytics };
export default app;
