// Handle contact form submission
document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Basic validation
    if (!name || !email || !subject || !message) {
      alert("⚠️ Please fill out all fields before submitting.");
      return;
    }

    // Simulate successful submission
    document.getElementById("successMessage").style.display = "block";

    // Clear form
    document.getElementById("contactForm").reset();

    // Hide success message after 4 seconds
    setTimeout(() => {
      document.getElementById("successMessage").style.display = "none";
    }, 4000);
  });
