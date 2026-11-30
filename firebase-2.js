import { initializeApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAITG3BYO8ex_1CkIXRUldRfX9o6-zHqm8",
  authDomain: "nexora-d7878.firebaseapp.com",
  projectId: "nexora-d7878",
  storageBucket: "nexora-d7878.firebasestorage.app",
  messagingSenderId: "711230289537",
  appId: "1:711230289537:web:93ae0a4bcdade641477f80"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const emailMsg = document.getElementById("emailMsg");
const googleBtn = document.getElementById("googleBtn");

window.createNexoraAccount = async function (fullName, email, companyName, password) {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    window.location.href = "dashboard.html";
  } catch (error) {
    console.log(error.code, error.message);
    if (emailMsg) {
      emailMsg.textContent =
        error.code === "auth/email-already-in-use"
          ? "This email is already registered."
          : error.message;
      emailMsg.classList.remove("hidden");
    }
  }
};

if (googleBtn) {
  googleBtn.addEventListener("click", async function (e) {
    e.preventDefault();
    try {
      await signInWithPopup(auth, provider);
      window.location.href = "dashboard.html";
    } catch (error) {
      console.log(error.code, error.message);
    }
  });
}