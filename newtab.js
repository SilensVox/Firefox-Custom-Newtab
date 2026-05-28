const backgrounds = [
  "images/pixel-night-1.svg",
  "images/pixel-night-2.svg",
  "images/pixel-night-3.svg"
];

function setRandomBackground() {
  const index = Math.floor(Math.random() * backgrounds.length);
  document.body.style.backgroundImage = `url("${backgrounds[index]}")`;
}

function updateClock() {
  const now = new Date();

  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  document.getElementById("time").textContent = time;
  document.getElementById("date").textContent = date;
}

function setupSearchShortcut() {
  const searchInput = document.getElementById("searchInput");

  // Focus shortly after load so Firefox has time to finish opening the new tab.
  setTimeout(() => searchInput.focus(), 80);

  document.addEventListener("keydown", (event) => {
    const active = document.activeElement;
    const isTyping =
      active === searchInput ||
      active?.tagName === "INPUT" ||
      active?.tagName === "TEXTAREA" ||
      active?.isContentEditable;

    // Never intercept Firefox/system shortcuts like Ctrl+Shift+T, Ctrl+L, Alt keys, etc.
    if (event.ctrlKey || event.altKey || event.metaKey) return;

    if (event.key === "/" && !isTyping) {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
    }

    if (event.key === "Escape" && active === searchInput) {
      searchInput.blur();
    }
  }, true);
}


function setupLizardSound() {
  const button = document.getElementById("lizardButton");
  const card = button?.querySelector(".lizard-card");
  const audio = document.getElementById("lizardAudio");

  if (!button || !card || !audio) return;

  const TAP_CONTACT_MS = 0;
  const FULL_RESET_MS = 860;
  let contactTimer = null;
  let resetTimer = null;

  const resetAnimation = () => {
    window.clearTimeout(contactTimer);
    window.clearTimeout(resetTimer);
    button.classList.remove("is-tapping", "is-glowing");
  };

  button.addEventListener("click", (event) => {
    resetAnimation();

    const rect = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(event.clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(event.clientY - rect.top, rect.height));

    card.style.setProperty("--glow-x", `${x}px`);
    card.style.setProperty("--glow-y", `${y}px`);

    audio.pause();
    audio.currentTime = 0;

    void button.offsetWidth;
    button.classList.add("is-tapping");

    contactTimer = window.setTimeout(async () => {
      button.classList.add("is-glowing");

      try {
        audio.currentTime = 0;
        await audio.play();
      } catch (error) {
        console.warn("Lizard sound could not be played:", error);
      }
    }, TAP_CONTACT_MS);

    resetTimer = window.setTimeout(() => {
      button.classList.remove("is-tapping", "is-glowing");
    }, FULL_RESET_MS);
  });
}

window.addEventListener("DOMContentLoaded", () => {
  setRandomBackground();
  updateClock();
  setupSearchShortcut();
  setupLizardSound();
  setInterval(updateClock, 1000);
});
