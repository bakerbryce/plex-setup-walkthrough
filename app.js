const steps = [
  {
    shortLabel: "Open Email",
    phase: '<span class="phase-devices">📱 Phone or 💻 Computer</span>',
    title: "Open your invitation",
    action: "In the email from Plex, tap <strong>Accept Invitation</strong>.",
    renderVisual: () => `
      <div class="mockup-box">
        <div class="mockup-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span> Email Message</div>
        <div class="mockup-content">
          <div style="font-size: 0.95rem; color: #57606a; margin-bottom: 10px;">
            From: <strong>Plex</strong> &lt;noreply@plex.tv&gt;
          </div>
          <div class="tap-target-orange">Accept Invitation</div>
        </div>
      </div>
    `
  },
  {
    shortLabel: "Sign In",
    phase: '<span class="phase-devices">📱 Phone or 💻 Computer</span>',
    title: "Sign in or create an account",
    action: "Choose <strong>Continue with Google</strong> or <strong>Continue with Apple</strong>, whichever uses your invitation email address. Unsure? Use Google.",
    renderVisual: () => `
      <div class="mockup-box">
        <div class="mockup-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span> Plex Sign-In Screen</div>
        <div class="mockup-dark">
          <div style="font-weight: 700; margin-bottom: 8px;">Sign in to Plex</div>
          <div class="sign-in-options">
            <div class="tap-target-google"><span class="google-g">G</span> Continue with Google</div>
            <div class="tap-target-google">Continue with Apple</div>
          </div>
        </div>
      </div>
    `
  },
  {
    shortLabel: "Accept Share",
    phase: '<span class="phase-devices">📱 Phone or 💻 Computer</span>',
    title: "Accept the invitation",
    action: "In Plex, tap <strong>Accept</strong> to access the shared library.",
    renderVisual: () => `
      <div class="mockup-box">
        <div class="mockup-bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span> Library Invitation</div>
        <div class="mockup-dark">
          <div style="font-size: 1.05rem; margin-bottom: 8px;">You have a shared library invitation</div>
          <div class="tap-target-orange">Accept</div>
        </div>
      </div>
    `
  },
  {
    shortLabel: "Pin Libraries",
    phase: '<span class="phase-devices">📱 Phone or 💻 Computer</span>',
    title: "Pin your libraries",
    action: "Open <strong>More</strong> in the left menu. Pin <strong>Movies</strong> and <strong>TV Shows</strong>.",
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
        </div>
      </div>
    `
  },
  {
    shortLabel: "Get TV App",
    phase: '<span class="phase-devices">📺 TV</span>',
    title: "Install Plex on your TV",
    action: "Choose your TV or streaming device:",
    renderVisual: () => renderDeviceTabs()
  },
  {
    shortLabel: "TV Code",
    phase: '<span class="phase-devices">📺 TV</span>',
    title: "Find your TV code",
    action: "Open Plex on your TV and select <strong>Sign In</strong>. Keep the code on screen.",
    renderVisual: () => `
      <div class="code-card">
        <div style="font-size: 1.15rem; font-weight: 700; margin-top: 6px;">Link Your Account</div>
        <div class="code-letters">W X Y Z</div>
        <div style="font-size: 0.95rem; color: #adbac7;">Use your TV’s code.</div>
      </div>
    `
  },
  {
    shortLabel: "Link TV",
    phase: '<span class="phase-devices">📱 Phone or 💻 Computer</span>',
    title: "Link your TV",
    action: "Your <strong>TV displays the link code</strong>. On your <strong>phone or computer</strong>, open <strong>plex.tv/link</strong>, enter that code, and tap <strong>Link</strong>.",
    renderVisual: () => `
      <div class="browser-card">
        <div class="url-pill">🔒 plex.tv/link</div>
        <div style="margin: 8px 0; font-size: 1.05rem;">TV code</div>
        <div style="display: inline-block; border: 2px solid #1f2328; padding: 8px 18px; font-size: 1.5rem; font-weight: 800; letter-spacing: 6px; border-radius: 6px; background: #f6f8fa;">W X Y Z</div>
        <br />
        <div class="tap-target-orange" style="margin-top: 12px;">Link</div>
      </div>
    `
  }
];

const devices = {
  firestick: {
    name: "Amazon Fire Stick",
    instructions: [
      "Press <strong>Home</strong> on your remote.",
      "Open <strong>Find → Search</strong>.",
      "Search for <strong>Plex</strong> and select the app.",
      "Select <strong>Get</strong> or <strong>Download</strong>.",
      "Once installed, select <strong>Open</strong>."
    ]
  },
  roku: {
    name: "Roku",
    instructions: [
      "Press <strong>Home</strong> on your remote.",
      "Select <strong>Search</strong> in the left menu.",
      "Search for <strong>Plex</strong>.",
      "Select <strong>Plex - Free Movies &amp; TV</strong>.",
      "Select <strong>Add App</strong> (or <strong>Add Channel</strong>), then <strong>Go to App</strong>."
    ]
  },
  appletv: {
    name: "Apple TV",
    instructions: [
      "Press <strong>Home / TV</strong> on your remote.",
      "Open the <strong>App Store</strong>.",
      "Select <strong>Search</strong>.",
      "Search for <strong>Plex</strong> and select the app.",
      "Select <strong>Get</strong>, then <strong>Open</strong> once installed."
    ]
  },
  smarttv: {
    name: "Samsung / LG TV",
    instructions: [
      "Press <strong>Home</strong> on your remote.",
      "Open <strong>Apps</strong> or <strong>LG Content Store</strong>.",
      "Select <strong>Search</strong> (magnifying glass).",
      "Search for <strong>Plex</strong> and select the app.",
      "Select <strong>Install</strong>, then <strong>Open</strong>."
    ]
  },
  googletv: {
    name: "Google / Android TV",
    instructions: [
      "Press <strong>Home</strong> on your remote.",
      "Select <strong>Apps</strong> or <strong>Search</strong>.",
      "Search for <strong>Plex</strong>.",
      "Select the app, then <strong>Install</strong>.",
      "Once installed, select <strong>Open</strong>."
    ]
  }
};

let currentStep = 0;
let setupComplete = false;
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
    <div class="device-tabs" role="group" aria-label="TV or streaming device type">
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
          <button type="button" class="tracker-btn" data-step="${index}" aria-label="Step ${index + 1}: ${step.shortLabel}" aria-current="${index === currentStep ? "step" : "false"}">
            <span class="tracker-dot">${badgeContent}</span>
            <span class="tracker-label">${step.shortLabel}</span>
          </button>
        </li>
      `;
    })
    .join("");

  trackerList.querySelectorAll(".tracker-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextStep = Number(btn.dataset.step);
      const direction = Math.sign(nextStep - currentStep);
      currentStep = nextStep;
      setupComplete = false;
      renderAll(true, direction);
    });
  });
}

function renderStep() {
  const step = steps[currentStep];
  stepCounter.textContent = `Step ${currentStep + 1} of ${steps.length}`;

  stepCard.innerHTML = `
    <div class="device-heading"><span>On your</span> <span class="phase-pill">${step.phase}</span></div>
    <h1 class="step-title">${step.title}</h1>
    <p class="step-action">${step.action}</p>
    ${currentStep === 4 ? step.renderVisual() : `
      <figure class="example-screen">
        <figcaption>Example</figcaption>
        <div class="example-content">${step.renderVisual()}</div>
      </figure>
    `}
    ${currentStep === 6 ? '<p class="external-action"><a class="btn external-link" href="https://plex.tv/link" target="_blank" rel="noopener noreferrer">Open on phone/computer ↗</a><br /><small>Use the same Plex account. Opens in a new tab.</small></p>' : ''}
  `;

  if (stepCard.querySelector(".device-tabs")) {
    stepCard.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDevice = btn.dataset.device;
        renderStep();
        stepCard.querySelector(`[data-device="${selectedDevice}"]`).focus();
      });
    });
  }

  prevBtn.disabled = currentStep === 0;
  nextBtn.hidden = setupComplete;

  if (currentStep === steps.length - 1) {
    nextBtn.textContent = "✓ Finish";
    nextBtn.className = "btn btn-done";
  } else {
    nextBtn.textContent = "Next →";
    nextBtn.className = "btn btn-next";
  }
}

function focusStep() {
  const heading = stepCard.querySelector("h1");
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}

let contentAnimation;

function animateStep(direction) {
  if (contentAnimation) contentAnimation.cancel();
  if (!stepCard.animate || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  contentAnimation = stepCard.animate(
    [
      { opacity: 0, transform: `translateX(${direction * 32}px)` },
      { opacity: 1, transform: "translateX(0)" }
    ],
    { duration: 360, easing: "cubic-bezier(0.25, 0.1, 0.25, 1)" }
  );
}

function renderAll(moveFocus = true, direction = 0) {
  renderTracker();
  renderStep();
  if (direction) animateStep(direction);
  if (moveFocus) focusStep();
  const activeStep = trackerList.querySelector('[aria-current="step"]');
  if (activeStep) {
    const wrapper = trackerList.parentElement;
    wrapper.scrollLeft = activeStep.offsetLeft - wrapper.offsetLeft - (wrapper.clientWidth - activeStep.offsetWidth) / 2;
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

prevBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    if (setupComplete) {
      setupComplete = false;
    } else {
      currentStep--;
    }
    renderAll(true, -1);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentStep < steps.length - 1) {
    currentStep++;
    renderAll(true, 1);
  } else {
    setupComplete = true;
    stepCounter.textContent = "Setup complete";
    trackerList.querySelectorAll(".tracker-step").forEach((item) => {
      item.className = "tracker-step is-done";
      item.querySelector(".tracker-dot").textContent = "✓";
      item.querySelector(".tracker-btn").setAttribute("aria-current", "false");
    });
    stepCard.innerHTML = `
      <h1 class="step-title">You are ready to watch!</h1>
      <p class="step-action">On your TV, open <strong>Movies</strong> or <strong>TV Shows</strong> in Plex.</p>
      <div class="success-card">
        <span class="success-check" aria-hidden="true">✓</span>
        <strong>Success!</strong>
      </div>
    `;
    nextBtn.hidden = true;
    animateStep(1);
    focusStep();
  }
});

resetBtn.addEventListener("click", () => {
  currentStep = 0;
  setupComplete = false;
  selectedDevice = "firestick";
  renderAll();
});

renderAll(false);
