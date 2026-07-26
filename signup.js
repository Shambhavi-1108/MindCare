// MindCare Signup Script 🌿
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector('input[placeholder="Full Name"]').value.trim();
    const email = form.querySelector('input[placeholder="Email Address"]').value.trim();
    const password = form.querySelectorAll('input[placeholder="Password"]')[0].value.trim();
    const confirmPassword = form.querySelectorAll('input[placeholder="Confirm Password"]')[0].value.trim();

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("❌ Passwords do not match. Try again.");
      return;
    }

    // Save user data to localStorage
    const user = { name, email, password };
    localStorage.setItem("mindcareUser", JSON.stringify(user));
    localStorage.setItem("isLoggedIn", "true");

    alert(`✅ Welcome to MindCare, ${name}!`);

    // Redirect to Dashboard
    window.location.href = "dash-board.html";
  });
});
