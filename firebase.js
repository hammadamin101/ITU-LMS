import { initializeApp }
from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyAoGcZf89feB6AXgIxEOYOBZg6pQ30osgo",
  authDomain: "itu-lms-fa760.firebaseapp.com",
  projectId: "itu-lms-fa760",
  storageBucket: "itu-lms-fa760.firebasestorage.app",
  messagingSenderId: "208079739728",
  appId: "1:208079739728:web:bd7205d9dbbbff06f7aa55"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

export { auth, db };