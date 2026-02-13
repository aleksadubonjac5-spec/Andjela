function showPresents() {
  document.getElementById("question").classList.add("hidden");
  document.getElementById("presents").classList.remove("hidden");
  showKisses();
}

function showKisses() {
  const kissesContainer = document.getElementById("kisses");
  kissesContainer.classList.remove("hidden");
  kissesContainer.innerHTML = "";

  for (let i = 0; i < 20; i++) {
    const kiss = document.createElement("div");
    kiss.classList.add("kiss");
    kiss.innerText = "💋";

    kiss.style.left = Math.random() * 100 + "vw";
    kiss.style.animationDelay = Math.random() * 0.5 + "s";

    kissesContainer.appendChild(kiss);
  }

  setTimeout(() => {
    kissesContainer.classList.add("hidden");
    kissesContainer.innerHTML = "";
  }, 2000);
}


function showSurprise(choice) {
  createSparkles();
  document.getElementById("presents").classList.add("hidden");
  document.getElementById("second-present").classList.add("hidden");
  document.getElementById("love-message").classList.add("hidden");

  document.getElementById("surprise").classList.remove("hidden");

  const text = document.getElementById("surprise-text");
  const img = document.getElementById("surprise-img");

  if (choice === 1) {
    text.innerText = "Kao ove ruze moja ljubav za tebe samo raste 🌸";
    img.src = "images/roze.webp";
  }
}

function backToPresents() {
  document.getElementById("surprise").classList.add("hidden");
  document.getElementById("love-message").classList.add("hidden");
  document.getElementById("second-present").classList.add("hidden");

  document.getElementById("presents").classList.remove("hidden");
}


function showNo() {
  document.getElementById("question").classList.add("hidden");
  document.getElementById("no-screen").classList.remove("hidden");
}

function tryAgain() {
  document.getElementById("no-screen").classList.add("hidden");
  document.getElementById("question").classList.remove("hidden");
}
function showMessage() {
  document.getElementById("presents").classList.add("hidden");
  document.getElementById("love-message").classList.remove("hidden");
}
function playSnippet(index) {
  const song = document.getElementById("song" + index);

  document.querySelectorAll("audio").forEach(s => {
    s.pause();
    s.currentTime = 0;
  });

  song.play();
  createHearts();
}

function showSecondPresent() {
  // Hide everything first
  document.getElementById("presents").classList.add("hidden");
  document.getElementById("surprise").classList.add("hidden");
  document.getElementById("love-message").classList.add("hidden");

  // Show second present
  document.getElementById("second-present").classList.remove("hidden");
}
function createHearts() {
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement("div");
    heart.innerText = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = "20px";
    heart.style.animation = "floatHearts 3s linear forwards";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 3000);
  }
}
function createSparkles() {
  for (let i = 0; i < 12; i++) {
    const sparkle = document.createElement("div");
    sparkle.innerText = "✨";
    sparkle.style.position = "fixed";
    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";
    sparkle.style.fontSize = "20px";
    sparkle.style.opacity = 0.8;
    sparkle.style.animation = "fadeSparkle 2s ease forwards";
    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 2000);
  }
}
function createFloatingHeart() {
  const heart = document.createElement("div");
  heart.classList.add("floating-heart");
  heart.innerText = "💗";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (4 + Math.random() * 4) + "s";

  document.getElementById("floating-hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

// Create one every 800ms
setInterval(createFloatingHeart, 800);


