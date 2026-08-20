"use strict";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const storage = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn(`Could not read ${key} from LocalStorage.`, error);
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn(`Could not save ${key} to LocalStorage.`, error);
      return false;
    }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch (error) { console.warn(`Could not remove ${key}.`, error); }
  },
};

const BRAND_LOGO_TEXT = "𓆝.°•";

const BRAND_LOGO_IMAGE = "";

$$(".brand-mark").forEach((mark) => {
  mark.textContent = BRAND_LOGO_TEXT || "≋";
});

if (BRAND_LOGO_IMAGE) {
  $$(".brand-mark").forEach((mark) => {
    const fallback = BRAND_LOGO_TEXT || "≋";
    const image = document.createElement("img");
    image.className = "brand-logo-image";
    image.src = BRAND_LOGO_IMAGE;
    image.alt = "";
    image.addEventListener("error", () => {
      mark.textContent = fallback;
    });
    mark.textContent = "";
    mark.append(image);
  });
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

const retroPopupMessages = {
  File: "Still Afloat Paint cannot open files here. It is very committed to this one untitled canvas.",
  Edit: "Undo is unavailable. Please call it a bold creative decision.",
  View: "You are already viewing the canvas. Excellent detective work.",
  Image: "Image settings are taking a quiet day off. The canvas will remain exactly this dramatic.",
  Options: "Your options are: pick a color, choose a tool, and make something wonderful.",
  Help: "Help file found: perfection is not required. Draw something strange on purpose.",
  "Paint Minimize": "Paint refuses to minimize. It says the doodle deserves screen time.",
  "Paint Maximize": "Paint is already feeling pretty important today.",
  "Paint Close": "Nice try. Your drawing is staying open so it can keep saving itself.",
  Back: "No history available. The past can stay in the past for a minute.",
  Forward: "Nothing is waiting ahead. One page at a time.",
  Refresh: "Refresh declined. The ocean is already moving enough.",
  Home: "You found the pretend Home button. The real Home link is in the navigation panel.",
  Favorites: "Favorites folder is empty. You may nominate yourself.",
  Settings: "Settings are unavailable. The computer suggests drinking some water instead.",
  Minimize: "This window is emotionally unable to become smaller right now.",
  Maximize: "The window says this is already plenty of responsibility.",
  Close: "Close request denied. Still Afloat would like to remain afloat."
};

function showRetroDialog(title, message) {
  document.querySelector(".retro-dialog-layer")?.remove();
  const layer = document.createElement("div");
  layer.className = "retro-dialog-layer";
  layer.innerHTML = `
    <div class="retro-dialog" role="dialog" aria-modal="true" aria-label="${title}">
      <div class="retro-dialog-titlebar"><strong>${title}</strong><button type="button" class="retro-dialog-x" aria-label="Close message">×</button></div>
      <div class="retro-dialog-body"><span class="retro-dialog-icon" aria-hidden="true">i</span><p></p></div>
      <div class="retro-dialog-actions"><button type="button" class="retro-dialog-ok">OK</button></div>
    </div>`;
  layer.querySelector("p").textContent = message;
  document.body.append(layer);
  const close = () => layer.remove();
  layer.querySelector(".retro-dialog-ok").addEventListener("click", close);
  layer.querySelector(".retro-dialog-x").addEventListener("click", close);
  layer.addEventListener("click", (event) => { if (event.target === layer) close(); });
  layer.querySelector(".retro-dialog-ok").focus();
}

document.addEventListener("click", (event) => {
  const explicit = event.target.closest("[data-retro-popup]");
  if (explicit) {
    const key = explicit.dataset.retroPopup;
    showRetroDialog(key === "File" ? "Still Afloat Paint" : key, retroPopupMessages[key] || "This menu is decorative today.");
    return;
  }
  const fakeBrowserButton = event.target.closest(".browser-nav-icons button, .browser-mini-icons button, .window-controls button");
  if (!fakeBrowserButton) return;
  const label = (fakeBrowserButton.getAttribute("aria-label") || "Button").replace(/\s*\(decorative only\)\s*/i, "").trim();
  const key = label.split(" ")[0];
  showRetroDialog("Still Afloat", retroPopupMessages[key] || "That button looks official, but it is mostly here for the vintage atmosphere.");
});

const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  $$("#navLinks a").forEach((link) => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
    { threshold: 0.08 }
  );
  $$(".reveal").forEach((element) => observer.observe(element));
} else {
  $$(".reveal").forEach((element) => element.classList.add("visible"));
}

const moodRecommendations = {
  anxious: {
    icon: "◔",
    title: "Your brain is predicting disasters again",
    text: "Do not argue with it yet. Slow your breathing down and give your nervous system a chance to catch up.",
    href: "calm.html",
    button: "Calm my nervous system",
  },
  sad: {
    icon: "☂",
    title: "Stop trying to make the sadness productive",
    text: "Write down what actually hurts. It does not need to sound smart, useful, or hopeful.",
    href: "journal.html",
    button: "Get it out",
  },
  angry: {
    icon: "✦",
    title: "You have energy that needs somewhere to go",
    text: "Take down the fake wall or fill the canvas with scribbles. Keep the release harmless.",
    href: "activities.html",
    button: "Break something harmless",
  },
  overwhelmed: {
    icon: "≈",
    title: "You are trying to process twenty things at once",
    text: "Do not. Give yourself exactly sixty seconds where nothing needs fixing.",
    href: "calm.html",
    button: "Give me one minute",
  },
  numb: {
    icon: "○",
    title: "You do not need to force a profound feeling",
    text: "Start with something very simple: sight, sound, touch, or a screen full of bubbles.",
    href: "activities.html",
    button: "Give my brain something",
  },
  okay: {
    icon: "☀",
    title: "Use the boring good moment wisely",
    text: "Write something future you might need when things feel hard again, or make a safety plan while your head is clearer.",
    href: "support.html#reminders",
    button: "Leave future-me a note",
  },
};

if ($$(".mood-card").length) {
  $$(".mood-card").forEach((button) => button.addEventListener("click", () => {
    $$(".mood-card").forEach((card) => card.classList.remove("selected"));
    button.classList.add("selected");
    const data = moodRecommendations[button.dataset.mood];
    const icon = $("#recommendationIcon");
    const title = $("#recommendationTitle");
    const text = $("#recommendationText");
    const link = $("#recommendationLink");
    if (icon) icon.textContent = data.icon;
    if (title) title.textContent = data.title;
    if (text) text.textContent = data.text;
    if (link) { link.textContent = data.button; link.href = data.href; }
    $("#recommendationCard")?.classList.remove("hidden");
  }));
}

const journalForm = $("#journalForm");
if (journalForm) {
  let journalEntries = storage.get("stillafloat-journal", []);
  const journalText = $("#journalText");
  const characterCount = $("#characterCount");
  journalText?.addEventListener("input", () => {
    if (characterCount) characterCount.textContent = `${journalText.value.length} / 4000`;
  });

  function formatDate(timestamp) {
    return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(timestamp));
  }
  function renderJournal() {
    const list = $("#entryList");
    const empty = $("#journalEmpty");
    if (!list || !empty) return;
    list.innerHTML = "";
    empty.classList.toggle("hidden", journalEntries.length > 0);
    journalEntries.forEach((entry) => {
      const article = document.createElement("article");
      article.className = "entry-card";
      const header = document.createElement("header");
      const headingGroup = document.createElement("div");
      const title = document.createElement("h4");
      title.textContent = entry.title || "Untitled entry";
      const meta = document.createElement("div");
      meta.className = "entry-meta";
      meta.textContent = `${entry.mood} • ${formatDate(entry.createdAt)}`;
      headingGroup.append(title, meta);
      const deleteButton = document.createElement("button");
      deleteButton.className = "entry-delete";
      deleteButton.type = "button";
      deleteButton.textContent = "Delete";
      deleteButton.setAttribute("aria-label", `Delete ${title.textContent}`);
      deleteButton.addEventListener("click", () => {
        journalEntries = journalEntries.filter((item) => item.id !== entry.id);
        storage.set("stillafloat-journal", journalEntries);
        renderJournal();
        showToast("Entry deleted");
      });
      const body = document.createElement("p");
      body.textContent = entry.text;
      header.append(headingGroup, deleteButton);
      article.append(header, body);
      list.append(article);
    });
  }
  renderJournal();

  journalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = journalText.value.trim();
    if (!text) { showToast("Put one honest sentence down first"); journalText.focus(); return; }
    journalEntries.unshift({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      title: $("#journalTitle")?.value.trim() || "",
      mood: $("#journalMood")?.value || "Not selected",
      text,
      createdAt: Date.now(),
    });
    storage.set("stillafloat-journal", journalEntries);
    event.target.reset();
    if (characterCount) characterCount.textContent = "0 / 4000";
    renderJournal();
    showToast("Saved. One less thing stuck in your head.");
  });

  $("#clearJournal")?.addEventListener("click", () => {
    if (!journalEntries.length) return;
    if (window.confirm("Delete every saved journal entry from this browser?")) {
      journalEntries = [];
      storage.set("stillafloat-journal", journalEntries);
      renderJournal();
      showToast("Journal cleared");
    }
  });
}

const breathingButton = $("#breathingButton");
if (breathingButton) {
  const breathingSteps = [
    { label: "Inhale", status: "Slow breath in. Nothing else to solve yet.", className: "inhale" },
    { label: "Hold", status: "Hold gently. No need to turn this into a competition.", className: "hold" },
    { label: "Exhale", status: "Let the air out slowly. Longer and easier.", className: "exhale" },
    { label: "Hold", status: "Pause. Then do the boring useful thing again.", className: "hold" },
  ];
  let breathingActive = false, breathingStepIndex = 0, breathingCountdown = 4, breathingInterval = null;
  function setBreathingVisual(step) {
    const circle = $("#breathingCircle");
    if (!circle) return;
    circle.classList.remove("inhale", "hold", "exhale");
    void circle.offsetWidth;
    circle.classList.add(step.className);
    $("#breathingInstruction").textContent = step.label;
    $("#breathingStatus").textContent = step.status;
  }
  function stopBreathing() {
    breathingActive = false;
    window.clearInterval(breathingInterval);
    breathingInterval = null;
    $("#breathingCircle")?.classList.remove("inhale", "hold", "exhale");
    if ($("#breathingInstruction")) $("#breathingInstruction").textContent = "Ready?";
    if ($("#breathingCount")) $("#breathingCount").textContent = "4–4–4–4";
    if ($("#breathingStatus")) $("#breathingStatus").textContent = "Four seconds in. Hold. Four out. Hold. No enlightenment required.";
    breathingButton.textContent = "Start breathing";
  }
  breathingButton.addEventListener("click", () => {
    if (breathingActive) return stopBreathing();
    breathingActive = true; breathingStepIndex = 0; breathingCountdown = 4;
    breathingButton.textContent = "Stop";
    setBreathingVisual(breathingSteps[0]);
    $("#breathingCount").textContent = String(breathingCountdown);
    breathingInterval = window.setInterval(() => {
      breathingCountdown -= 1;
      if (breathingCountdown <= 0) {
        breathingStepIndex = (breathingStepIndex + 1) % breathingSteps.length;
        breathingCountdown = 4;
        setBreathingVisual(breathingSteps[breathingStepIndex]);
      }
      $("#breathingCount").textContent = String(breathingCountdown);
    }, 1000);
  });
}

const groundingNext = $("#groundingNext");
if (groundingNext) {
  const groundingSteps = [
    ["5", "Name five things you can see."],
    ["4", "Name four things you can feel or touch."],
    ["3", "Name three things you can hear."],
    ["2", "Name two things you can smell."],
    ["1", "Name one thing you can taste or one kind thing you can tell yourself."],
  ];
  let groundingIndex = 0;
  function renderGrounding() {
    $("#groundingNumber").textContent = groundingSteps[groundingIndex][0];
    $("#groundingPrompt").textContent = groundingSteps[groundingIndex][1];
    $("#groundingDots").innerHTML = groundingSteps.map((_, i) => `<span class="${i <= groundingIndex ? "active" : ""}"></span>`).join("");
    const back = $("#groundingBack");
    if (back) back.disabled = groundingIndex === 0;
    groundingNext.textContent = groundingIndex === groundingSteps.length - 1 ? "Restart" : "Next";
  }
  renderGrounding();
  groundingNext.addEventListener("click", () => { groundingIndex = groundingIndex === groundingSteps.length - 1 ? 0 : groundingIndex + 1; renderGrounding(); });
  $("#groundingBack")?.addEventListener("click", () => { groundingIndex = Math.max(0, groundingIndex - 1); renderGrounding(); });
}

const timerButton = $("#timerButton");
if (timerButton) {
  let timerSeconds = 60, timerActive = false, timerInterval = null;
  function renderTimer() {
    const minutes = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
    const seconds = String(timerSeconds % 60).padStart(2, "0");
    $("#timerDisplay").textContent = `${minutes}:${seconds}`;
    $("#timerProgress").style.width = `${((60 - timerSeconds) / 60) * 100}%`;
  }
  function resetTimer() {
    window.clearInterval(timerInterval);
    timerInterval = null; timerActive = false; timerSeconds = 60;
    renderTimer();
    timerButton.textContent = "Fine. Start the clock.";
    $("#timerMessage").textContent = "That's it. For sixty seconds, nothing needs an answer.";
  }
  renderTimer();
  timerButton.addEventListener("click", () => {
    if (timerActive) return resetTimer();
    if (timerSeconds === 0) resetTimer();
    timerActive = true;
    timerButton.textContent = "Stop timer";
    $("#timerMessage").textContent = "Stay here. Let the seconds pass. Your problems can wait sixty seconds.";
    timerInterval = window.setInterval(() => {
      timerSeconds -= 1; renderTimer();
      if (timerSeconds <= 0) {
        window.clearInterval(timerInterval); timerActive = false;
        timerButton.textContent = "Start again";
        $("#timerMessage").textContent = "There. You survived another minute. Now pick the next decent thing.";
        showToast("One minute down. That counts.");
      }
    }, 1000);
  });
}

const activityTabs = $$(".tab-button");
if (activityTabs.length) {
  activityTabs.forEach((button) => button.addEventListener("click", () => {
    const target = button.dataset.tab;
    activityTabs.forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    $$(".activity-panel").forEach((panel) => {
      const active = panel.dataset.panel === target;
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });
    if (target === "scribble" && window.resizeStillAfloatCanvas) window.resizeStillAfloatCanvas();
  }));
}

const bubbleBoard = $("#bubbleBoard");
if (bubbleBoard) {
  const bubbleCount = 24;
  let poppedBubbles = 0;
  function buildBubbles() {
    bubbleBoard.innerHTML = ""; poppedBubbles = 0;
    $("#bubbleScore").textContent = "0";
    $("#bubbleTotal").textContent = String(bubbleCount);
    for (let i = 0; i < bubbleCount; i += 1) {
      const bubble = document.createElement("button");
      bubble.type = "button"; bubble.className = "bubble";
      bubble.setAttribute("aria-label", `Pop bubble ${i + 1}`);
      bubble.style.transform = `scale(${0.76 + Math.random() * 0.32})`;
      bubble.addEventListener("click", () => {
        if (bubble.classList.contains("popped")) return;
        bubble.classList.add("popped"); poppedBubbles += 1;
        $("#bubbleScore").textContent = String(poppedBubbles);
        if (poppedBubbles === bubbleCount) showToast("Every bubble is gone. Your only job was to finish that.");
      });
      bubbleBoard.append(bubble);
    }
  }
  buildBubbles();
  $("#resetBubbles")?.addEventListener("click", buildBubbles);
}

const wallBoard = $("#wallBoard");
if (wallBoard) {
  const wallColors = [
    ["#bb755d", "#e0aa8d"], ["#587aa6", "#8eb5dd"], ["#6d8f62", "#a7c99c"],
    ["#8b68a7", "#bda0d3"], ["#c28b48", "#e6bb73"], ["#4d9b98", "#83c8c4"],
    ["#9b5864", "#d18a96"], ["#6f7785", "#aeb6c2"]
  ];
  const brickCount = 36;
  let smashCount = Number(storage.get("stillafloat-wall-smashes", 0)) || 0;
  let smashing = false;

  function buildInfiniteWall() {
    wallBoard.innerHTML = "";
    const colors = wallColors[smashCount % wallColors.length];
    wallBoard.style.setProperty("--brick-dark", colors[0]);
    wallBoard.style.setProperty("--brick-light", colors[1]);
    for (let i = 0; i < brickCount; i += 1) {
      const brick = document.createElement("span");
      brick.className = "wall-brick";
      brick.style.setProperty("--delay", `${(Math.random() * 0.12).toFixed(3)}s`);
      brick.style.setProperty("--dx", `${Math.round((Math.random() - .5) * 190)}px`);
      brick.style.setProperty("--dy", `${Math.round(75 + Math.random() * 150)}px`);
      brick.style.setProperty("--rot", `${Math.round((Math.random() - .5) * 130)}deg`);
      wallBoard.append(brick);
    }
    $("#wallHitCount").textContent = String(smashCount);
  }

  wallBoard.addEventListener("click", () => {
    if (smashing) return;
    smashing = true;
    wallBoard.classList.add("smashing");
    smashCount += 1;
    storage.set("stillafloat-wall-smashes", smashCount);
    $("#wallHitCount").textContent = String(smashCount);
    showToast(["CRASH.", "That wall had it coming.", "New wall incoming.", "Very convincing demolition."][smashCount % 4]);
    window.setTimeout(() => {
      wallBoard.classList.remove("smashing");
      buildInfiniteWall();
      smashing = false;
    }, 720);
  });

  $("#resetWall")?.addEventListener("click", () => {
    smashCount = 0;
    storage.set("stillafloat-wall-smashes", smashCount);
    wallBoard.classList.remove("smashing");
    buildInfiniteWall();
    smashing = false;
    showToast("Smash counter reset. The wall remains suspicious.");
  });

  buildInfiniteWall();
}

const canvas = $("#scribbleCanvas");
if (canvas) {
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const overlay = $("#lassoOverlay");
  const overlayContext = overlay?.getContext("2d");
  let drawing = false;
  let lastPoint = null;
  let restoreAfterResize = storage.get("stillafloat-scribble", "");
  const validTools = ["pencil", "eraser", "diagonal", "blocky", "color-erase", "lasso"];
  let paintTool = storage.get("stillafloat-paint-tool", "pencil");
  if (!validTools.includes(paintTool)) paintTool = "pencil";
  let paintColor = storage.get("stillafloat-paint-color", "#000000");

  let lassoPoints = [];
  let floatingSelection = null;
  let draggingSelection = false;
  let dragStart = null;
  let selectionStart = null;

  const paintStatus = $("#paintStatus");
  const paintColorPreview = $("#paintColorPreview");

  function setPaintStatus(message) {
    if (paintStatus) paintStatus.textContent = message;
  }

  function syncPaintUI() {
    $$(".paint-tool[data-paint-tool]").forEach((button) => {
      button.classList.toggle("active", button.dataset.paintTool === paintTool);
    });
    $$("[data-paint-color]").forEach((button) => {
      button.classList.toggle("active", button.dataset.paintColor.toLowerCase() === paintColor.toLowerCase());
    });
    if (paintColorPreview) paintColorPreview.style.background = paintColor;
    canvas.dataset.tool = paintTool;
  }

  function drawSavedImage(dataUrl) {
    if (!dataUrl) return;
    const image = new Image();
    image.onload = () => {
      context.save();
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      context.restore();
    };
    image.src = dataUrl;
  }

  function saveCanvas() {
    try { storage.set("stillafloat-scribble", canvas.toDataURL("image/png")); } catch (_) {}
  }

  function clearOverlay() {
    if (!overlayContext || !overlay) return;
    overlayContext.setTransform(1, 0, 0, 1, 0, 0);
    overlayContext.clearRect(0, 0, overlay.width, overlay.height);
  }

  function resizeCanvasForDisplay() {
    if (floatingSelection) commitSelection();
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scale = window.devicePixelRatio || 1;
    let snapshot = restoreAfterResize;
    if (!snapshot && canvas.width && canvas.height) {
      try { snapshot = canvas.toDataURL("image/png"); } catch (_) {}
    }
    const newWidth = Math.floor(rect.width * scale);
    const newHeight = Math.floor(rect.height * scale);
    if (canvas.width !== newWidth || canvas.height !== newHeight) {
      canvas.width = newWidth;
      canvas.height = newHeight;
      if (overlay) { overlay.width = newWidth; overlay.height = newHeight; }
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.lineCap = "round";
      context.lineJoin = "round";
      if (snapshot) drawSavedImage(snapshot);
    } else {
      context.setTransform(scale, 0, 0, scale, 0, 0);
      if (overlay && (overlay.width !== newWidth || overlay.height !== newHeight)) { overlay.width = newWidth; overlay.height = newHeight; }
    }
    clearOverlay();
    restoreAfterResize = "";
  }

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function rawPoint(event) {
    const p = canvasPoint(event);
    const rect = canvas.getBoundingClientRect();
    return { x: p.x * (canvas.width / rect.width), y: p.y * (canvas.height / rect.height) };
  }

  function parseHex(hex) {
    const value = hex.replace("#", "");
    return [parseInt(value.slice(0,2),16), parseInt(value.slice(2,4),16), parseInt(value.slice(4,6),16)];
  }

  function eraseColor(rgb, tolerance = 38) {
    commitSelection();
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    const image = context.getImageData(0, 0, canvas.width, canvas.height);
    let changed = 0;
    for (let i = 0; i < image.data.length; i += 4) {
      if (image.data[i + 3] === 0) continue;
      const dr = image.data[i] - rgb[0];
      const dg = image.data[i + 1] - rgb[1];
      const db = image.data[i + 2] - rgb[2];
      if (Math.sqrt(dr * dr + dg * dg + db * db) <= tolerance) {
        image.data[i + 3] = 0;
        changed += 1;
      }
    }
    context.putImageData(image, 0, 0);
    context.restore();
    if (changed) {
      saveCanvas();
      setPaintStatus(`Removed ${changed.toLocaleString()} pixels of that color.`);
    } else setPaintStatus("That color is not really on the canvas. Very sneaky.");
  }

  function eraseColorAt(event) {
    const p = rawPoint(event);
    const x = Math.max(0, Math.min(canvas.width - 1, Math.floor(p.x)));
    const y = Math.max(0, Math.min(canvas.height - 1, Math.floor(p.y)));
    context.save(); context.setTransform(1,0,0,1,0,0);
    const pixel = context.getImageData(x, y, 1, 1).data;
    context.restore();
    if (!pixel[3]) return setPaintStatus("Click directly on a doodle color to erase every matching part.");
    eraseColor([pixel[0], pixel[1], pixel[2]]);
  }

  function drawBlocky(from, to, size, color) {
    const dx = to.x - from.x, dy = to.y - from.y;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const steps = Math.ceil(distance / Math.max(2, size * .35));
    context.fillStyle = color;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const x = from.x + dx * t;
      const y = from.y + dy * t;
      context.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), Math.round(size), Math.round(size));
    }
  }

  function pointInSelection(point) {
    if (!floatingSelection) return false;
    return point.x >= floatingSelection.x && point.x <= floatingSelection.x + floatingSelection.width &&
      point.y >= floatingSelection.y && point.y <= floatingSelection.y + floatingSelection.height;
  }

  function renderLassoOverlay() {
    if (!overlayContext || !overlay) return;
    clearOverlay();
    overlayContext.save();
    overlayContext.setLineDash([6, 5]);
    overlayContext.lineWidth = Math.max(1, window.devicePixelRatio || 1);
    overlayContext.strokeStyle = "#000000";
    if (floatingSelection) {
      overlayContext.drawImage(floatingSelection.canvas, floatingSelection.x, floatingSelection.y);
      overlayContext.beginPath();
      floatingSelection.path.forEach((p, i) => {
        const x = floatingSelection.x + p.x, y = floatingSelection.y + p.y;
        if (!i) overlayContext.moveTo(x, y); else overlayContext.lineTo(x, y);
      });
      overlayContext.closePath();
      overlayContext.stroke();
    } else if (lassoPoints.length > 1) {
      overlayContext.beginPath();
      lassoPoints.forEach((p, i) => { if (!i) overlayContext.moveTo(p.x, p.y); else overlayContext.lineTo(p.x, p.y); });
      overlayContext.stroke();
    }
    overlayContext.restore();
  }

  function createLassoSelection() {
    if (lassoPoints.length < 3) { lassoPoints = []; clearOverlay(); return; }
    const xs = lassoPoints.map(p => p.x), ys = lassoPoints.map(p => p.y);
    const minX = Math.max(0, Math.floor(Math.min(...xs)));
    const minY = Math.max(0, Math.floor(Math.min(...ys)));
    const maxX = Math.min(canvas.width, Math.ceil(Math.max(...xs)));
    const maxY = Math.min(canvas.height, Math.ceil(Math.max(...ys)));
    const width = Math.max(1, maxX - minX), height = Math.max(1, maxY - minY);
    const selectionCanvas = document.createElement("canvas");
    selectionCanvas.width = width; selectionCanvas.height = height;
    const sc = selectionCanvas.getContext("2d");
    sc.save();
    sc.beginPath();
    lassoPoints.forEach((p, i) => { const x = p.x - minX, y = p.y - minY; if (!i) sc.moveTo(x,y); else sc.lineTo(x,y); });
    sc.closePath(); sc.clip();
    sc.drawImage(canvas, -minX, -minY);
    sc.restore();

    context.save(); context.setTransform(1,0,0,1,0,0);
    context.beginPath();
    lassoPoints.forEach((p, i) => { if (!i) context.moveTo(p.x,p.y); else context.lineTo(p.x,p.y); });
    context.closePath(); context.clip(); context.clearRect(minX, minY, width, height); context.restore();

    floatingSelection = {
      canvas: selectionCanvas, x: minX, y: minY, width, height,
      path: lassoPoints.map(p => ({ x: p.x - minX, y: p.y - minY }))
    };
    lassoPoints = [];
    renderLassoOverlay();
    setPaintStatus("Selection ready. Drag it somewhere else, or choose another tool to place it.");
  }

  function commitSelection() {
    if (!floatingSelection) return;
    context.save(); context.setTransform(1,0,0,1,0,0);
    context.drawImage(floatingSelection.canvas, floatingSelection.x, floatingSelection.y);
    context.restore();
    floatingSelection = null;
    draggingSelection = false;
    clearOverlay();
    saveCanvas();
  }

  function startDrawing(event) {
    if (paintTool === "color-erase") {
      eraseColorAt(event);
      event.preventDefault();
      return;
    }
    if (paintTool === "lasso") {
      const p = rawPoint(event);
      if (floatingSelection && pointInSelection(p)) {
        draggingSelection = true;
        dragStart = p;
        selectionStart = { x: floatingSelection.x, y: floatingSelection.y };
      } else {
        if (floatingSelection) commitSelection();
        lassoPoints = [p];
        drawing = true;
      }
      try { canvas.setPointerCapture(event.pointerId); } catch (_) {}
      event.preventDefault();
      return;
    }
    if (floatingSelection) commitSelection();
    drawing = true;
    lastPoint = canvasPoint(event);
    try { canvas.setPointerCapture(event.pointerId); } catch (_) {}
    event.preventDefault();
  }

  function draw(event) {
    if (paintTool === "lasso") {
      const p = rawPoint(event);
      if (draggingSelection && floatingSelection) {
        floatingSelection.x = selectionStart.x + (p.x - dragStart.x);
        floatingSelection.y = selectionStart.y + (p.y - dragStart.y);
        renderLassoOverlay();
      } else if (drawing) {
        const prev = lassoPoints[lassoPoints.length - 1];
        if (!prev || Math.hypot(p.x - prev.x, p.y - prev.y) > 4) lassoPoints.push(p);
        renderLassoOverlay();
      }
      event.preventDefault();
      return;
    }
    if (!drawing || !lastPoint) return;
    const point = canvasPoint(event);
    const brush = Number($("#brushSize")?.value || 9);
    context.save();
    context.globalCompositeOperation = "source-over";
    context.strokeStyle = paintColor;
    context.fillStyle = paintColor;
    context.lineCap = "round";
    context.lineJoin = "round";

    if (paintTool === "eraser") {
      context.globalCompositeOperation = "destination-out";
      context.lineWidth = Math.max(12, brush * 2.2);
      context.beginPath(); context.moveTo(lastPoint.x,lastPoint.y); context.lineTo(point.x,point.y); context.stroke();
    } else if (paintTool === "diagonal") {
      context.lineCap = "butt";
      context.lineJoin = "miter";
      context.lineWidth = Math.max(1, Math.round(brush * .5));
      context.beginPath(); context.moveTo(lastPoint.x,lastPoint.y); context.lineTo(point.x,point.y); context.stroke();
    } else if (paintTool === "blocky") {
      drawBlocky(lastPoint, point, Math.max(8, brush * 1.7), paintColor);
    } else {
      context.lineWidth = brush;
      context.beginPath(); context.moveTo(lastPoint.x,lastPoint.y); context.lineTo(point.x,point.y); context.stroke();
    }
    context.restore();
    lastPoint = point;
    event.preventDefault();
  }

  function stopDrawing(event) {
    if (paintTool === "lasso") {
      if (draggingSelection) {
        draggingSelection = false;
        commitSelection();
        setPaintStatus("Selection moved and saved.");
      } else if (drawing) {
        drawing = false;
        createLassoSelection();
      }
      try { canvas.releasePointerCapture(event?.pointerId); } catch (_) {}
      return;
    }
    if (!drawing) return;
    drawing = false;
    lastPoint = null;
    try { canvas.releasePointerCapture(event?.pointerId); } catch (_) {}
    saveCanvas();
    setPaintStatus("Drawing saved automatically.");
  }

  function clearPaintCanvas() {
    floatingSelection = null; lassoPoints = []; draggingSelection = false;
    clearOverlay();
    context.save(); context.setTransform(1,0,0,1,0,0); context.clearRect(0,0,canvas.width,canvas.height); context.restore();
    storage.remove("stillafloat-scribble");
    restoreAfterResize = "";
    setPaintStatus("Canvas cleared. Start a new drawing whenever you want.");
  }

  canvas.addEventListener("pointerdown", startDrawing);
  canvas.addEventListener("pointermove", draw);
  canvas.addEventListener("pointerup", stopDrawing);
  canvas.addEventListener("pointercancel", stopDrawing);
  canvas.addEventListener("pointerleave", (event) => { if (event.buttons === 0) stopDrawing(event); });

  $$(".paint-tool[data-paint-tool]").forEach((button) => {
    button.addEventListener("click", () => {
      if (floatingSelection) commitSelection();
      paintTool = button.dataset.paintTool;
      storage.set("stillafloat-paint-tool", paintTool);
      syncPaintUI();
      const names = {
        pencil: "Pen", eraser: "Eraser", diagonal: "Diagonal pen", blocky: "Blocky pen",
        "color-erase": "Color eraser", lasso: "Lasso"
      };
      const notes = {
        "color-erase": "Color eraser selected. Click a doodle color on the canvas, or click a palette color, to remove every matching part.",
        lasso: "Lasso selected. Draw a loop around part of the doodle, then drag the selection.",
        blocky: "Blocky pen selected. Pixels, but with confidence."
      };
      setPaintStatus(notes[paintTool] || `${names[paintTool]} selected.`);
    });
  });

  $$("[data-paint-color]").forEach((button) => {
    button.addEventListener("click", () => {
      if (paintTool === "color-erase") {
        eraseColor(parseHex(button.dataset.paintColor));
        return;
      }
      if (floatingSelection) commitSelection();
      paintColor = button.dataset.paintColor;
      storage.set("stillafloat-paint-color", paintColor);
      syncPaintUI();
      setPaintStatus(`Color ${paintColor} selected.`);
    });
  });

  $("#clearCanvas")?.addEventListener("click", clearPaintCanvas);
  $("#brushSize")?.addEventListener("input", (event) => setPaintStatus(`Brush size: ${event.target.value}`));

  syncPaintUI();
  window.resizeStillAfloatCanvas = resizeCanvasForDisplay;
  window.addEventListener("resize", () => { if (!$("#scribblePanel")?.hidden) resizeCanvasForDisplay(); });
  window.addEventListener("pagehide", () => { if (floatingSelection) commitSelection(); else saveCanvas(); });
  window.setTimeout(() => { if (!$("#scribblePanel")?.hidden) resizeCanvasForDisplay(); }, 0);
}

$("#releaseButton")?.addEventListener("click", () => {
  const input = $("#releaseText");
  if (!input?.value.trim()) { showToast("Put the thought somewhere first"); return; }
  input.style.transition = "opacity 0.8s ease, transform 0.8s ease, filter 0.8s ease";
  input.style.opacity = "0"; input.style.transform = "scale(0.96)"; input.style.filter = "blur(8px)";
  window.setTimeout(() => {
    input.value = ""; input.style.opacity = "1"; input.style.transform = "none"; input.style.filter = "none";
    $("#releaseMessage")?.classList.remove("hidden");
    window.setTimeout(() => $("#releaseMessage")?.classList.add("hidden"), 4000);
  }, 850);
});

// Reminders.
const reminderForm = $("#reminderForm");
if (reminderForm) {
  const defaultReminders = [
    "Feelings are convincing. That does not make them facts.",
    "I do not have to make any major decision tonight.",
    "Ten minutes is enough of a plan right now.",
    "I can go somewhere safer and tell somebody what is happening.",
  ];
  let reminders = storage.get("stillafloat-reminders", defaultReminders);
  function renderReminders() {
    const grid = $("#reminderGrid");
    if (!grid) return;
    grid.innerHTML = "";
    reminders.forEach((text, index) => {
      const card = document.createElement("article"); card.className = "reminder-card";
      const paragraph = document.createElement("p"); paragraph.textContent = text;
      const remove = document.createElement("button"); remove.className = "reminder-delete"; remove.type = "button"; remove.textContent = "×";
      remove.setAttribute("aria-label", "Delete reminder");
      remove.addEventListener("click", () => { reminders.splice(index, 1); storage.set("stillafloat-reminders", reminders); renderReminders(); });
      card.append(paragraph, remove); grid.append(card);
    });
  }
  renderReminders();
  reminderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#reminderInput"); const value = input.value.trim();
    if (!value) return showToast("Write a reminder first");
    reminders.unshift(value); storage.set("stillafloat-reminders", reminders); input.value = ""; renderReminders(); showToast("Future-you has the note");
  });
}

// Safety plan.
const safetyForm = $("#safetyForm");
if (safetyForm) {
  const safetyFieldIds = ["warningSigns", "selfCoping", "safePeoplePlaces", "helpContacts", "saferEnvironment", "reasons"];
  const savedSafetyPlan = storage.get("stillafloat-safety-plan", {});
  safetyFieldIds.forEach((id) => { const field = $("#" + id); if (field) field.value = savedSafetyPlan[id] || ""; });
  safetyForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(safetyFieldIds.map((id) => [id, $("#" + id)?.value.trim() || ""]));
    const okay = storage.set("stillafloat-safety-plan", data);
    if ($("#safetyStatus")) $("#safetyStatus").textContent = okay ? "Safety plan saved privately in this browser." : "The browser could not save your plan.";
    showToast(okay ? "Safety plan saved" : "Could not save the plan");
  });
}

const contactName = $("#contactName");
const contactPhone = $("#contactPhone");
if (contactName && contactPhone) {
  const savedContact = storage.get("stillafloat-contact", { name: "", phone: "" });
  contactName.value = savedContact.name || ""; contactPhone.value = savedContact.phone || "";
  function updateCallLink() {
    const link = $("#callContact"); if (!link) return;
    const phone = contactPhone.value.trim();
    if (phone) { link.href = `tel:${phone.replace(/[^+\d]/g, "")}`; link.classList.remove("disabled"); link.setAttribute("aria-disabled", "false"); }
    else { link.href = "#"; link.classList.add("disabled"); link.setAttribute("aria-disabled", "true"); }
  }
  updateCallLink();
  contactPhone.addEventListener("input", updateCallLink);
  $("#saveContact")?.addEventListener("click", () => {
    storage.set("stillafloat-contact", { name: contactName.value.trim(), phone: contactPhone.value.trim() });
    updateCallLink(); showToast("Trusted contact saved");
  });
}
