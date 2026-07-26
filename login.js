document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailOrUser = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const storedUser = JSON.parse(localStorage.getItem("mindcareUser"));

    if (!storedUser) {
      alert("No user found. Please sign up first.");
      window.location.href = "signup.html";
      return;
    }

    // Check credentials
    if (
      (emailOrUser === storedUser.email || emailOrUser === storedUser.name) &&
      password === storedUser.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      alert(`Welcome back, ${storedUser.name}!`);
      window.location.href = "dash-board.html";
    } else {
      alert("Invalid credentials. Please try again.");
    }
  });
});
