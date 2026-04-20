const choices = document.querySelectorAll(".plantChoice");
const plantArea = document.getElementById("plantArea");
const plantEmoji = document.getElementById("plantEmoji");
const waterBtn = document.getElementById("waterBtn");
const status = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let stage = 0;
let currentPath = [];

/* growth paths */
const plantPaths = {
  "🌸": ["🌱", "🌿", "🌳", "🌸"],
  "🌻": ["🌱", "🌿", "🌳", "🌻"],
  "🌵": ["🌱", "🌿", "🌳", "🌵"],
  "🌷": ["🌱", "🌿", "🌳", "🌷"]
};

/* choose plant */
choices.forEach(btn => {
  btn.addEventListener("click", () => {
    const selected = btn.textContent;

    currentPath = plantPaths[selected];
    stage = 0;

    document.getElementById("choices").style.display = "none";
    plantArea.style.display = "block";

    plantEmoji.textContent = currentPath[stage];

    // 🌱 personality text
    status.textContent = "Okay let's grow something cute 🌱";
  });
});

/* splash animation */
function createSplash() {
  for (let i = 0; i < 5; i++) {
    const drop = document.createElement("div");
    drop.classList.add("splash");

    drop.style.left = Math.random() * 60 + 20 + "%";
    drop.style.top = "50%";

    document.body.appendChild(drop);

    setTimeout(() => drop.remove(), 600);
  }
}

/* water button logic */
waterBtn.addEventListener("click", () => {
  createSplash();

  if (stage < currentPath.length - 1) {
    stage++;
    plantEmoji.textContent = currentPath[stage];

    // animation
    plantEmoji.classList.add("grow");
    setTimeout(() => plantEmoji.classList.remove("grow"), 300);

    // 💬 personality states
    if (stage === 1) {
      status.textContent = "Aww it's growing already 🥺";
    } else if (stage === 2) {
      status.textContent = "Looking healthy ✨ keep going!";
    } else if (stage === currentPath.length - 1) {
      status.textContent = "🌸 It bloomed! You're a plant parent now ";
      restartBtn.style.display = "inline-block";
    }
  }
});

/* restart */
restartBtn.addEventListener("click", () => {
  stage = 0;
  currentPath = [];

  plantArea.style.display = "none";
  restartBtn.style.display = "none";
  document.getElementById("choices").style.display = "block";

  // 💬 personality reset text
  status.textContent = "Pick another plant 🌷";
});