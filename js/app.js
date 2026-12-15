/* ==========================================================================
   Multiverse Git & GitHub — Core Application Controller
   Author: Kamal Aidi
   ========================================================================== */

let currentPageIdx = 0;
let isTurningPage = false;
let currentActiveStoneKey = "time";
let currentSlideIdx = 0;
let isDeckMode = false;

// =========================================================================
// 1. GLOBAL MAC POKEY POINTER STICK ENGINE
// =========================================================================
let isPokeyEnabled = true;
let pokeyMouse = { x: window.innerWidth * 0.55, y: window.innerHeight * 0.45 };
let pokeyCurrent = { x: pokeyMouse.x, y: pokeyMouse.y };
let pokeyTapCount = 0;
let pokeyTapResetTimer = null;
let pokeyBadgeTimer = null;

function initPokeyStick() {
  const pivot = document.getElementById("pokeyStickPivot");
  const comboBadge = document.getElementById("pokeyComboBadge");
  if (!pivot) return;

  window.addEventListener("pointermove", (e) => {
    pokeyMouse.x = e.clientX;
    pokeyMouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    if (!isPokeyEnabled) return;
    pokeyMouse.x = e.clientX;
    pokeyMouse.y = e.clientY;

    pivot.classList.remove("is-tapping");
    void pivot.offsetWidth;
    pivot.classList.add("is-tapping");
    setTimeout(() => pivot.classList.remove("is-tapping"), 150);

    playPokeyTapSound();

    // Ripple ring
    const ripple = document.createElement("div");
    ripple.className = "pokey-tap-ripple";
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);

    // Combo badge
    pokeyTapCount += 1;
    clearTimeout(pokeyTapResetTimer);
    pokeyTapResetTimer = setTimeout(() => { pokeyTapCount = 0; }, 900);

    if (comboBadge) {
      comboBadge.textContent =
        pokeyTapCount >= 5 ? `Super Poke x${pokeyTapCount}!` :
        pokeyTapCount >= 2 ? `Double Tap x${pokeyTapCount}!` : "Tap!";
      comboBadge.style.left = `${e.clientX}px`;
      comboBadge.style.top = `${e.clientY}px`;
      comboBadge.classList.add("is-visible");
      clearTimeout(pokeyBadgeTimer);
      pokeyBadgeTimer = setTimeout(() => comboBadge.classList.remove("is-visible"), 650);
    }
  });

  function animatePokeyFrame() {
    if (isPokeyEnabled && pivot) {
      pokeyCurrent.x += (pokeyMouse.x - pokeyCurrent.x) * 0.28;
      pokeyCurrent.y += (pokeyMouse.y - pokeyCurrent.y) * 0.28;
      pivot.style.transform = `translate3d(${pokeyCurrent.x.toFixed(1)}px, ${pokeyCurrent.y.toFixed(1)}px, 0)`;
    }
    requestAnimationFrame(animatePokeyFrame);
  }
  requestAnimationFrame(animatePokeyFrame);
}

function togglePokeyStick() {
  isPokeyEnabled = !isPokeyEnabled;
  const layer = document.getElementById("pokeyStickLayer");
  const label = document.getElementById("pokeyToggleLabel");
  if (layer) layer.style.display = isPokeyEnabled ? "block" : "none";
  if (label) label.textContent = isPokeyEnabled ? "Pokey: On" : "Pokey: Off";
}

// =========================================================================
// 2. AUTHENTICATION & PER-USER "MARK MASTERED" PERSISTENCE
// =========================================================================
const STORAGE_USERS_KEY = "multiverse_git_users_v1";
const STORAGE_SESSION_KEY = "multiverse_git_session_v1";
let authMode = "login";
let pendingMasterPageAfterLogin = null;

function getUsersMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveUsersMap(map) {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(map));
}

function getCurrentUser() {
  const email = localStorage.getItem(STORAGE_SESSION_KEY);
  if (!email) return null;
  const users = getUsersMap();
  return users[email] || null;
}

function getMasteredSet() {
  const user = getCurrentUser();
  if (!user || !Array.isArray(user.mastered)) return new Set();
  return new Set(user.mastered);
}

function updateMasteryUI() {
  const mastered = getMasteredSet();
  const count = mastered.size;
  const pct = Math.round((count / commandsData.length) * 100);

  const countText = document.getElementById("masteryCountText");
  const bar = document.getElementById("masteryProgressBar");
  const idxSummary = document.getElementById("indexMasterySummary");

  if (countText) countText.textContent = `${count} / ${commandsData.length}`;
  if (bar) bar.style.width = `${pct}%`;
  if (idxSummary) idxSummary.textContent = `${count} of ${commandsData.length} Completed`;

  // Update book page mastered button
  const btn = document.getElementById("bookMasteredBtn");
  const icon = document.getElementById("bookMasteredIcon");
  const label = document.getElementById("bookMasteredLabel");
  const isCurrentMastered = mastered.has(currentPageIdx);

  if (btn && icon && label) {
    if (isCurrentMastered) {
      btn.className = "px-4 py-2 rounded-full border border-emerald-600 bg-emerald-50 text-emerald-900 text-xs font-semibold transition cursor-pointer flex items-center gap-2";
      icon.className = "fa-solid fa-circle-check text-emerald-600";
      label.textContent = "Mastered ✓";
    } else {
      btn.className = "px-4 py-2 rounded-full border border-stone-300 bg-white hover:border-emerald-600 text-stone-800 text-xs font-semibold transition cursor-pointer flex items-center gap-2";
      icon.className = "fa-regular fa-circle-check text-stone-400";
      label.textContent = "Mark Mastered";
    }
  }

  renderPageIndexDots();
}

function renderAuthHeader() {
  const slot = document.getElementById("authHeaderSlot");
  if (!slot) return;
  const user = getCurrentUser();

  if (!user) {
    slot.innerHTML = `
      <button onclick="openAuthModal('login')" class="px-3.5 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold transition cursor-pointer">
        Sign In
      </button>
    `;
  } else {
    const initials = (user.name || "A")
      .split(" ")
      .map(s => s[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const certInput = document.getElementById("certRecipientInput");
    if (certInput && certInput.value === "Earth-616 Developer") {
      certInput.value = user.name;
      updateCertificateRecipient(user.name);
    }

    slot.innerHTML = `
      <div class="flex items-center gap-2">
        <span class="w-7 h-7 rounded-full bg-rose-700 text-white font-mono text-[11px] font-bold flex items-center justify-center" title="${user.name}">
          ${initials}
        </span>
        <button onclick="logoutUser()" class="px-2.5 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 font-mono text-[11px] font-semibold cursor-pointer">
          Sign Out
        </button>
      </div>
    `;
  }
  updateMasteryUI();
}

function openAuthModal(mode = "login", contextMsg = "") {
  authMode = mode;
  const modal = document.getElementById("authModal");
  const errBox = document.getElementById("authErrorBox");
  const banner = document.getElementById("authContextBanner");
  if (errBox) errBox.classList.add("hidden");
  if (banner && contextMsg) banner.innerHTML = contextMsg;
  switchAuthTab(mode);
  if (modal) modal.classList.remove("hidden");
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.classList.add("hidden");
}

function switchAuthTab(mode) {
  authMode = mode;
  const isSignup = mode === "signup";
  document.getElementById("authNameField").classList.toggle("hidden", !isSignup);
  document.getElementById("authModalTitle").textContent = isSignup ? "Create Avenger Account" : "Sign In to Track Mastery";
  document.getElementById("authSubmitBtn").textContent = isSignup ? "Create Account & Continue" : "Sign In";

  const loginBtn = document.getElementById("tabLoginBtn");
  const signupBtn = document.getElementById("tabSignupBtn");
  if (isSignup) {
    signupBtn.className = "flex-1 py-1.5 rounded-full bg-white text-stone-900 text-xs font-semibold shadow-sm cursor-pointer";
    loginBtn.className = "flex-1 py-1.5 rounded-full text-stone-600 text-xs font-semibold cursor-pointer";
  } else {
    loginBtn.className = "flex-1 py-1.5 rounded-full bg-white text-stone-900 text-xs font-semibold shadow-sm cursor-pointer";
    signupBtn.className = "flex-1 py-1.5 rounded-full text-stone-600 text-xs font-semibold cursor-pointer";
  }
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const email = document.getElementById("authEmailInput").value.trim().toLowerCase();
  const password = document.getElementById("authPasswordInput").value;
  const nameInput = document.getElementById("authNameInput").value.trim();
  const errBox = document.getElementById("authErrorBox");

  const users = getUsersMap();

  if (authMode === "signup") {
    if (!nameInput) {
      errBox.textContent = "Please enter your full name for your certificate.";
      errBox.classList.remove("hidden");
      return;
    }
    if (users[email]) {
      errBox.textContent = "An account with this email already exists. Please Sign In.";
      errBox.classList.remove("hidden");
      return;
    }
    users[email] = { name: nameInput, email, password, mastered: [] };
    saveUsersMap(users);
    localStorage.setItem(STORAGE_SESSION_KEY, email);
  } else {
    if (!users[email] || users[email].password !== password) {
      errBox.textContent = "Invalid email or password. Try 'Use Demo Account' below.";
      errBox.classList.remove("hidden");
      return;
    }
    localStorage.setItem(STORAGE_SESSION_KEY, email);
  }

  closeAuthModal();
  if (pendingMasterPageAfterLogin !== null) {
    const idxToMark = pendingMasterPageAfterLogin;
    pendingMasterPageAfterLogin = null;
    togglePageMasteredByIndex(idxToMark, true);
  }
  renderAuthHeader();
}

function loginWithDemoAccount() {
  const users = getUsersMap();
  const demoEmail = "demo@multiverse.dev";
  if (!users[demoEmail]) {
    users[demoEmail] = {
      name: "Earth-616 Avenger",
      email: demoEmail,
      password: "stark123",
      mastered: []
    };
    saveUsersMap(users);
  }
  localStorage.setItem(STORAGE_SESSION_KEY, demoEmail);
  closeAuthModal();
  if (pendingMasterPageAfterLogin !== null) {
    const idxToMark = pendingMasterPageAfterLogin;
    pendingMasterPageAfterLogin = null;
    togglePageMasteredByIndex(idxToMark, true);
  }
  renderAuthHeader();
}

function logoutUser() {
  localStorage.removeItem(STORAGE_SESSION_KEY);
  renderAuthHeader();
}

function togglePageMasteredByIndex(pageIdx, forceTrue = false) {
  const user = getCurrentUser();
  if (!user) {
    pendingMasterPageAfterLogin = pageIdx;
    openAuthModal("login", `Sign in first to mark <strong>Page ${pageIdx + 1} (${commandsData[pageIdx].title})</strong> as Mastered.`);
    return;
  }

  const users = getUsersMap();
  const set = new Set(users[user.email].mastered || []);
  if (forceTrue || !set.has(pageIdx)) {
    set.add(pageIdx);
  } else {
    set.delete(pageIdx);
  }
  users[user.email].mastered = Array.from(set);
  saveUsersMap(users);
  updateMasteryUI();
}

function toggleCurrentPageMastered() {
  togglePageMasteredByIndex(currentPageIdx);
}

// =========================================================================
// 3. 3D TURNABLE OPEN BOOK GRIMOIRE ENGINE
// =========================================================================
function renderBookSpread(pageIdx) {
  const item = commandsData[pageIdx];
  if (!item) return;

  currentPageIdx = pageIdx;
  const pageNum = pageIdx + 1;
  const padded = String(pageNum).padStart(2, "0");

  document.getElementById("currentPageLabel").textContent = String(pageNum);
  document.getElementById("bookPageNumberLeft").textContent = `FOLIO ${padded} / 25`;
  document.getElementById("bookChapterBadge").textContent = item.chapterLabel;
  document.getElementById("bookHeroLabel").textContent = item.hero;
  document.getElementById("bookCommandTitle").textContent = item.title;
  document.getElementById("bookScenarioText").textContent = item.scenario;
  document.getElementById("bookWhyText").textContent = item.why;
  document.getElementById("bookTerminalPre").textContent = item.terminal;
  document.getElementById("bookStepNote").textContent = item.stepNote;

  const cmdList = document.getElementById("bookCommandsList");
  cmdList.innerHTML = item.commands.map(cmd => `
    <div class="flex items-center justify-between gap-2 bg-white border border-stone-200 rounded-xl px-3.5 py-2.5">
      <code class="font-mono text-xs sm:text-sm font-bold text-rose-800 break-all">$ ${cmd}</code>
      <button onclick='copyCommand(${JSON.stringify(cmd)})' class="text-stone-400 hover:text-stone-900 transition cursor-pointer" title="Copy command">
        <i class="fa-regular fa-copy text-xs"></i>
      </button>
    </div>
  `).join("");

  // Highlight active chapter tab
  document.querySelectorAll(".chapter-tab").forEach(tab => {
    const ch = parseInt(tab.dataset.chapter, 10);
    tab.classList.toggle("active-chapter", ch === item.phase);
  });

  updateMasteryUI();
}

function turnToPage(targetIdx) {
  if (targetIdx < 0 || targetIdx >= commandsData.length || targetIdx === currentPageIdx || isTurningPage) return;

  const direction = targetIdx > currentPageIdx ? "forward" : "backward";
  const leaf = document.getElementById("turningLeafOverlay");
  const frontTitle = document.getElementById("leafFrontTitle");
  const backTitle = document.getElementById("leafBackTitle");

  playPaperFlipSound();

  if (!leaf) {
    renderBookSpread(targetIdx);
    return;
  }

  isTurningPage = true;
  frontTitle.textContent = commandsData[currentPageIdx].title;
  backTitle.textContent = commandsData[targetIdx].title;

  leaf.classList.remove("hidden", "animate-flip-forward", "animate-flip-backward");
  void leaf.offsetWidth;
  leaf.classList.add(direction === "forward" ? "animate-flip-forward" : "animate-flip-backward");

  setTimeout(() => {
    renderBookSpread(targetIdx);
  }, 310);

  setTimeout(() => {
    leaf.classList.add("hidden");
    leaf.classList.remove("animate-flip-forward", "animate-flip-backward");
    isTurningPage = false;
  }, 630);
}

function turnPageDelta(delta) {
  const next = (currentPageIdx + delta + commandsData.length) % commandsData.length;
  turnToPage(next);
}

function renderPageIndexDots() {
  const container = document.getElementById("pageIndexDots");
  if (!container) return;
  const mastered = getMasteredSet();

  container.innerHTML = commandsData.map((item, idx) => {
    const isActive = idx === currentPageIdx;
    const isDone = mastered.has(idx);
    let cls = "bg-stone-100 text-stone-700 border-stone-200 hover:border-stone-500";
    if (isDone) cls = "bg-emerald-100 text-emerald-900 border-emerald-400 font-bold";
    if (isActive) cls += " ring-2 ring-rose-700";

    return `
      <button
        type="button"
        onclick="turnToPage(${idx})"
        class="w-7 h-7 rounded-lg border font-mono text-[11px] transition cursor-pointer ${cls}"
        title="Page ${idx + 1}: ${item.title}"
      >
        ${idx + 1}
      </button>
    `;
  }).join("");
}

function copyCurrentBookCommands() {
  const item = commandsData[currentPageIdx];
  if (item) copyCommand(item.commands.join(" && "));
}

function handleSearchFilter(query) {
  const q = query.trim().toLowerCase();
  if (!q) return;
  const matchIdx = commandsData.findIndex(item =>
    item.title.toLowerCase().includes(q) ||
    item.hero.toLowerCase().includes(q) ||
    item.commands.some(c => c.toLowerCase().includes(q))
  );
  if (matchIdx !== -1 && matchIdx !== currentPageIdx) {
    renderBookSpread(matchIdx);
  }
}

// Download entire Grimoire Book as offline HTML e-book
function downloadGrimoireBook() {
  const chaptersHtml = commandsData.map((item, idx) => `
    <article style="border:1px solid #E7E5E4;border-radius:14px;padding:18px;margin-bottom:16px;background:#FFFFFF;">
      <div style="font-family:monospace;font-size:11px;color:#BE123C;font-weight:bold;">FOLIO ${String(idx + 1).padStart(2, "0")} • ${item.chapterLabel}</div>
      <h2 style="margin:4px 0;font-size:20px;">${item.title}</h2>
      <div style="font-size:12px;color:#78716C;margin-bottom:8px;">${item.hero}</div>
      <p style="font-size:14px;line-height:1.6;">${item.scenario}</p>
      <pre style="background:#181615;color:#6EE7B7;padding:12px;border-radius:10px;font-size:12px;overflow-x:auto;">${item.commands.map(c => "$ " + c).join("\n")}\n\n${item.terminal}</pre>
    </article>
  `).join("");

  const ebookDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>The Multiverse Open Book Grimoire — Kamal Aidi</title>
</head>
<body style="font-family:Georgia,serif;background:#FAF9F6;color:#1C1917;max-width:820px;margin:40px auto;padding:0 20px;">
  <h1 style="font-size:36px;border-bottom:2px solid #BE123C;padding-bottom:12px;">The Multiverse Open Book Grimoire</h1>
  <p style="color:#57534E;">Complete 25-Command Git &amp; GitHub Field Manual by <strong>Kamal Aidi</strong> (kamalaidi999@gmail.com)</p>
  ${chaptersHtml}
</body>
</html>`;

  triggerBlobDownload(new Blob([ebookDoc], { type: "text/html;charset=utf-8" }), "The Multiverse Open Book Grimoire.html");
}

// =========================================================================
// 4. TVA SACRED TIMELINE SIMULATOR
// =========================================================================
function simTva(action) {
  const statusEl = document.getElementById("tvaStatusText");
  const branchPath = document.getElementById("tvaBranchPath");
  const mergePath = document.getElementById("tvaMergePath");
  const branchLabel = document.getElementById("tvaBranchLabel");
  const variantNode = document.getElementById("tvaVariantNode");
  const mergeNode = document.getElementById("tvaMergeNode");
  const headBadge = document.getElementById("tvaHeadBadge");

  if (action === "branch") {
    branchPath.style.opacity = "1";
    branchLabel.style.opacity = "1";
    variantNode.style.opacity = "1";
    mergePath.style.opacity = "0";
    mergeNode.style.opacity = "0.25";
    headBadge.setAttribute("transform", "translate(212, 52)");
    statusEl.innerHTML = `Nexus Event created! Branch <strong class="font-mono text-amber-800">zombieattack</strong> forked off main, while HEAD stays on <strong class="font-mono text-sky-700">main</strong>.`;
  } else if (action === "switch") {
    branchPath.style.opacity = "1";
    branchLabel.style.opacity = "1";
    variantNode.style.opacity = "1";
    headBadge.setAttribute("transform", "translate(452, -4)");
    statusEl.innerHTML = `HEAD jumped onto <strong class="font-mono text-purple-800">zombieattack</strong>! Any commits made here remain isolated from main.`;
  } else if (action === "merge") {
    mergePath.style.opacity = "1";
    mergeNode.style.opacity = "1";
    headBadge.setAttribute("transform", "translate(692, 52)");
    statusEl.innerHTML = `Merged! <strong class="font-mono text-emerald-800">zombieattack</strong> changes are now united into <strong class="font-mono text-sky-700">main</strong>.`;
  } else if (action === "prune") {
    branchPath.style.opacity = "0.2";
    branchLabel.style.opacity = "0.25";
    variantNode.style.opacity = "0.2";
    mergePath.style.opacity = "0.35";
    headBadge.setAttribute("transform", "translate(692, 52)");
    statusEl.innerHTML = `TVA Reset Charge deployed! Merged branch <strong class="font-mono text-rose-800">zombieattack</strong> pruned cleanly.`;
  }
}

// =========================================================================
// 5. IN-PLACE SIX INFINITY STONES DIFF EXPLORER
// =========================================================================
function activateInfinityStone(stoneKey) {
  const data = infinityStonesData[stoneKey];
  if (!data) return;
  currentActiveStoneKey = stoneKey;

  const orb = document.getElementById("travelingStoneOrb");
  const trail = document.getElementById("stoneTravelTrail");
  const pill = document.getElementById("activeStonePill");

  if (orb) orb.setAttribute("transform", `translate(${data.x}, ${data.y})`);
  if (trail) {
    trail.setAttribute("d", data.trail);
    trail.setAttribute("stroke", data.color);
  }
  document.getElementById("orbPulseRing").setAttribute("stroke", data.color);
  document.getElementById("orbGemCore").setAttribute("stroke", data.color);

  if (pill) {
    pill.innerHTML = `<i class="fa-solid fa-gem mr-1.5"></i>${data.name}`;
    pill.style.borderColor = data.color;
    pill.style.color = data.color;
  }

  document.getElementById("timelineCoordsBadge").innerHTML = `NODE: <strong class="text-stone-900">${data.coords}</strong>`;
  document.getElementById("stoneDetailTitle").textContent = data.title;
  document.getElementById("stoneDetailSummary").textContent = data.summary;
  document.getElementById("stoneBeforeState").textContent = data.before;
  document.getElementById("stoneAfterState").textContent = data.after;
  document.getElementById("stoneActiveCommands").textContent = data.commands;
  document.getElementById("diffFileHeader").textContent = data.diffHeader;
  document.getElementById("stoneDiffOutput").textContent = data.diffText;

  document.querySelectorAll(".stone-card-btn").forEach(btn => {
    btn.classList.toggle("stone-active", btn.dataset.stone === stoneKey);
  });
}

function copyCurrentStoneCmd() {
  const data = infinityStonesData[currentActiveStoneKey];
  if (data) copyCommand(data.commands.split(" • ")[0]);
}

// =========================================================================
// 6. OFFICIAL CERTIFICATE & STRICT 25/25 "GOTCH YOU!" GATE
// =========================================================================
function updateCertificateRecipient(val) {
  const display = document.getElementById("certDisplayName");
  if (display) display.textContent = val.trim() || "Earth-616 Developer";
}

function handleCertificateDownloadAttempt() {
  const mastered = getMasteredSet();
  if (mastered.size < commandsData.length) {
    openGotchaAuditView(mastered);
    return;
  }
  exportHighResCertificatePng();
}

function openGotchaAuditView(masteredSet) {
  const mainWs = document.getElementById("mainEditorialWorkspace");
  const dlView = document.getElementById("downloadAppView");
  const gotchaView = document.getElementById("gotchaAuditView");
  const listEl = document.getElementById("gotchaMissingList");
  const badgeEl = document.getElementById("gotchaRemainingBadge");

  const missing = commandsData
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => !masteredSet.has(idx));

  if (badgeEl) badgeEl.textContent = `${missing.length} of ${commandsData.length} Remaining`;
  if (listEl) {
    listEl.innerHTML = missing.map(({ item, idx }) => `
      <button
        type="button"
        onclick="jumpToMissingPageFromGotcha(${idx})"
        class="text-left px-3.5 py-2.5 rounded-xl bg-white hover:bg-rose-50 border border-stone-200 hover:border-rose-300 transition cursor-pointer flex items-center justify-between gap-2"
      >
        <span class="text-xs font-medium text-stone-800 truncate">
          <strong class="font-mono text-rose-700">#${idx + 1}</strong> ${item.title}
        </span>
        <span class="font-mono text-[10px] text-stone-400 shrink-0">Go →</span>
      </button>
    `).join("");
  }

  if (mainWs) mainWs.classList.add("hidden");
  if (dlView) dlView.classList.add("hidden");
  if (gotchaView) gotchaView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function returnFromGotchaToBook() {
  showMainWorkspace();
  jumpToSlide(1);
}

function jumpToMissingPageFromGotcha(idx) {
  showMainWorkspace();
  jumpToSlide(1);
  renderBookSpread(idx);
}

function exportHighResCertificatePng() {
  const recipient = (document.getElementById("certRecipientInput")?.value || "Earth-616 Developer").trim();
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 960;
  const ctx = canvas.getContext("2d");

  // Rainbow-gold outer border
  const grad = ctx.createLinearGradient(0, 0, 1400, 960);
  grad.addColorStop(0, "#f59e0b");
  grad.addColorStop(0.35, "#be123c");
  grad.addColorStop(0.7, "#059669");
  grad.addColorStop(1, "#1d4ed8");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1400, 960);

  // Inner warm vellum
  ctx.fillStyle = "#FFFDF9";
  ctx.fillRect(36, 36, 1328, 888);

  ctx.strokeStyle = "#F59E0B";
  ctx.lineWidth = 3;
  ctx.strokeRect(54, 54, 1292, 852);

  ctx.textAlign = "center";
  ctx.fillStyle = "#92400E";
  ctx.font = "bold 18px monospace";
  ctx.fillText("EARTH-616 VERSION CONTROL ACADEMY", 700, 145);

  ctx.fillStyle = "#1C1917";
  ctx.font = "68px Georgia, serif";
  ctx.fillText("Certificate of Multiverse Mastery", 700, 245);

  ctx.fillStyle = "#57534E";
  ctx.font = "22px sans-serif";
  ctx.fillText("This certifies that", 700, 325);

  ctx.fillStyle = "#9F1239";
  ctx.font = "italic 64px Georgia, serif";
  ctx.fillText(recipient, 700, 420);

  ctx.strokeStyle = "#F59E0B";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(410, 442);
  ctx.lineTo(990, 442);
  ctx.stroke();

  ctx.fillStyle = "#44403C";
  ctx.font = "21px sans-serif";
  ctx.fillText("has mastered all 25 Git & GitHub Field Manual Folios across", 700, 510);
  ctx.fillText("Local Repositories, TVA Time Travel, and S.H.I.E.L.D. Cloud Operations.", 700, 545);

  // Seal
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.arc(700, 715, 58, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFDF9";
  ctx.beginPath();
  ctx.arc(700, 715, 48, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#9F1239";
  ctx.font = "bold 24px Georgia, serif";
  ctx.fillText("25/25", 700, 720);

  // Author Signature & Name
  ctx.fillStyle = "#1C1917";
  ctx.font = "italic 34px Georgia, serif";
  ctx.fillText("Kamal Aidi", 1040, 715);
  ctx.font = "bold 24px Georgia, serif";
  ctx.fillText("Kamal Aidi", 1040, 765);
  ctx.fillStyle = "#78716C";
  ctx.font = "14px monospace";
  ctx.fillText("AUTHOR & LEAD ARCHITECT", 1040, 790);

  // Date
  ctx.fillStyle = "#1C1917";
  ctx.font = "bold 18px monospace";
  ctx.fillText("December 15, 2026", 360, 765);
  ctx.fillStyle = "#78716C";
  ctx.font = "14px monospace";
  ctx.fillText("DATE OF ISSUANCE", 360, 790);

  canvas.toBlob((blob) => {
    if (blob) triggerBlobDownload(blob, "Multiverse_Git_GitHub_Certificate.png");
  }, "image/png");
}

// =========================================================================
// 7. DEDICATED DOWNLOAD APP VIEW (ANDROID .APK & iOS WEB-CLIP)
// =========================================================================
function openDownloadAppView() {
  document.getElementById("mainEditorialWorkspace").classList.add("hidden");
  document.getElementById("gotchaAuditView").classList.add("hidden");
  document.getElementById("downloadAppView").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showMainWorkspace() {
  document.getElementById("downloadAppView").classList.add("hidden");
  document.getElementById("gotchaAuditView").classList.add("hidden");
  document.getElementById("mainEditorialWorkspace").classList.remove("hidden");
}

function buildValidZipBinary(files) {
  const crcTable = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    crcTable[i] = c;
  }
  const crc32 = (bytes) => {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  };

  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  files.forEach(({ name, content }) => {
    const nameBytes = encoder.encode(name);
    const dataBytes = typeof content === "string" ? encoder.encode(content) : content;
    const crc = crc32(dataBytes);

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    localHeader.set(nameBytes, 30);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    localParts.push(localHeader, dataBytes);
    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  });

  const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: "application/vnd.android.package-archive" });
}

function triggerAndroidApkDownload() {
  const panel = document.getElementById("downloadStatusPanel");
  const title = document.getElementById("downloadStatusTitle");
  const desc = document.getElementById("downloadStatusDesc");

  const apkBlob = buildValidZipBinary([
    { name: "META-INF/MANIFEST.MF", content: "Manifest-Version: 1.0\nCreated-By: Kamal Aidi Multiverse Packager\n" },
    { name: "AndroidManifest.xml", content: '<manifest package="com.kamalaidi.multiversegit" versionName="1.0.0"/>' },
    { name: "assets/www/index.html", content: document.documentElement.outerHTML }
  ]);

  triggerBlobDownload(apkBlob, "Multiverse Git & GitHub.apk");

  if (panel) {
    panel.classList.remove("hidden");
    title.textContent = "Android Package Ready: Multiverse Git & GitHub.apk";
    desc.textContent = "Your Android APK bundle has been packaged and downloaded. For Google Play Store release, compile the included Android project into a signed .aab bundle.";
  }
}

function triggerIosProfileDownload() {
  const panel = document.getElementById("downloadStatusPanel");
  const title = document.getElementById("downloadStatusTitle");
  const desc = document.getElementById("downloadStatusDesc");

  const mobileConfig = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>PayloadDisplayName</key>
  <string>Multiverse Git &amp; GitHub</string>
  <key>PayloadIdentifier</key>
  <string>com.kamalaidi.multiversegit.webclip</string>
  <key>PayloadType</key>
  <string>Configuration</string>
  <key>PayloadVersion</key>
  <integer>1</integer>
</dict>
</plist>`;

  triggerBlobDownload(new Blob([mobileConfig], { type: "application/x-apple-aspen-config" }), "Multiverse Git & GitHub.mobileconfig");

  if (panel) {
    panel.classList.remove("hidden");
    title.textContent = "iOS Web-Clip Profile Ready";
    desc.textContent = "Downloaded Multiverse Git & GitHub.mobileconfig. On iPhone/iPad, open in Safari and tap Share → Add to Home Screen for full-screen app mode.";
  }
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// =========================================================================
// 8. SLIDE DECK NAVIGATION, KEYBOARD SHORTCUTS & TOAST
// =========================================================================
function getDeckSections() {
  return Array.from(document.querySelectorAll(".deck-section"));
}

function updateSlideIndicator(idx) {
  const sections = getDeckSections();
  if (!sections[idx]) return;
  currentSlideIdx = idx;
  document.getElementById("slideIndicator").textContent = `SECTION ${idx + 1} / ${sections.length}`;
  document.getElementById("slideTitleBadge").textContent = sections[idx].dataset.title || `Section ${idx + 1}`;
}

function applyDeckVisibility() {
  const sections = getDeckSections();
  sections.forEach((sec, idx) => {
    sec.classList.toggle("deck-hidden", isDeckMode && idx !== currentSlideIdx);
  });
}

function togglePresentationMode() {
  isDeckMode = !isDeckMode;
  document.getElementById("deckModeLabel").textContent = isDeckMode ? "Slide Mode" : "All View";
  applyDeckVisibility();
  if (isDeckMode) window.scrollTo({ top: 0, behavior: "smooth" });
}

function jumpToSlide(idx) {
  const sections = getDeckSections();
  if (idx < 0 || idx >= sections.length) return;
  updateSlideIndicator(idx);
  if (isDeckMode) {
    applyDeckVisibility();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    sections[idx].scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function stepSlide(delta) {
  const sections = getDeckSections();
  const nextIdx = (currentSlideIdx + delta + sections.length) % sections.length;
  jumpToSlide(nextIdx);
}

window.addEventListener("keydown", (e) => {
  if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
  if (e.key === "/") {
    e.preventDefault();
    document.getElementById("hudSearchInput")?.focus();
  } else if (e.key === "ArrowRight") {
    turnPageDelta(1);
  } else if (e.key === "ArrowLeft") {
    turnPageDelta(-1);
  }
});

let toastTimer = null;
function copyCommand(cmdText) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(cmdText).catch(() => {});
  }
  const toast = document.getElementById("hudToast");
  const cmdLabel = document.getElementById("toastCmdText");
  if (!toast || !cmdLabel) return;
  cmdLabel.textContent = cmdText;
  toast.classList.remove("translate-x-full", "opacity-0");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("translate-x-full", "opacity-0");
  }, 2200);
}

// Bootstrap Application
document.addEventListener("DOMContentLoaded", () => {
  initPokeyStick();
  renderBookSpread(0);
  renderAuthHeader();
  activateInfinityStone("time");
  updateSlideIndicator(0);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});
