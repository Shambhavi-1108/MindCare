// ===============================
// 🌿 MindCare Dashboard JS
// ===============================

// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.1/firebase-app.js";
import {
  getFirestore,
  collection,
  query,
  orderBy,
  limit,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.11.1/firebase-firestore.js";

// 🔧 Your Firebase Config
// (Replace with your own Firebase project credentials)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ===============================
// 🧠 1. Load Latest Stress Test Result
// ===============================
async function loadStressResult() {
  try {
    const q = query(
      collection(db, "stressResults"),
      orderBy("date", "desc"),
      limit(1)
    );
    const querySnapshot = await getDocs(q);

    let resultText = "No recent stress test found.";
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      resultText = `
        Your last stress level was <b>${data.level}</b> 
        (${data.score}/100).<br><i>${data.message}</i>
      `;
    });

    document.getElementById("stressResult").innerHTML = resultText;
  } catch (error) {
    console.error("Error loading stress result:", error);
    document.getElementById("stressResult").textContent =
      "Unable to load stress data.";
  }
}

// ===============================
// 🌈 2. Load Recent Mood Entries + Chart
// ===============================
async function loadMoodEntries() {
  try {
    const q = query(collection(db, "moods"), orderBy("date", "desc"), limit(7));
    const querySnapshot = await getDocs(q);

    const list = document.getElementById("moodList");
    list.innerHTML = "";

    const moods = [];
    const dates = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      const li = document.createElement("li");
      li.textContent = `${new Date(data.date).toLocaleDateString()}: ${
        data.mood
      } – ${data.note || ""}`;
      list.appendChild(li);

      // Collect mood + date for chart
      moods.unshift(data.mood);
      dates.unshift(new Date(data.date).toLocaleDateString());
    });

    if (list.innerHTML === "")
      list.innerHTML = "<li>No recent moods found.</li>";

    renderMoodChart(dates, moods);
  } catch (error) {
    console.error("Error loading moods:", error);
  }
}

// ===============================
// 📊 3. Render Mood Trend Chart
// ===============================
function renderMoodChart(dates, moods) {
  const moodScores = moods.map((m) => {
    switch (m) {
      case "Happy":
        return 5;
      case "Relaxed":
        return 4;
      case "Anxious":
        return 3;
      case "Sad":
        return 2;
      case "Angry":
        return 1;
      default:
        return 0;
    }
  });

  // 🎨 Dynamic color based on average mood
  const avgMood =
    moodScores.length > 0
      ? moodScores.reduce((a, b) => a + b, 0) / moodScores.length
      : 0;

  let chartColor = "#7e57c2"; // Default purple
  if (avgMood >= 4.5) chartColor = "#81c784"; // Happy green
  else if (avgMood >= 3.5) chartColor = "#64b5f6"; // Calm blue
  else if (avgMood >= 2.5) chartColor = "#ffb74d"; // Neutral orange
  else if (avgMood > 0) chartColor = "#e57373"; // Low mood red

  const ctx = document.getElementById("moodChart").getContext("2d");

  new Chart(ctx, {
    type: "line",
    data: {
      labels: dates,
      datasets: [
        {
          label: "Mood Trend (1=Low, 5=High)",
          data: moodScores,
          borderColor: chartColor,
          backgroundColor: chartColor + "33",
          fill: true,
          tension: 0.3,
          pointBackgroundColor: chartColor,
          pointRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true, position: "top" },
      },
      scales: {
        y: { min: 0, max: 5, ticks: { stepSize: 1 } },
      },
    },
  });
}

// ===============================
// 🌿 4. Personalized Wellness Tips
// ===============================
const tips = [
  "Take a deep breath and count to five. Repeat until calm.",
  "Try journaling your thoughts for 5 minutes today.",
  "Go for a short walk outdoors — nature helps clear the mind.",
  "Disconnect from screens for 15 minutes and stretch.",
  "Hydrate your body — a glass of water boosts clarity.",
  "Listen to calming instrumental music for relaxation.",
  "Remember: You don’t need to be perfect to be amazing 💜",
  "Smile at yourself in the mirror — you're doing your best!",
  "Light a candle and take 3 mindful breaths 🕯️",
  "Focus on what you can control, and release what you can’t 🌿",
];

function loadTip() {
  const randomTip = tips[Math.floor(Math.random() * tips.length)];
  document.getElementById("wellnessTip").textContent = randomTip;
}

document.getElementById("newTip").addEventListener("click", loadTip);

// ===============================
// 🌸 5. Initialize Dashboard
// ===============================
loadStressResult();
loadMoodEntries();
loadTip();
