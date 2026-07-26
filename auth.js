// auth.js — use ES modules (ensure script type="module" in HTML)

// Import Firebase modular SDK from CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";

/* ====== Replace with your Firebase project config =======
   Find this in Project Settings -> General in Firebase Console.
   It's safe to use client-side for Firebase Auth/Firestore with proper rules,
   but don't embed sensitive server keys here.
========================================================== */
const firebaseConfig = {
  apiKey: "REPLACE_WITH_YOUR_API_KEY",
  authDomain: "REPLACE_WITH_YOUR_PROJECT.firebaseapp.com",
  projectId: "REPLACE_WITH_YOUR_PROJECT_ID",
  storageBucket: "REPLACE_WITH_YOUR_PROJECT.appspot.com",
  messagingSenderId: "REPLACE",
  appId: "REPLACE",
};

// Initialize app & auth
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/* ======= UI Elements ======= */
const showLoginBtn = document.getElementById("showLogin");
const showSignupBtn = document.getElementById("showSignup");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const resetForm = document.getElementById("resetForm");
const resetLink = document.getElementById("showReset");
const backToLoginLink = document.getElementById("backToLogin");

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");

const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");

const resetEmail = document.getElementById("resetEmail");
const resetBtn = document.getElementById("resetBtn");

const profileBox = document.getElementById("profile");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const signOutBtn = document.getElementById("signOutBtn");

const authMessage = document.getElementById("authMessage");

/* ======= UI Helpers ======= */
function showMessage(text, isError = false) {
  authMessage.textContent = text;
  authMessage.style.display = "block";
  authMessage.style.background = isError ? "#fdecea" : "#e8f8ff";
  authMessage.style.color = isError ? "#c62828" : "#055160";
  setTimeout(() => {
    authMessage.style.display = "none";
  }, 4500);
}

function showForm(formToShow) {
  loginForm.classList.add("hidden");
  signupForm.classList.add("hidden");
  resetForm.classList.add("hidden");
  profileBox.classList.add("hidden");
  document
    .querySelectorAll(".tab")
    .forEach((t) => t.classList.remove("active"));

  switch (formToShow) {
    case "login":
      loginForm.classList.remove("hidden");
      showLoginBtn.classList.add("active");
      break;
    case "signup":
      signupForm.classList.remove("hidden");
      showSignupBtn.classList.add("active");
      break;
    case "reset":
      resetForm.classList.remove("hidden");
      break;
    case "profile":
      profileBox.classList.remove("hidden");
      break;
  }
}

/* ======= Tab listeners ======= */
showLoginBtn.addEventListener("click", () => showForm("login"));
showSignupBtn.addEventListener("click", () => showForm("signup"));
resetLink.addEventListener("click", (e) => {
  e.preventDefault();
  showForm("reset");
});
backToLoginLink.addEventListener("click", (e) => {
  e.preventDefault();
  showForm("login");
});

/* ======= Signup ======= */
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = signupName.value.trim();
  const email = signupEmail.value.trim();
  const password = signupPassword.value;

  if (!name || !email || !password) {
    showMessage("Please fill all signup fields.", true);
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    // update display name
    await updateProfile(userCredential.user, { displayName: name });
    showMessage(
      "Signup successful! Welcome, " + (userCredential.user.displayName || name)
    );
    signupForm.reset();
    // UI will update via onAuthStateChanged
  } catch (err) {
    console.error(err);
    showMessage(err.message || "Signup failed.", true);
  }
});

/* ======= Login ======= */
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = loginEmail.value.trim();
  const password = loginPassword.value;

  if (!email || !password) {
    showMessage("Please enter email and password.", true);
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    showMessage("Login successful! Redirecting to profile...");
    loginForm.reset();
  } catch (err) {
    console.error(err);
    showMessage(err.message || "Login failed.", true);
  }
});

/* ======= Password Reset ======= */
resetForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = resetEmail.value.trim();
  if (!email) {
    showMessage("Please provide your email.", true);
    return;
  }
  try {
    await sendPasswordResetEmail(auth, email);
    showMessage("Password reset email sent. Check your inbox.");
    resetForm.reset();
    showForm("login");
  } catch (err) {
    console.error(err);
    showMessage(err.message || "Failed to send reset email.", true);
  }
});

/* ======= Logout ======= */
signOutBtn.addEventListener("click", async () => {
  try {
    await signOut(auth);
    showMessage("Signed out successfully.");
  } catch (err) {
    console.error(err);
    showMessage("Failed to sign out.", true);
  }
});

/* ======= Auth State Observer ======= */
onAuthStateChanged(auth, (user) => {
  if (user) {
    // show profile
    const displayName = user.displayName || "MindCare User";
    profileName.textContent = displayName;
    profileEmail.textContent = user.email || "No email";
    showForm("profile");
  } else {
    // no user
    showForm("login");
  }
});

/* ======= Initialize UI ======= */
showForm("login");
