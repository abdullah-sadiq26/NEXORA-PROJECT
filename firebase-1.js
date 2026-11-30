import { initializeApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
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

const form = document.getElementById("form");
const emailInput = document.getElementById("userEmail");
const passwordInput = document.getElementById("userPass");
const emailMsg = document.getElementById("emailMsg");
const passMsg = document.getElementById("passMsg");
const checkbox = document.getElementById("checkbox");
const checkMsg = document.getElementById("checkMsg");
const googleBtn = document.getElementById("googleBtn");

const showMsg = (el, text) => {
  if (el) {
    el.textContent = text;
    el.classList.remove("hidden");
  }
};

const hideMsg = (el) => {
  if (el) {
    el.textContent = "";
    el.classList.add("hidden");
  }
};

if (form && emailInput && passwordInput) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const okEmail = /^\S+@\S+\.\S+$/.test(email);
    const okPass = password.length >= 8;
    const okCheck = checkbox ? checkbox.checked : true;

    if (!okEmail) {
      showMsg(emailMsg, "Please enter a valid email address.");
    } else {
      hideMsg(emailMsg);
    }

    if (!okPass) {
      showMsg(passMsg, "Password must be at least 8 characters.");
    } else {
      hideMsg(passMsg);
    }

    if (checkbox && checkMsg) {
      if (!checkbox.checked) {
        showMsg(checkMsg, "Please check this box to continue.");
      } else {
        hideMsg(checkMsg);
      }
    }

    if (!okEmail || !okPass || !okCheck) {
      return;
    }

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        hideMsg(emailMsg);
        hideMsg(passMsg);
        hideMsg(checkMsg);
        console.log("Email Sign-In Success:", userCredential.user.email);
        window.location.href = "dashboard.html";
      })
      .catch((error) => {
        console.error("Login Error:", error.code, error.message);

        if (error.code === "auth/user-not-found" || error.code === "auth/invalid-email") {
          showMsg(emailMsg, "No account found with this email.");
          hideMsg(passMsg);
        } else if (error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
          hideMsg(emailMsg);
          showMsg(passMsg, "Password does not match this account.");
        } else {
          showMsg(passMsg, "Sign in failed. Please try again.");
        }
      });
  });
}

if (googleBtn) {
  googleBtn.addEventListener("click", (e) => {
    e.preventDefault();

    signInWithPopup(auth, provider)
      .then((result) => {
        console.log("Google Sign-In Success:", result.user.displayName, result.user.email);
        window.location.href = "dashboard.html";
      })
      .catch((error) => {
        console.error("Google Error:", error.code, error.message);
      });
  });
}