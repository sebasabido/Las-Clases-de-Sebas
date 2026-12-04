const starterSetups = [];

const storageKey = "apex-garage-setups";
const sliderGroups = {
  aero: [
    { key: "frontWing", label: "Alerón delantero", min: 0, max: 50, step: 1, value: 40, range: "Mín. 0 — 50 Máx." },
    { key: "rearWing", label: "Alerón trasero", min: 0, max: 50, step: 1, value: 28, range: "Mín. 0 — 50 Máx." },
    { key: "onThrottle", label: "Diferencial aceleración", min: 10, max: 100, step: 1, value: 80, unit: "%", range: "10% — 100%" },
    { key: "offThrottle", label: "Diferencial sin aceleración", min: 10, max: 100, step: 1, value: 35, unit: "%", range: "10% — 100%" }
  ],
  geometry: [
    { key: "frontCamber", label: "Caída delantera", min: -3.5, max: -2.5, step: 0.01, value: -3.5, decimals: 2, unit: "°", range: "Mín. -3.50° — -2.50° Máx." },
    { key: "rearCamber", label: "Caída trasera", min: -2, max: -1, step: 0.01, value: -2, decimals: 2, unit: "°", range: "Mín. -2.00° — -1.00° Máx." },
    { key: "frontToe", label: "Toe delantero", min: 0, max: 0.2, step: 0.01, value: 0, decimals: 2, unit: "°", range: "Mín. 0.00° — 0.20° Máx." },
    { key: "rearToe", label: "Toe trasero", min: 0.1, max: 0.25, step: 0.01, value: 0.1, decimals: 2, unit: "°", range: "Mín. 0.10° — 0.25° Máx." },
    { key: "frontSuspension", label: "Suspensión delantera", min: 1, max: 41, step: 1, value: 41, range: "Blanda 1 — 41 Firme" },
    { key: "rearSuspension", label: "Suspensión trasera", min: 1, max: 41, step: 1, value: 10, range: "Blanda 1 — 41 Firme" },
    { key: "frontAntiRoll", label: "Barra estabilizadora delantera", min: 1, max: 21, step: 1, value: 1, range: "Blanda 1 — 21 Firme" },
    { key: "rearAntiRoll", label: "Barra estabilizadora trasera", min: 1, max: 21, step: 1, value: 13, range: "Blanda 1 — 21 Firme" },
    { key: "frontRideHeight", label: "Altura delantera", min: 15, max: 35, step: 1, value: 23, range: "Mín. 15 — 35 Máx." },
    { key: "rearRideHeight", label: "Altura trasera", min: 40, max: 60, step: 1, value: 46, range: "Mín. 40 — 60 Máx." }
  ],
  brakes: [
    { key: "brakeBias", label: "Reparto de frenada", min: 50, max: 70, step: 1, value: 56, unit: "%", range: "Del. 70% — 50% Tras." },
    { key: "brakePressure", label: "Presión de frenos", min: 80, max: 100, step: 1, value: 100, unit: "%", range: "Mín. 80% — 100% Máx." }
  ],
  tyres: [
    { key: "tyreFrontRight", label: "Presión neumático delantero der.", min: 22.5, max: 29.5, step: 0.1, value: 23.8, decimals: 1, unit: " psi", range: "22.5 — 29.5 PSI" },
    { key: "tyreFrontLeft", label: "Presión neumático delantero izq.", min: 22.5, max: 29.5, step: 0.1, value: 23.8, decimals: 1, unit: " psi", range: "22.5 — 29.5 PSI" },
    { key: "tyreRearRight", label: "Presión neumático trasero der.", min: 20.5, max: 26.5, step: 0.1, value: 20.5, decimals: 1, unit: " psi", range: "20.5 — 26.5 PSI" },
    { key: "tyreRearLeft", label: "Presión neumático trasero izq.", min: 20.5, max: 26.5, step: 0.1, value: 20.5, decimals: 1, unit: " psi", range: "20.5 — 26.5 PSI" }
  ]
};
const setupGrid = document.querySelector("#setup-grid");
const searchInput = document.querySelector("#setup-search");
const emptyState = document.querySelector("#empty-state");
const creatorDialog = document.querySelector("#creator-dialog");
const detailDialog = document.querySelector("#detail-dialog");
const toast = document.querySelector("#toast");
const settingLabels = {
  frontWing: "Alerón delantero", rearWing: "Alerón trasero", onThrottle: "Diferencial aceleración",
  offThrottle: "Diferencial sin aceleración", frontCamber: "Caída delantera", rearCamber: "Caída trasera",
  frontToe: "Toe delantero", rearToe: "Toe trasero",
  frontSuspension: "Suspensión delantera", rearSuspension: "Suspensión trasera",
  frontAntiRoll: "Barra estabilizadora delantera", rearAntiRoll: "Barra estabilizadora trasera",
  frontRideHeight: "Altura delantera", rearRideHeight: "Altura trasera", brakePressure: "Presión de frenos",
  brakeBias: "Reparto de frenada", tyreFrontLeft: "Presión neumático delantero izq.",
  tyreFrontRight: "Presión neumático delantero der.", tyreRearLeft: "Presión neumático trasero izq.",
  tyreRearRight: "Presión neumático trasero der."
};
let activeTrack = "all";
let showAllSetups = false;
let toastTimer;

function formatSliderValue(slider, value) {
  const formatted = Number(value).toFixed(slider.decimals ?? 0);
  return `${formatted}${slider.unit || ""}`;
}

function renderSliderGroup(group, targetId) {
  document.querySelector(`#${targetId}`).innerHTML = group.map((slider) => `
    <div class="game-slider-row">
      <label class="game-slider-label" for="${slider.key}">${slider.label}</label>
      <div class="slider-controls">
        <button class="slider-step" type="button" data-slider-step="-1" aria-label="Bajar ${slider.label}">‹</button>
        <input id="${slider.key}" name="${slider.key}" type="range" min="${slider.min}" max="${slider.max}" step="${slider.step}" value="${slider.value}" aria-label="${slider.label}" style="--range-progress: 0%">
        <button class="slider-step" type="button" data-slider-step="1" aria-label="Subir ${slider.label}">›</button>
      </div>
      <output class="game-slider-value" for="${slider.key}">${formatSliderValue(slider, slider.value)}</output>
      <span class="game-slider-range">${slider.range}</span>
    </div>
  `).join("");
}

function updateSlider(input) {
  const slider = Object.values(sliderGroups).flat().find((item) => item.key === input.name);
  if (!slider) return;
  const progress = ((Number(input.value) - slider.min) / (slider.max - slider.min)) * 100;
  input.style.setProperty("--range-progress", `${progress}%`);
  input.parentElement.parentElement.querySelector(".game-slider-value").textContent = formatSliderValue(slider, input.value);
}

function getUserSetups() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return [];
  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Los setups guardados no tienen el formato esperado.");
    return parsed.filter((setup) => setup && typeof setup.id === "string" && typeof setup.name === "string");
  } catch (error) {
    console.error("No se pudieron leer los setups guardados.", error);
    showToast("No se pudieron cargar tus setups guardados.");
    return [];
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function initials(name) {
  return name.trim().slice(0, 2).toUpperCase() || "AP";
}

function renderSetups() {
  const setups = [...getUserSetups().reverse(), ...starterSetups];
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  const filtered = setups.filter((setup) => {
    const matchesTrack = activeTrack === "all" || setup.track === activeTrack;
    const matchesSearch = `${setup.track} ${setup.name} ${setup.author} ${setup.game}`.toLocaleLowerCase("es").includes(query);
    return matchesTrack && matchesSearch;
  });
  const visible = showAllSetups ? filtered : filtered.slice(0, 6);
  setupGrid.innerHTML = visible.map((setup) => `
    <article class="setup-card ${setup.userCreated ? "user-card" : ""}" data-id="${escapeHTML(setup.id)}" tabindex="0" role="button" aria-label="Ver setup ${escapeHTML(setup.name)}">
      <div class="card-visual" data-track="${escapeHTML(setup.track)}">
        <span class="card-track-mark">${escapeHTML(setup.track.slice(0, 2).toUpperCase())}</span>
        <span class="card-category">${setup.userCreated ? "Comunidad" : escapeHTML(setup.game || "F1 25")}</span>
        <span class="card-session">${escapeHTML(setup.track)} &nbsp;·&nbsp; ${escapeHTML(setup.session || "Seco")}</span>
      </div>
      <div class="card-info">
        <h3>${escapeHTML(setup.name)}</h3>
        <div class="card-details"><span>${escapeHTML(setup.game || "F1 25")}</span><span>${escapeHTML(setup.track)}</span></div>
        <div class="card-footer">
          <span class="pilot"><span class="avatar">${escapeHTML(initials(setup.author || "Piloto"))}</span>${escapeHTML(setup.author || "Piloto")}</span>
          <span class="card-rating">${setup.userCreated ? "NUEVO" : `★ ${escapeHTML(setup.rating)} <span>(${escapeHTML(setup.votes)})</span>`}</span>
        </div>
      </div>
    </article>
  `).join("");
  emptyState.hidden = filtered.length !== 0;
  const setupCount = getUserSetups().length;
  document.querySelector("#setup-count").textContent = String(setupCount);
  document.querySelector("#all-setup-count").textContent = String(setupCount);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

function openSetup(id) {
  const setup = [...getUserSetups(), ...starterSetups].find((item) => item.id === id);
  if (!setup) return;
  const groups = [
    { title: "AERODINÁMICA Y TRANSMISIÓN", fields: ["frontWing", "rearWing", "onThrottle", "offThrottle"] },
    { title: "GEOMETRÍA Y SUSPENSIÓN", fields: ["frontCamber", "rearCamber", "frontToe", "rearToe", "frontSuspension", "rearSuspension", "frontAntiRoll", "rearAntiRoll", "frontRideHeight", "rearRideHeight"] },
    { title: "FRENOS", fields: ["brakeBias", "brakePressure"] },
    { title: "PRESIÓN DE NEUMÁTICOS", fields: ["tyreFrontRight", "tyreFrontLeft", "tyreRearRight", "tyreRearLeft"] }
  ];
  const detailContent = document.querySelector("#detail-content");
  detailContent.innerHTML = `
    <div class="detail-heading">
      <div class="eyebrow">${escapeHTML(setup.track)} · ${escapeHTML(setup.session || "Seco")} · ${escapeHTML(setup.game || "F1 25")}</div>
      <h2 id="detail-title">${escapeHTML(setup.name)}</h2>
      <div class="detail-subtitle">Compartido por ${escapeHTML(setup.author || "Piloto")}</div>
    </div>
    ${setup.description ? `<p class="detail-description">${escapeHTML(setup.description)}</p>` : ""}
    ${groups.map((group) => {
      const entries = group.fields.filter((key) => setup.settings?.[key] !== undefined && setup.settings[key] !== "");
      if (!entries.length) return "";
      return `<section class="detail-group"><h3>${group.title}</h3><div class="detail-values">${entries.map((key) => {
        const slider = Object.values(sliderGroups).flat().find((item) => item.key === key);
        const value = slider ? formatSliderValue(slider, setup.settings[key]) : setup.settings[key];
        return `<div class="detail-value"><span>${settingLabels[key]}</span><strong>${escapeHTML(value)}</strong></div>`;
      }).join("")}</div></section>`;
    }).join("")}
    <button class="button button-outline copy-setup" type="button">Copiar reglajes <span aria-hidden="true">⧉</span></button>
  `;
  detailDialog.showModal();
  detailContent.querySelector(".copy-setup").addEventListener("click", async () => {
    const text = `${setup.name} — ${setup.track} (${setup.session || "Seco"})\n${groups.map((group) => `${group.title}\n${group.fields.filter((key) => setup.settings?.[key] !== undefined && setup.settings[key] !== "").map((key) => {
      const slider = Object.values(sliderGroups).flat().find((item) => item.key === key);
      return `${settingLabels[key]}: ${slider ? formatSliderValue(slider, setup.settings[key]) : setup.settings[key]}`;
    }).join("\n")}`).filter((part) => !part.endsWith("\n")).join("\n\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Reglajes copiados al portapapeles.");
    } catch (error) {
      console.error("No se pudieron copiar los reglajes.", error);
      showToast("No se pudieron copiar. Selecciona los valores para copiarlos.");
    }
  });
}

document.querySelectorAll("[data-open-creator]").forEach((button) => {
  button.addEventListener("click", () => creatorDialog.showModal());
});
document.querySelector("#close-creator").addEventListener("click", () => creatorDialog.close());
document.querySelector("#close-detail").addEventListener("click", () => detailDialog.close());
creatorDialog.addEventListener("click", (event) => {
  if (event.target === creatorDialog) creatorDialog.close();
});
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) detailDialog.close();
});
document.querySelector("#creator-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const values = new FormData(form);
  const settings = {};
  Object.values(sliderGroups).flat().forEach((slider) => {
    settings[slider.key] = String(values.get(slider.key));
  });
  const setup = {
    id: `user-${Date.now()}`,
    name: String(values.get("name")).trim(),
    author: String(values.get("author")).trim(),
    track: String(values.get("track")),
    session: String(values.get("session")),
    game: String(values.get("game")).trim() || "F1 25",
    description: String(values.get("description")).trim(),
    settings,
    userCreated: true
  };
  try {
    const saved = getUserSetups();
    localStorage.setItem(storageKey, JSON.stringify([...saved, setup]));
  } catch (error) {
    console.error("No se pudo guardar el setup.", error);
    showToast("No se pudo guardar el setup en este navegador.");
    return;
  }
  form.reset();
  creatorDialog.close();
  activeTrack = "all";
  showAllSetups = true;
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip.dataset.track === "all"));
  renderSetups();
  document.querySelector("#setups").scrollIntoView({ behavior: "smooth" });
  showToast("¡Setup publicado! Ya aparece en la parrilla.");
});
document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    activeTrack = chip.dataset.track;
    showAllSetups = false;
    document.querySelectorAll(".filter-chip").forEach((item) => item.classList.toggle("selected", item === chip));
    renderSetups();
  });
});
searchInput.addEventListener("input", () => {
  showAllSetups = false;
  renderSetups();
});
document.querySelector("#show-all").addEventListener("click", () => {
  showAllSetups = !showAllSetups;
  document.querySelector("#show-all").innerHTML = showAllSetups ? "Mostrar menos <span aria-hidden=\"true\">↑</span>" : "Ver todos los setups <span aria-hidden=\"true\">→</span>";
  renderSetups();
});
setupGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".setup-card");
  if (card) openSetup(card.dataset.id);
});
setupGrid.addEventListener("keydown", (event) => {
  const card = event.target.closest(".setup-card");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openSetup(card.dataset.id);
  }
});
document.querySelector("#menu-toggle").addEventListener("click", (event) => {
  const menu = document.querySelector(".main-nav");
  const isOpen = menu.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("open");
    document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  });
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

Object.entries(sliderGroups).forEach(([group, sliders]) => {
  const targetId = { aero: "aero-sliders", geometry: "geometry-sliders", brakes: "brakes-sliders", tyres: "tyres-sliders" }[group];
  renderSliderGroup(sliders, targetId);
});
document.querySelector("#creator-form").addEventListener("input", (event) => {
  if (event.target.matches('input[type="range"]')) updateSlider(event.target);
});
document.querySelector("#creator-form").addEventListener("click", (event) => {
  const stepButton = event.target.closest("[data-slider-step]");
  if (!stepButton) return;
  const slider = stepButton.parentElement.querySelector('input[type="range"]');
  if (Number(stepButton.dataset.sliderStep) > 0) slider.stepUp();
  else slider.stepDown();
  slider.dispatchEvent(new Event("input", { bubbles: true }));
});
document.querySelectorAll('#creator-form input[type="range"]').forEach(updateSlider);
renderSetups();
