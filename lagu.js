const lagu = new Audio("lagu/lagu.mp3");
lagu.loop = true;

// lanjut dari detik terakhir dan ingat status mute
lagu.currentTime = Number(sessionStorage.getItem("posisi")) || 0;
lagu.muted = sessionStorage.getItem("bisu") === "ya";

const speaker = document.createElement("button");
speaker.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:9999;width:52px;height:52px;border:0;border-radius:50%;background:#fff8f0;font-size:22px;cursor:pointer";
speaker.textContent = lagu.muted ? "🔇" : "🔊";
document.body.appendChild(speaker);

// coba jalan otomatis; kalau ditahan browser, mulai di klik pertama
const putar = () => lagu.play().catch(() => {});
putar();
document.addEventListener("click", () => { if (lagu.paused) putar(); });

speaker.addEventListener("click", () => {
  lagu.muted = !lagu.muted;
  speaker.textContent = lagu.muted ? "🔇" : "🔊";
  sessionStorage.setItem("bisu", lagu.muted ? "ya" : "tidak");
});

window.addEventListener("pagehide", () => sessionStorage.setItem("posisi", lagu.currentTime));