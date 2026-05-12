// Firebase SDK import

import { initializeApp }
from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";


// Firebase 설정

const firebaseConfig = {

  apiKey: "AIzaSyDoSttRW39-n4x0UDO3QZZJriXqIchww10",

  authDomain: "yutei-c4a2e.firebaseapp.com",

  projectId: "yutei-c4a2e",

  storageBucket: "yutei-c4a2e.firebasestorage.app",

  messagingSenderId: "720793730554",

  appId: "1:720793730554:web:13056b80037e154ed3b843",

  measurementId: "G-5B3JTY8F39"

};


// Firebase 시작

const app = initializeApp(firebaseConfig);


// 기능 export

export const auth = getAuth(app);

export const db = getFirestore(app);