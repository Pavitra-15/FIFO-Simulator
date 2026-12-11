
const referenceInput = document.getElementById("referenceInput");
const frameInput = document.getElementById("frameInput");
const errorMessage = document.getElementById("errorMessage");
const simulationSection = document.getElementById("simulationSection");
const resultsSection = document.getElementById("resultsSection");

let steps = [];
let currentStep = 0;
let frameCount = 3;
let referenceString = [];

// Validate user input
function parseInput() {
  const raw = referenceInput.value.trim();

  if (!raw) {
    throw new Error("Please enter a page reference string.");
  }

  const tokens = raw.split(/[,\s]+/).filter(Boolean);

  if (!tokens.length) {
    throw new Error("Please enter at least one page number.");
  }

  if (tokens.some(token => !/^\d+$/.test(token))) {
    throw new Error(
      "Use non-negative whole numbers separated by commas or spaces."
    );
  }

  const pages = tokens.map(Number);

  if (pages.some(page => !Number.isSafeInteger(page))) {
    throw new Error("One or more page numbers are too large.");
  }

  const count = Number(frameInput.value);

  if (!Number.isInteger(count) || count < 1 || count > 10) {
    throw new Error("Number of frames must be between 1 and 10.");
  }

  return { pages, count };
}

// FIFO Page Replacement Algorithm
function runFIFO(pages, count) {
  const memory = [];
  const history = [];

  let pointer = 0;
  let hits = 0;
  let faults = 0;

  pages.forEach((page, index) => {

    const before = [...memory];
    const existingIndex = memory.indexOf(page);

    let result;
    let replaced = null;
    let explanation;

    // Check whether the page already exists
    if (existingIndex !== -1) {

      hits++;
      result = "HIT";

      explanation =
        `Page ${page} is already in memory. This is a page hit, so no replacement is needed.`;

    } else {

      faults++;
      result = "FAULT";

      // If an empty frame is available
      if (memory.length < count) {

        memory.push(page);

        explanation =
          `Page ${page} is not in memory. This is a page fault. An empty frame is available, so the page is loaded.`;

      } else {

        // Replace the oldest page
        replaced = memory[pointer];

        memory[pointer] = page;

        // Move FIFO pointer to the next frame
        pointer = (pointer + 1) % count;

        explanation =
          `Page ${page} is not in memory. This is a page fault. Page ${replaced} is removed because it entered memory earliest, and page ${page} takes its frame.`;
      }
    }

    // Save each execution step
    history.push({
      step: index + 1,
      page,
      before,
      frames: [...memory],
      result,
      replaced,
      hits,
      faults,
      explanation,
      nextReplace:
        memory.length < count
          ? "Empty frame"
          : memory[pointer]
    });

  });

  return history;
}

// Display current simulation step
function renderStep() {

  if (!steps.length) return;

  const step =
    currentStep === 0
      ? null
      : steps[currentStep - 1];

  const frames = step ? step.frames : [];
  const page = step ? step.page : "—";

  document.getElementById("stepLabel").textContent =
    `Step ${currentStep} of ${steps.length}`;

  document.getElementById("progressPercent").textContent =
    `${Math.round((currentStep / steps.length) * 100)}%`;

  document.getElementById("progressBar").style.width =
    `${(currentStep / steps.length) * 100}%`;

  document.getElementById("currentPage").textContent = page;

  // Update hit or fault status
  const badge = document.getElementById("statusBadge");

  badge.textContent = step
    ? (step.result === "HIT" ? "Page Hit" : "Page Fault")
    : "Ready";

  badge.className =
    `status-badge ${step ? step.result.toLowerCase() : "neutral"}`;

  // Display next page to be replaced
  document.getElementById("nextReplace").textContent =
    step
      ? (
          step.nextReplace === "Empty frame"
            ? "Empty frame"
            : `Page ${step.nextReplace}`
        )
      : "—";

  // Display memory frames
  const display = document.getElementById("framesDisplay");

  display.innerHTML = "";

  for (let i = 0; i < frameCount; i++) {

    const value = frames[i];

    const card = document.createElement("div");
    card.className = "frame";

    if (value === undefined) {
      card.classList.add("empty");
    }

    if (
      step &&
      step.result === "FAULT" &&
      step.frames[i] === step.page
    ) {
      card.classList.add(
        step.replaced !== null ? "replaced" : "new-page"
      );
    }

    const label = document.createElement("span");
    label.className = "frame-label";
    label.textContent = `FRAME ${i + 1}`;

    const content = document.createElement("strong");
    content.className = "frame-value";

    content.textContent =
      value === undefined ? "—" : value;

    card.append(label, content);

    display.appendChild(card);
  }

  // Display explanation
  document.getElementById("explanation").textContent =
    step
      ? step.explanation
      : "Press Next step to begin. The frames are currently empty.";

  // Enable and disable navigation buttons
  document.getElementById("prevBtn").disabled =
    currentStep === 0;

  document.getElementById("nextBtn").disabled =
    currentStep === steps.length;

  document.getElementById("nextBtn").textContent =
    currentStep === steps.length
      ? "Simulation complete"
      : "Next step →";

  updateStats();
}

// Update statistics and execution table
function updateStats() {

  const visible =
    currentStep === 0
      ? []
      : steps.slice(0, currentStep);

  const hits =
    visible.length
      ? visible[visible.length - 1].hits
      : 0;

  const faults =
    visible.length
      ? visible[visible.length - 1].faults
      : 0;

  const total = referenceString.length;

  document.getElementById("totalRequests").textContent = total;

  document.getElementById("totalHits").textContent = hits;

  document.getElementById("totalFaults").textContent = faults;

  document.getElementById("faultRatio").textContent =
    `${visible.length ? ((faults / visible.length) * 100).toFixed(1) : "0.0"}%`;

  // Build history table
  const body = document.getElementById("historyBody");

  body.innerHTML = "";

  visible.forEach(item => {

    const row = document.createElement("tr");

    const values = [
      item.step,
      item.page,
      item.frames.length
        ? item.frames.join(" · ")
        : "—",
      item.result,
      item.replaced === null
        ? "—"
        : item.replaced
    ];

    values.forEach((value, index) => {

      const cell = document.createElement("td");

      cell.textContent = value;

      if (index === 3) {
        cell.className =
          item.result === "HIT"
            ? "result-hit"
            : "result-fault";
      }

      row.appendChild(cell);

    });

    body.appendChild(row);

  });

  // Final result message
  const completed = currentStep === total;

  document.getElementById("resultNote").textContent =
    completed
      ? `Completed: ${hits} page hit(s) and ${faults} page fault(s). Fault ratio = ${faults}/${total} × 100 = ${((faults / total) * 100).toFixed(2)}%.`
      : `Results update as you move through the simulation. ${visible.length} of ${total} page requests processed.`;
}

// Start simulation
function startSimulation() {

  try {

    errorMessage.textContent = "";

    const input = parseInput();

    referenceString = input.pages;
    frameCount = input.count;

    steps = runFIFO(referenceString, frameCount);

    currentStep = 0;

    simulationSection.hidden = false;
    resultsSection.hidden = false;

    renderStep();

    simulationSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  } catch (error) {

    errorMessage.textContent = error.message;

  }
}

// Run button
document.getElementById("runBtn").addEventListener(
  "click",
  startSimulation
);

// Next step button
document.getElementById("nextBtn").addEventListener(
  "click",
  () => {

    if (currentStep < steps.length) {
      currentStep++;
    }

    renderStep();

  }
);

// Previous step button
document.getElementById("prevBtn").addEventListener(
  "click",
  () => {

    if (currentStep > 0) {
      currentStep--;
    }

    renderStep();

  }
);

// Show all steps button
document.getElementById("showAllBtn").addEventListener(
  "click",
  () => {

    currentStep = steps.length;

    renderStep();

  }
);

// Load example button
document.getElementById("exampleBtn").addEventListener(
  "click",
  () => {

    referenceInput.value =
      "7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2";

    frameInput.value = "3";

    errorMessage.textContent = "";

  }
);

// Reset button
document.getElementById("clearBtn").addEventListener(
  "click",
  () => {

    referenceInput.value = "";
    frameInput.value = "3";

    errorMessage.textContent = "";

    steps = [];
    referenceString = [];
    currentStep = 0;

    simulationSection.hidden = true;
    resultsSection.hidden = true;

    referenceInput.focus();

  }
);

// Load default example when website opens
startSimulation();