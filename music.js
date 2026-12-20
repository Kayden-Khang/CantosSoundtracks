const music = document.getElementById("background-music");
const savedTime = Number(localStorage.getItem("musicTime") || 0);
const buttonSound = new Audio("../All websites SFX, VFX/005_MainUI_Confirm_a_v1.mp3");
const hoverSound = new Audio("../All websites SFX, VFX/003_MainUI_MouseOver_a_v1.mp3");
buttonSound.preload = "auto";
hoverSound.preload = "auto";

const shouldStartAfterLogin = sessionStorage.getItem("start_music_after_login");
if (shouldStartAfterLogin) {
  sessionStorage.removeItem("start_music_after_login");
}

if (!shouldStartAfterLogin && savedTime > 0) {
  music.currentTime = savedTime;
}

function startMusic() {
  music.play().catch(() => {
    // Browser requires the user to interact before playing audio.
  });
}

startMusic();

music.addEventListener("timeupdate", () => {
  localStorage.setItem("musicTime", music.currentTime); //Music time is saved in the Local Storage so that it can be resumed later.
});

document.addEventListener("click", () => {
  startMusic();
}, { once: true });

document.addEventListener("pointerover", (event) => {
  // Play the hover sound when entering a navigation button or product card.
  const hoverTarget = event.target.closest(".nav-button, .product-card, .play-button, .back-link");
  if (!hoverTarget || hoverTarget.contains(event.relatedTarget)) {
    return;
  }

  hoverSound.currentTime = 0;
  hoverSound.play().catch(() => {});
});

document.addEventListener("click", (event) => {
  const clickedElement = event.target.closest(".nav-button, .product-card, .play-button, .back-link");
  if (!clickedElement) {
    return;
  }

  // Product cards only need the click sound; they do not navigate anywhere.
  if (clickedElement.classList.contains("product-card")) {
    buttonSound.currentTime = 0;
    buttonSound.play().catch(() => {});
    return;
  }
    if (clickedElement.classList.contains("play-button")) {
    buttonSound.currentTime = 0;
    buttonSound.play().catch(() => {});
    return;
  }
      if (clickedElement.classList.contains("music-detail")) {
    buttonSound.currentTime = 0;
    buttonSound.play().catch(() => {});
    return;
  }

  const destination = clickedElement.getAttribute("onclick")?.match(/'([^']+)'/)?.[1]
    || clickedElement.getAttribute("href");
  if (!destination) {
    return;
  }

  event.preventDefault();
  event.stopImmediatePropagation();
  buttonSound.currentTime = 0;
  buttonSound.play().catch(() => {});

  window.setTimeout(() => {
    window.location.href = destination;
  }, 120);
}, true);