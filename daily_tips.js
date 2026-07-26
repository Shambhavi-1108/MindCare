// 🌼 MindCare Daily Inspiration Script

const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote");

// 🌿 Local fallback quotes
const localQuotes = [
  { q: "You are stronger than you think.", a: "Unknown" },
  { q: "Breathe. You’re going to be okay.", a: "Unknown" },
  { q: "Peace begins with a deep breath.", a: "Unknown" },
  { q: "Every day is a second chance.", a: "Oprah Winfrey" },
  { q: "Happiness depends upon ourselves.", a: "Aristotle" },
  { q: "The best way out is always through.", a: "Robert Frost" },
  { q: "Calm mind brings inner strength and self-confidence.", a: "Dalai Lama" },
  { q: "Be patient with yourself. Nothing blooms all year.", a: "Unknown" },
  { q: "Let go of what you can’t control, breathe, and be still.", a: "Unknown" },
  { q: "The present moment is enough. You are enough.", a: "Unknown" },
];

// 🌸 Smooth fade transition
function fadeOutIn(callback) {
  quoteText.style.opacity = 0;
  authorText.style.opacity = 0;
  setTimeout(() => {
    callback();
    quoteText.style.opacity = 1;
    authorText.style.opacity = 1;
  }, 500);
}

// ✨ Display quote
function displayQuote(quote) {
  fadeOutIn(() => {
    quoteText.textContent = `"${quote.q}"`;
    authorText.textContent = `— ${quote.a}`;
  });
}

// 🕊️ Fetch quote from ZenQuotes API
async function getQuote() {
  try {
    quoteText.textContent = "Fetching today's quote...";
    authorText.textContent = "";
    const response = await fetch("https://zenquotes.io/api/random");

    if (!response.ok) throw new Error("API Error");

    const data = await response.json();
    displayQuote({ q: data[0].q, a: data[0].a });
  } catch (error) {
    console.warn("Error fetching from API. Using local quote instead.");
    const randomQuote =
      localQuotes[Math.floor(Math.random() * localQuotes.length)];
    displayQuote(randomQuote);
  }
}

// 🌿 Optional: Calming ambient sound (toggle if desired)
function addAmbientSound() {
  const audio = new Audio(
    "https://cdn.pixabay.com/download/audio/2021/09/01/audio_0f03f65a35.mp3?filename=relaxing-nature-ambience-ambient-forest-birds-11157.mp3"
  );
  audio.loop = true;
  audio.volume = 0.25; // Soft background volume
  audio.play().catch(() => {
    console.log("Autoplay blocked — sound will start after user interaction.");
  });

  // Start sound on first button click if autoplay blocked
  newQuoteBtn.addEventListener("click", () => {
    if (audio.paused) audio.play();
  });
}

// 🌞 Load initial quote on startup
window.addEventListener("load", () => {
  getQuote();
  addAmbientSound();
});

// 🌈 Refresh quote on button click
newQuoteBtn.addEventListener("click", getQuote);
