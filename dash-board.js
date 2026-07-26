// Redirect from explore button
document.getElementById("explore-btn").addEventListener("click", () => {
    window.location.href = "#mind-insights";
});

// Sign out functionality
document.getElementById("signout").addEventListener("click", () => {
    alert("You have been signed out.");
    window.location.href = "login.html";
});