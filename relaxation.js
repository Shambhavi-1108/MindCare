const circle = document.querySelector(".circle");
const breathText = document.getElementById("breath-text");
const startBtn = document.getElementById("start-btn");

let breathing = false;

function breatheAnimation() {
  breathing = true;
  startBtn.disabled = true;
  startBtn.textContent = "Relaxing...";

  const totalTime = 9000; // 3s inhale + 3s hold + 3s exhale
  const inhaleTime = 3000;
  const holdTime = 3000;
  const exhaleTime = 3000;

  function cycle() {
    if (!breathing) return;

    // Inhale
    breathText.textContent = "Inhale...";
    circle.style.transform = "scale(1.5)";
    circle.style.boxShadow = "0 0 40px rgba(138,230,207,1)";

    setTimeout(() => {
      // Hold
      breathText.textContent = "Hold...";
      circle.style.boxShadow = "0 0 30px rgba(138,230,207,0.8)";

      setTimeout(() => {
        // Exhale
        breathText.textContent = "Exhale...";
        circle.style.transform = "scale(1)";
        circle.style.boxShadow = "0 0 20px rgba(138,230,207,0.6)";
      }, holdTime);
    }, inhaleTime);
  }

  cycle();
  const interval = setInterval(() => {
    if (!breathing) clearInterval(interval);
    else cycle();
  }, totalTime);
}

startBtn.addEventListener("click", () => {
  if (!breathing) {
    breatheAnimation();
  } else {
    breathing = false;
    startBtn.textContent = "Start";
    startBtn.disabled = false;
  }
});
