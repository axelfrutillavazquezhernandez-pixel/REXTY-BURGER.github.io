// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
        apiKey: "AIzaSyAPQawyRE7RSV-x-hmM7YpaMcHiopOXO2A",
        authDomain: "rexty-burguer-pedido-c-e.firebaseapp.com",
        projectId: "rexty-burguer-pedido-c-e",
        storageBucket: "rexty-burguer-pedido-c-e.appspot.com",
        messagingSenderId: "568039871121",
        appId: "1:568039871121:web:272977da93a24fdddb6530"
        };

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
