emojiFlash(selectedMood);

function emojiFlash(mood) {
  const emoji = [...document.querySelectorAll(".emoji")].find(e => e.dataset.mood === mood);
  if (!emoji) return;
  emoji.style.textShadow = "0 0 25px rgba(126, 87, 194, 0.8)";
  setTimeout(() => (emoji.style.textShadow = "none"), 1500);
}
