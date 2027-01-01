const steps = [
  {
    shortLabel: "Open Email",
    phase: "Part 1: Phone or Computer",
    title: "Open your Plex invitation email",
    action: "Check your email inbox for a message from Plex, then tap the orange Accept Invitation button.",
    renderVisual: () => `
      <div class="mockup-box">
        <div class="mockup-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span> Email Message</div>
        <div class="mockup-content">
          <div style="font-size: 0.95rem; color: #57606a; margin-bottom: 10px;">
            From: <strong>Plex</strong> &lt;noreply@plex.tv&gt;
          </div>
          <div class="tap-target-orange">Accept Invitation</div>
          <div class="pointer-hint">▲ Tap or click this orange button</div>
        </div>
      </div>
    `
  },
  {
    shortLabel: "Google Sign-In",
    phase: "Part 1: Phone or Computer",
    title: "Tap "Continue with Google"",
    action: "You do not need to make up a new password. Tap the white Continue with Google button and pick your Gmail account.",
    renderVisual: () => `
      <div class="mockup-box">
        <div class="mockup-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span> Plex Sign-In Screen</div>
        <div class="mockup-dark">
          <div style="font-weight: 700; margin-bottom: 8px;">Create your free Plex account</div>
          <div class="tap-target-google"><span class="google-g">G</span> Continue with Google</div>
          <div class="pointer-hint-light">▲ Tap here to sign in with Google</div>
        </div>
      </div>
    `
  },
  {
    shortLabel: "Accept Share",
    phase: "Part 1: Phone or Computer",
    title: "Tap "Accept" to join the server",
    action: "Now that you are signed in, tap the orange Accept button on the screen to unlock shared Movies and TV Shows.",
    renderVisual: () => `
      <div class="mockup-box">
        <div class="mockup-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span> Library Invitation</div>
        <div class="mockup-dark">
          <div style="font-size: 1.05rem; margin-bottom: 8px;">You have a shared library invitation</div>
          <div class="tap-target-orange">Accept</div>
          <div class="pointer-hint-light">▲ Tap Accept</div>
        </div>
      </div>
    `
  },
  {
    shortLabel: "Pin Libraries",
    phase: "Part 1: Phone or Computer",
    title: "Pin "Movies" and "TV Shows"",
    action: "Open the left menu, tap More, and tap the Pin icon next to Movies and TV Shows so they stay easy to find.",
    renderVisual: () => `
      <div class="mockup-box">
        <div class="mockup-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span> Left Side Menu</div>
        <div class="mockup-content" style="background-color: #161b22;">
          <div class="pin-demo">
            <div class="pin-row">🏠 Home</div>
            <div class="pin-row highlight">📌 Movies &nbsp;(Pinned)</div>
            <div class="pin-row highlight">📌 TV Shows &nbsp;(Pinned)</div>
            <div class="pin-row" style="color: #8b949e;">☰ More...</div>
          </div>
          <div class="pointer-hint-light" style="margin-top: 10px;">▲ Make sure Movies &amp; TV Shows are pinned</div>
        </div>
      </div>
    `
  },
  {
    shortLabel: "Get TV App",
    phase: "Part 2: On Your TV",
    title: "Download the free Plex app on your TV",
    action: "Pick your TV or streaming device below to see which buttons to press on your remote:",
    renderVisual: () => renderDeviceTabs()
  },
  {
    shortLabel: "TV Code",
    phase: "Part 2: On Your TV",
    title: "Open Plex on your TV & find the 4-letter code",
    action: "Open the Plex app on your TV and select Sign In. A 4-letter code will appear on your TV screen.",
    renderVisual: () => `
      <div class="code-card">
        <div style="font-size: 0.95rem; color: #adbac7;">YOUR TV SCREEN WILL SHOW:</div>
        <div style="font-size: 1.15rem; font-weight: 700; margin-top: 6px;">Link Your Account</div>
        <div class="code-letters">W X Y Z</div>
        <div style="font-size: 0.95rem; color: #adbac7;">(Your TV will show its own 4 letters — keep this screen open)</div>
      </div>
    `
  },
  {
    shortLabel: "Link TV",
    phase: "Part 2: Phone + TV",
    title: "Type the 4 letters at plex.tv/link",
    action: "On your phone or computer, open your web browser, go to plex.tv/link, type the 4 letters from your TV, and tap Link.",
    renderVisual: () => `
      <div class="browser-card">
        <div class="url-pill">🔒 plex.tv/link</div>
        <div style="margin: 8px 0; font-size: 1.05rem;">Enter the 4-letter code shown on your TV:</div>
        <div style="display: inline-block; border: 2px solid #1f2328; padding: 8px 18px; font-size: 1.5rem; font-weight: 800; letter-spacing: 6px; border-radius: 6px; background: #f6f8fa;">W X Y Z</div>
        <br />
        <div class="tap-target-orange" style="margin-top: 12px;">Link</div>
        <div class="pointer-hint">▲ Tap Link — your TV will sign in automatically!</div>
      </div>
    `
  }
];

const devices = {
  firestick: {
    name: "Amazon Fire Stick",
    instructions: [
      "Press the <strong>Home</strong> button (house icon) on your Fire Stick remote.",
      "Move left to the <strong>Find</strong> (magnifying glass) icon and select <strong>Search</strong>.",
      "Type <strong>PLEX</strong> and select <strong>Plex</strong> from the list.",
      "Click the black-and-yellow <strong>Plex</strong> app icon, then click <strong>Get</strong> or <strong>Download</strong>.",
      "Once finished, click <strong>Open</strong>."
    ]
  },
  roku: {
    name: "Roku",
    instructions: [
      "Press the <strong>Home</strong> button on your Roku remote.",
      "Scroll down on the left menu and select <strong>Search</strong>.",
      "Type <strong>PLEX</strong> using the on-screen keyboard.",
      "Select <strong>Plex - Free Movies &amp; TV</strong> on the right.",
      "Select <strong>Add App</strong> (or <strong>Add Channel</strong>), then select <strong>Go to App</strong>."
    ]
  },
  appletv: {
    name: "Apple TV",
    instructions: [
      "Press the <strong>Home / TV</strong> button on your Apple TV remote.",
      "Open the blue <strong>App Store</strong> icon.",
      "Select <strong>Search</strong> at the top of the screen.",
      "Type <strong>PLEX</strong> and select the <strong>Plex</strong> app.",
      "Click <strong>Get</strong>, wait for it to install, then click <strong>Open</strong>."
    ]
  },
  smarttv: {
    name: "Samsung / LG Smart TV",
    instructions: [
      "Press the <strong>Home</strong> button on your TV remote.",
      "Open <strong>Apps</strong> (or the <strong>LG Content Store</strong>).",
      "Select the <strong>Search</strong> (magnifying glass) icon in the top corner.",
      "Type <strong>PLEX</strong> and select the black-and-yellow <strong>Plex</strong> icon.",
      "Select <strong>Install</strong>, then select <strong>Open</strong>."
    ]
  },
  googletv: {
    name: "Google TV / Android TV",
    instructions: [
      "Press the <strong>Home</strong> button on your remote.",
      "Select <strong>Apps</strong> (or <strong>Search</strong>) at the top of the screen.",
      "Search for <strong>PLEX</strong>.",
      "Select the <strong>Plex</strong> app and choose <strong>Install</strong>.",
      "When finished, select <strong>Open</strong>."
    ]
  }
};

let currentStep = 0;
let selectedDevice = "firestick";

const trackerList = document.getElementById("trackerList");
const stepCounter = document.getElementById("stepCounter");
const stepCard = document.getElementById("stepCard");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const resetBtn = document.getElementById("resetBtn");

function renderDeviceTabs() {
  const tabButtons = Object.keys(devices)
    .map((key) => {
      const isSelected = key === selectedDevice;
      return `<button type="button" class="tab-btn ${isSelected ? "is-selected" : ""}" data-device="${key}" aria-pressed="${isSelected}">${devices[key].name}</button>`;
    })
    .join("");

  const listItems = devices[selectedDevice].instructions
    .map((item) => `<li>${item}</li>`)
    .join("");

  return `
    <div class="device-tabs" role="tablist" aria-label="TV or streaming device type">
      ${tabButtons}
    </div>
    <div class="tab-panel">
      <ol class="tab-steps">
        ${listItems}
      </ol>
    </div>
  `;
}

function renderTracker() {
  trackerList.innerHTML = steps
    .map((step, index) => {
      let stateClass = "";
      let badgeContent = index + 1;
      if (index === currentStep) {
        stateClass = "is-active";
      } else if (index < currentStep) {
        stateClass = "is-done";
        badgeContent = "✓";
      }
      return `
        <li class="tracker-step ${stateClass}">
          <button type="button" class="tracker-btn" data-step="${index}" aria-current="${index === currentStep ? "step" : "false"}">
            <span class="tracker-dot">${badgeContent}</span>
            <span class="tracker-label">${step.shortLabel}</span>
          </button>
        </li>
      `;
    })
    .join("");

  trackerList.querySelectorAll(".tracker-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentStep = Number(btn.dataset.step);
      renderAll();
    });
  });
}

function renderStep() {
  const step = steps[currentStep];
  stepCounter.textContent = `Step ${currentStep + 1} of ${steps.length}`;

  stepCard.innerHTML = `
    <div class="phase-pill">${step.phase}</div>
    <h1 class="step-title">${step.title}</h1>
    <p class="step-action">${step.action}</p>
    ${step.renderVisual()}
  `;

  if (currentStep === 4) {
    stepCard.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDevice = btn.dataset.device;
        renderStep();
      });
    });
  }

  prevBtn.disabled = currentStep === 0;

  if (currentStep === steps.length - 1) {
    nextBtn.textContent = "✓ Finish Setup";
    nextBtn.className = "btn btn-done";
  } else {
    nextBtn.textContent = "Next Step →";
    nextBtn.className = "btn btn-next";
  }
}

function renderAll() {
  renderTracker();
  renderStep();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

prevBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep--;
    renderAll();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentStep < steps.length - 1) {
    currentStep++;
    renderAll();
  } else {
    stepCard.innerHTML = `
      <div class="phase-pill" style="background-color: #dafbe1; color: #1a7f37; border-color: #1a7f37;">All Finished!</div>
      <h1 class="step-title">You are ready to watch!</h1>
      <p class="step-action">Within 5 seconds of tapping <strong>Link</strong>, your TV screen will refresh automatically. Look for <strong>Movies</strong> and <strong>TV Shows</strong> on the left menu of your TV.</p>
      <div class="code-card" style="background-color: #1a7f37;">
        <div style="font-size: 2.2rem; margin-bottom: 6px;">✓</div>
        <div style="font-size: 1.25rem; font-weight: 800;">Setup Complete</div>
      </div>
    `;
    nextBtn.style.display = "none";
  }
});

resetBtn.addEventListener("click", () => {
  currentStep = 0;
  nextBtn.style.display = "inline-block";
  renderAll();
});

renderAll();
