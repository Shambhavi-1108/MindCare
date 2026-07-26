const form = document.getElementById("stressForm");
const resultBox = document.getElementById("resultBox");
const stressLevel = document.getElementById("stressLevel");
const progress = document.getElementById("progress");
const suggestion = document.getElementById("suggestion");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Calculate average score
  const data = new FormData(form);
  let total = 0;
  for (const value of data.values()) total += parseInt(value);
  const avg = total / 5;

  // Determine stress level
  let level = "", color = "", msg = "";

  if (avg <= 1.8) {
    level = "Low Stress 😊";
    color = "#4CAF50";
    msg = "You're doing great! Keep up your healthy balance and mindfulness habits.";
  } else if (avg <= 2.8) {
    level = "Moderate Stress 😐";
    color = "#FFC107";
    msg = "You're managing okay, but a bit of relaxation or deep breathing could help.";
  } else {
    level = "High Stress 😟";
    color = "#F44336";
    msg = "Your stress seems high. Consider taking breaks, journaling, or reaching out for support.";
  }

  // Display result
  resultBox.style.display = "block";
  stressLevel.textContent = level;
  progress.style.width = `${(avg / 4) * 100}%`;
  progress.style.backgroundColor = color;
  suggestion.textContent = msg;

  resultBox.scrollIntoView({ behavior: "smooth" });
});
