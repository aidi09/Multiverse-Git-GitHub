/* ==========================================================================
   Multiverse Git & GitHub — Web Audio API Synthesizer (Page Flip & Pokey Tap)
   Author: Kamal Aidi
   ========================================================================== */

let audioCtx = null;
let isPageSoundEnabled = true;

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// Multi-layered paper page-flip sound effect
function playPaperFlipSound() {
  if (!isPageSoundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.34;
  const sampleRate = ctx.sampleRate;
  const bufferSize = Math.floor(sampleRate * duration);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, sampleRate);
  const data = noiseBuffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    const t = i / bufferSize;
    const envelope = Math.sin(Math.PI * Math.pow(t, 0.72));
    data[i] = (Math.random() * 2 - 1) * envelope;
  }

  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = noiseBuffer;

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.setValueAtTime(620, now);
  bandpass.frequency.exponentialRampToValueAtTime(1950, now + duration * 0.65);
  bandpass.frequency.exponentialRampToValueAtTime(480, now + duration);
  bandpass.Q.value = 1.4;

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0.01, now);
  gainNode.gain.linearRampToValueAtTime(0.24, now + duration * 0.32);
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

  noiseSource.connect(bandpass);
  bandpass.connect(gainNode);
  gainNode.connect(ctx.destination);

  noiseSource.start(now);
  noiseSource.stop(now + duration);
}

// Tactile wooden pointer tap sound for Pokey stick
function playPokeyTapSound() {
  if (!isPageSoundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.065);

  gain.gain.setValueAtTime(0.11, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.07);
}

function togglePageSound() {
  isPageSoundEnabled = !isPageSoundEnabled;
  const label = document.getElementById("soundToggleLabel");
  const icon = document.getElementById("soundToggleIcon");
  if (label) label.textContent = isPageSoundEnabled ? "Page Sound: On" : "Page Sound: Off";
  if (icon) {
    icon.className = isPageSoundEnabled
      ? "fa-solid fa-volume-high text-rose-700"
      : "fa-solid fa-volume-xmark text-stone-400";
  }
  if (isPageSoundEnabled) playPaperFlipSound();
}
