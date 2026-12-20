const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const playButton = document.getElementById("play-button");
const pauseButton = document.getElementById("pause-button");
const vinyl = document.getElementById("vinyl");
const playerStatus = document.getElementById("player-status");
const musicCard = document.querySelector(".music-card");
const petalField = document.querySelector(".petal-field");
const christmasSong = document.getElementById("christmas-song");

let isPlaying = false;

function createPetal() {
  const petal = document.createElement("i");
  petal.className = "petal";
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.width = `${10 + Math.random() * 10}px`;
  petal.style.height = `${17 + Math.random() * 13}px`;
  petal.style.animationDuration = `${7 + Math.random() * 7}s`;
  petal.style.animationDelay = `${Math.random() * 1.8}s`;
  petal.style.setProperty("--drift", `${-90 + Math.random() * 180}px`);
  petal.style.setProperty("--spin", `${360 + Math.random() * 720}deg`);
  petalField.appendChild(petal);
  petal.addEventListener("animationend", () => petal.remove());
}

function startPetals() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 18; i += 1) {
    window.setTimeout(createPetal, i * 170);
  }
  window.setInterval(createPetal, 720);
}

function openLetter() {
  envelope.classList.add("open");
  envelope.setAttribute("aria-expanded", "true");
  window.setTimeout(() => {
    letter.classList.add("show");
    letter.setAttribute("aria-hidden", "false");
  }, 450);
}

async function startMusic() {
  if (isPlaying) return;
  try {
    christmasSong.muted = false;
    christmasSong.volume = 1;
    await christmasSong.play();
    isPlaying = true;
    vinyl.classList.add("playing");
    musicCard.classList.add("playing");
    playerStatus.textContent = "Playing at full volume";
    playButton.setAttribute("aria-label", "Music playing");
  } catch (error) {
    try {
      christmasSong.muted = true;
      await christmasSong.play();
      isPlaying = true;
      vinyl.classList.add("playing");
      musicCard.classList.add("playing");
      playerStatus.textContent = "Tap anywhere to hear";
    } catch (mutedError) {
      isPlaying = false;
      playerStatus.textContent = "Tap play to listen";
      console.error("Could not play the Christmas song.", mutedError);
    }
  }
}

function enableSound() {
  christmasSong.muted = false;
  christmasSong.volume = 1;
  if (isPlaying) {
    playerStatus.textContent = "Playing at full volume";
  } else {
    startMusic();
  }
}

function pauseMusic() {
  christmasSong.pause();
  isPlaying = false;
  vinyl.classList.remove("playing");
  musicCard.classList.remove("playing");
  playerStatus.textContent = "A Christmas dream";
  playButton.setAttribute("aria-label", "Play music");
}

function loadEmbeddedSong() {
  const embeddedSongScript = document.createElement("script");
  embeddedSongScript.src = "./music/song-data.js";
  embeddedSongScript.onload = () => {
    christmasSong.src = window.CHRISTMAS_SONG_DATA;
    christmasSong.load();
    startMusic();
  };
  embeddedSongScript.onerror = () => {
    playerStatus.textContent = "Song unavailable";
    console.error("The embedded Christmas song could not be loaded.");
  };
  document.head.appendChild(embeddedSongScript);
}

envelope.addEventListener("click", openLetter);
playButton.addEventListener("click", startMusic);
pauseButton.addEventListener("click", pauseMusic);
christmasSong.addEventListener("playing", () => {
  isPlaying = true;
  vinyl.classList.add("playing");
  musicCard.classList.add("playing");
  playerStatus.textContent = "Playing at full volume";
});
christmasSong.addEventListener("error", () => {
  isPlaying = false;
  playerStatus.textContent = "Song unavailable";
  console.error("The Christmas song could not be loaded.");
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseMusic();
});

document.addEventListener("pointerdown", enableSound, { once: true });
document.addEventListener("keydown", enableSound, { once: true });

startPetals();
if (window.location.protocol === "file:") {
  loadEmbeddedSong();
} else {
  startMusic();
}
