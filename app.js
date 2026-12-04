const starterSetups = [];

const fixedWingSliders = [
  { key: "fixedFrontWing", label: "Carga inicial · Delantera", min: 0, max: 50, step: 1, value: 25, range: "Mín. 0 — 50 Máx." },
  { key: "fixedRearWing", label: "Carga inicial · Trasera", min: 0, max: 50, step: 1, value: 25, range: "Mín. 0 — 50 Máx." },
  { key: "fixedPitFrontWing", label: "Post parada · Delantera", min: 0, max: 50, step: 1, value: 25, range: "Mín. 0 — 50 Máx." }
];
const fixedPresetAero = {
  "Máxima carga aerodinámica": { front: 50, rear: 50 },
  "Alta carga": { front: 38, rear: 38 },
  "Equilibrado": { front: 25, rear: 25 },
  "Velocidad punta": { front: 13, rear: 13 },
  "Máxima velocidad punta": { front: 0, rear: 0 }
};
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
const authDialog = document.querySelector("#auth-dialog");
const adminDialog = document.querySelector("#admin-dialog");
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
  tyreRearRight: "Presión neumático trasero der.", fixedFrontWing: "Carga inicial · Delantera",
  fixedRearWing: "Carga inicial · Trasera", fixedPitFrontWing: "Post parada · Delantera",
  fixedPitRearWing: "Post parada · Trasera", fixedTransmission: "Transmisión", fixedBrakes: "Frenos"
};
let activeTrack = "all";
let showAllSetups = false;
let toastTimer;
let fixedPitFrontEdited = false;

function getLocalISODate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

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
  const slider = [...Object.values(sliderGroups).flat(), ...fixedWingSliders].find((item) => item.key === input.name);
  if (!slider) return;
  const progress = ((Number(input.value) - slider.min) / (slider.max - slider.min)) * 100;
  input.style.setProperty("--range-progress", `${progress}%`);
  input.parentElement.parentElement.querySelector(".game-slider-value").textContent = formatSliderValue(slider, input.value);
}

const supabaseEnabled = Boolean(
  window.SUPABASE_CONFIG?.url && window.SUPABASE_CONFIG?.anonKey &&
  !window.SUPABASE_CONFIG.url.includes("TU-PROYECTO") && window.supabase?.createClient
);
const supabaseClient = supabaseEnabled
  ? window.supabase.createClient(window.SUPABASE_CONFIG.url, window.SUPABASE_CONFIG.anonKey)
  : null;
let remoteSetups = [];
let adminSetups = [];
let currentUser = null;
let isSetupAdmin = false;

function rowToSetup(row) {
  return {
    id: String(row.id),
    name: row.name,
    author: row.author,
    track: row.track,
    session: row.session,
    game: row.game,
    date: row.date,
    mode: row.mode,
    setupType: row.setup_type || "",
    description: row.description || "",
    settings: row.settings || {},
    status: row.status,
    userCreated: true
  };
}

async function loadRemoteSetups() {
  if (!supabaseEnabled) return;
  try {
    const { data, error } = await supabaseClient
      .from("setups")
      .select("id, created_at, name, author, track, session, game, date, mode, setup_type, description, settings, status")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw error;
    remoteSetups = data.map(rowToSetup);
    renderSetups();
  } catch (error) {
    console.error("No se pudieron cargar los setups de la comunidad.", error);
    showToast("No se pudieron cargar los setups de la comunidad.");
  }
}

async function saveRemoteSetup(setup) {
  const { data, error } = await supabaseClient
    .from("setups")
    .insert({
      author_id: currentUser.id,
      status: "pending",
      name: setup.name,
      author: setup.author,
      track: setup.track,
      session: setup.session,
      game: setup.game,
      date: setup.date,
      mode: setup.mode,
      setup_type: setup.setupType,
      description: setup.description,
      settings: setup.settings
    });
  if (error) throw error;
}

function getCommunitySetups() {
  return supabaseEnabled ? remoteSetups : [];
}

function setAuthMessage(message) {
  document.querySelector("#auth-message").textContent = message;
}

async function refreshAuthentication(session) {
  currentUser = session?.user || null;
  const signedIn = Boolean(currentUser);
  document.querySelector("#signed-out-panel").hidden = signedIn;
  document.querySelector("#signed-in-panel").hidden = !signedIn;
  document.querySelector("#account-button").textContent = signedIn
    ? "Mi cuenta"
    : "Iniciar sesión";
  document.querySelector("#account-email").textContent = currentUser?.email || "tu cuenta";
  isSetupAdmin = false;
  document.querySelector("#admin-button").hidden = true;

  if (signedIn) {
    const { data, error } = await supabaseClient.rpc("is_setup_admin");
    if (error) {
      console.error("No se pudo comprobar el permiso de administrador.", error);
      showToast("No se pudieron comprobar tus permisos de administrador.");
    } else {
      isSetupAdmin = data === true;
      document.querySelector("#admin-button").hidden = !isSetupAdmin;
    }
  }
  loadRemoteSetups();
}

function openAccountDialog() {
  setAuthMessage("");
  authDialog.showModal();
}

async function startOAuth(provider) {
  if (!supabaseEnabled) {
    showToast("La autenticación no está configurada.");
    return;
  }
  try {
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}${window.location.pathname}` }
    });
    if (error) throw error;
  } catch (error) {
    console.error(`No se pudo iniciar sesión con ${provider}.`, error);
    setAuthMessage(`No se pudo conectar con ${provider}. Comprueba que el proveedor esté habilitado.`);
  }
}

async function loadAdminSetups() {
  const list = document.querySelector("#admin-setup-list");
  list.innerHTML = '<p class="admin-empty">Cargando setups…</p>';
  const { data, error } = await supabaseClient
    .from("setups")
    .select("id, created_at, name, author, track, session, game, status, mode, setup_type, description, settings")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) {
    console.error("No se pudieron cargar los setups para revisión.", error);
    list.innerHTML = '<p class="admin-empty">No se pudieron cargar los setups. Inténtalo de nuevo.</p>';
    return;
  }
  if (!data.length) {
    adminSetups = [];
    list.innerHTML = '<p class="admin-empty">No hay setups pendientes ni publicados.</p>';
    return;
  }
  adminSetups = data.map(rowToSetup);
  list.innerHTML = data.map((setup) => `
    <article class="admin-setup">
      <div class="admin-setup-copy">
        <strong>${escapeHTML(setup.name)}</strong>
        <span>${escapeHTML(setup.author)} · ${escapeHTML(setup.track)} · ${escapeHTML(setup.game || "")}</span>
        <small>${setup.status === "pending" ? "Pendiente de revisión" : "Publicado"}</small>
      </div>
      <div class="admin-setup-actions">
        <button class="button button-outline" type="button" data-review-setup="${escapeHTML(setup.id)}">Ver ficha</button>
        ${setup.status === "pending" ? `<button class="button button-primary" type="button" data-approve-setup="${escapeHTML(setup.id)}">Aprobar</button>` : ""}
        <button class="button button-outline" type="button" data-delete-setup="${escapeHTML(setup.id)}">Eliminar</button>
      </div>
    </article>
  `).join("");
}

async function openAdminDialog() {
  if (!isSetupAdmin) return;
  adminDialog.showModal();
  await loadAdminSetups();
}

const trackFlags = {
  "Australia (Melbourne)": "au", "China (Shanghai)": "cn", "Japón (Suzuka)": "jp",
  "Bahréin (Sakhir)": "bh", "Arabia Saudí (Jeddah)": "sa", "Miami": "us",
  "Canadá (Montreal)": "ca", "Monaco": "mc", "España (Barcelona)": "es",
  "Austria (Spielberg)": "at", "Gran Bretaña (Silverstone)": "gb", "Bélgica (Spa-Francorchamps)": "be",
  "Hungría (Hungaroring)": "hu", "Países Bajos (Zandvoort)": "nl", "Italia (Monza)": "it",
  "España (Madrid - MADRING)": "es", "Azerbaiyán (Baku)": "az", "Singapur": "sg",
  "Estados Unidos (Austin)": "us", "México (Ciudad de México)": "mx", "São Paulo (Interlagos)": "br",
  "Las Vegas": "us", "Qatar (Lusail)": "qa", "Abu Dhabi (Yas Marina)": "ae"
};

function flagHTML(track) {
  const code = trackFlags[track];
  if (!code) return "";
  return `<span class="card-flag" style="background-image:url('https://flagcdn.com/w640/${code}.png')" aria-hidden="true"></span>`;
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
  const setups = [...getCommunitySetups(), ...starterSetups];
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  const filtered = setups.filter((setup) => {
    const matchesTrack = activeTrack === "all" || setup.track.includes(activeTrack);
    const matchesSearch = `${setup.track} ${setup.name} ${setup.author} ${setup.game}`.toLocaleLowerCase("es").includes(query);
    return matchesTrack && matchesSearch;
  });
  const visible = showAllSetups ? filtered : filtered.slice(0, 6);
  setupGrid.innerHTML = visible.map((setup) => `
    <article class="setup-card ${setup.userCreated ? "user-card" : ""}" data-id="${escapeHTML(setup.id)}" tabindex="0" role="button" aria-label="Ver setup ${escapeHTML(setup.name)}">
      <div class="card-visual" data-track="${escapeHTML(setup.track)}">
        ${flagHTML(setup.track)}
        <span class="card-track-mark">${escapeHTML(setup.track.slice(0, 2).toUpperCase())}</span>
        <span class="card-category">${escapeHTML(setup.game || "F1 25")} · ${setup.mode === "fixed" ? "Fixed" : "Completo"}</span>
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
  const setupCount = getCommunitySetups().length;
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
  const setup = [...getCommunitySetups(), ...adminSetups, ...starterSetups].find((item) => item.id === id);
  if (!setup) return;
  const groups = setup.mode === "fixed" ? [
    { title: "AERODINÁMICA · SALIDA Y BOXES", fields: ["fixedFrontWing", "fixedRearWing", "fixedPitFrontWing", "fixedPitRearWing"] },
    { title: "TRANSMISIÓN Y FRENOS", fields: ["fixedTransmission", "fixedBrakes"] }
  ] : [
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
      <div class="detail-subtitle">${setup.mode === "fixed" ? `Fixed · ${escapeHTML(setup.setupType || "Equilibrado")} · ` : "Completo · "}Compartido por ${escapeHTML(setup.author || "Piloto")}${setup.date ? ` · ${escapeHTML(setup.date)}` : ""}</div>
    </div>
    ${setup.description ? `<p class="detail-description">${escapeHTML(setup.description)}</p>` : ""}
    ${groups.map((group) => {
      const entries = group.fields.filter((key) => setup.settings?.[key] !== undefined && setup.settings[key] !== "");
      if (!entries.length) return "";
      return `<section class="detail-group"><h3>${group.title}</h3><div class="detail-values">${entries.map((key) => {
        const slider = [...Object.values(sliderGroups).flat(), ...fixedWingSliders].find((item) => item.key === key);
        const value = slider ? formatSliderValue(slider, setup.settings[key]) : setup.settings[key];
        return `<div class="detail-value"><span>${settingLabels[key]}</span><strong>${escapeHTML(value)}</strong></div>`;
      }).join("")}</div></section>`;
    }).join("")}
    <button class="button button-outline copy-setup" type="button">Copiar reglajes <span aria-hidden="true">⧉</span></button>
  `;
  detailDialog.showModal();
  detailContent.querySelector(".copy-setup").addEventListener("click", async () => {
    const text = `${setup.name} — ${setup.track} (${setup.session || "Seco"})\n${groups.map((group) => `${group.title}\n${group.fields.filter((key) => setup.settings?.[key] !== undefined && setup.settings[key] !== "").map((key) => {
      const slider = [...Object.values(sliderGroups).flat(), ...fixedWingSliders].find((item) => item.key === key);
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

function openCreator() {
  if (!supabaseEnabled) {
    showToast("La autenticación no está disponible en este momento.");
    return;
  }
  if (!currentUser) {
    openAccountDialog();
    setAuthMessage("Inicia sesión o crea una cuenta antes de enviar un setup.");
    return;
  }
  const form = document.querySelector("#creator-form");
  form.reset();
  form.hidden = true;
  document.querySelector("#setup-mode-step").hidden = false;
  document.querySelector("#fixed-settings").hidden = true;
  document.querySelector("#free-settings").hidden = true;
  document.querySelector('[name="setupMode"]').value = "";
  document.querySelector('[name="date"]').value = getLocalISODate();
  fixedPitFrontEdited = false;
  syncFixedPitWings();
  applyFixedPreset();
  creatorDialog.showModal();
}

function syncFixedPitWings() {
  const frontWing = document.querySelector("#fixedFrontWing");
  const rearWing = document.querySelector("#fixedRearWing");
  const pitFrontWing = document.querySelector("#fixedPitFrontWing");
  const pitRearWing = document.querySelector("#fixedPitRearWing");
  const pitRearHidden = document.querySelector('[name="fixedPitRearWing"]');
  if (!frontWing || !rearWing || !pitFrontWing || !pitRearWing || !pitRearHidden) return;
  if (!fixedPitFrontEdited) {
    pitFrontWing.value = frontWing.value;
    updateSlider(pitFrontWing);
  }
  pitRearWing.textContent = rearWing.value;
  pitRearHidden.value = rearWing.value;
}

function applyFixedPreset() {
  const preset = fixedPresetAero[document.querySelector("#fixed-preset").value];
  if (!preset) return;
  const frontWing = document.querySelector("#fixedFrontWing");
  const rearWing = document.querySelector("#fixedRearWing");
  if (!frontWing || !rearWing) return;
  frontWing.value = String(preset.front);
  rearWing.value = String(preset.rear);
  updateSlider(frontWing);
  updateSlider(rearWing);
  syncFixedPitWings();
}

document.querySelectorAll("[data-open-creator]").forEach((button) => {
  button.addEventListener("click", openCreator);
});
document.querySelector("#close-creator").addEventListener("click", () => creatorDialog.close());
document.querySelector("#close-detail").addEventListener("click", () => detailDialog.close());
document.querySelector("#account-button").addEventListener("click", openAccountDialog);
document.querySelector("#close-auth").addEventListener("click", () => authDialog.close());
document.querySelector("#close-admin").addEventListener("click", () => adminDialog.close());
document.querySelector("#admin-button").addEventListener("click", openAdminDialog);
authDialog.addEventListener("click", (event) => {
  const providerButton = event.target.closest("[data-provider]");
  if (providerButton) startOAuth(providerButton.dataset.provider);
  if (event.target === authDialog) authDialog.close();
});
adminDialog.addEventListener("click", (event) => {
  if (event.target === adminDialog) adminDialog.close();
});
document.querySelector("#email-auth-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseEnabled) {
    setAuthMessage("La autenticación no está configurada.");
    return;
  }
  const email = document.querySelector("#auth-email").value.trim();
  const sendButton = document.querySelector("#send-email-code");
  sendButton.disabled = true;
  try {
    const { error } = await supabaseClient.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: true }
    });
    if (error) throw error;
    document.querySelector("#verification-code-field").hidden = false;
    document.querySelector("#auth-code").required = true;
    document.querySelector("#verify-email-code").hidden = false;
    setAuthMessage("Te hemos enviado un código. Revisa tu correo e introdúcelo aquí.");
  } catch (error) {
    console.error("No se pudo enviar el código de verificación.", error);
    setAuthMessage("No se pudo enviar el código. Comprueba el correo e inténtalo de nuevo.");
  } finally {
    sendButton.disabled = false;
  }
});
document.querySelector("#verify-email-code").addEventListener("click", async () => {
  const email = document.querySelector("#auth-email").value.trim();
  const token = document.querySelector("#auth-code").value.trim();
  if (!supabaseEnabled || !token) {
    setAuthMessage("Introduce el código de verificación recibido por correo.");
    return;
  }
  const verifyButton = document.querySelector("#verify-email-code");
  verifyButton.disabled = true;
  try {
    const { error } = await supabaseClient.auth.verifyOtp({ email, token, type: "email" });
    if (error) throw error;
    authDialog.close();
    showToast("¡Cuenta verificada! Ya puedes enviar setups a revisión.");
  } catch (error) {
    console.error("No se pudo verificar el código de correo.", error);
    setAuthMessage("El código no es válido o ha caducado. Solicita otro e inténtalo de nuevo.");
  } finally {
    verifyButton.disabled = false;
  }
});
document.querySelector("#auth-code").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.querySelector("#verify-email-code").click();
  }
});
document.querySelector("#sign-out-button").addEventListener("click", async () => {
  const { error } = await supabaseClient.auth.signOut();
  if (error) {
    console.error("No se pudo cerrar la sesión.", error);
    setAuthMessage("No se pudo cerrar la sesión. Inténtalo de nuevo.");
    return;
  }
  authDialog.close();
  showToast("Has cerrado sesión.");
});
document.querySelector("#admin-setup-list").addEventListener("click", async (event) => {
  const reviewButton = event.target.closest("[data-review-setup]");
  const approveButton = event.target.closest("[data-approve-setup]");
  const deleteButton = event.target.closest("[data-delete-setup]");
  if (reviewButton) {
    openSetup(reviewButton.dataset.reviewSetup);
    return;
  }
  if (!approveButton && !deleteButton) return;
  if (!isSetupAdmin) {
    showToast("No tienes permiso para moderar setups.");
    return;
  }
  if (deleteButton && !window.confirm("¿Seguro que quieres eliminar este setup? Esta acción no se puede deshacer.")) return;
  const button = approveButton || deleteButton;
  button.disabled = true;
  try {
    const result = approveButton
      ? await supabaseClient.from("setups").update({ status: "approved" }).eq("id", approveButton.dataset.approveSetup).select("id").single()
      : await supabaseClient.from("setups").delete().eq("id", deleteButton.dataset.deleteSetup).select("id").single();
    if (result.error) throw result.error;
    await loadRemoteSetups();
    await loadAdminSetups();
    showToast(approveButton ? "Setup aprobado y publicado." : "Setup eliminado.");
  } catch (error) {
    console.error("No se pudo moderar el setup.", error);
    showToast("No se pudo completar la acción. Comprueba los permisos e inténtalo de nuevo.");
    button.disabled = false;
  }
});
document.querySelector("#change-setup-mode").addEventListener("click", () => {
  document.querySelector("#creator-form").hidden = true;
  document.querySelector("#setup-mode-step").hidden = false;
});
creatorDialog.addEventListener("click", (event) => {
  const button = event.target.closest("[data-setup-mode]");
  if (!button) return;
  const mode = button.dataset.setupMode;
  const form = document.querySelector("#creator-form");
  form.hidden = false;
  document.querySelector("#setup-mode-step").hidden = true;
  document.querySelector('[name="setupMode"]').value = mode;
  document.querySelector("#selected-mode-label").textContent = mode === "fixed" ? "FIXED" : "COMPLETO";
  document.querySelector("#fixed-settings").hidden = mode !== "fixed";
  document.querySelector("#free-settings").hidden = mode !== "free";
  const description = document.querySelector('[name="description"]');
  description.placeholder = mode === "fixed" ? "Notas del setup, cambios de ala en boxes o consejos…" : "¿Qué sensaciones da? ¿Para qué estilo de pilotaje va mejor?";
  document.querySelector("#description-field span").textContent = mode === "fixed" ? "Notas del setup" : "Descripción / notas";
  if (mode === "fixed") applyFixedPreset();
  form.scrollTop = 0;
});
creatorDialog.addEventListener("click", (event) => {
  if (event.target === creatorDialog) creatorDialog.close();
});
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) detailDialog.close();
});
document.querySelector("#creator-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseEnabled || !currentUser) {
    showToast("Inicia sesión antes de enviar un setup.");
    creatorDialog.close();
    openAccountDialog();
    return;
  }
  const form = event.currentTarget;
  const values = new FormData(form);
  const mode = String(values.get("setupMode"));
  const settings = {};
  if (mode === "fixed") {
    ["fixedFrontWing", "fixedRearWing", "fixedPitFrontWing", "fixedPitRearWing", "fixedTransmission", "fixedBrakes"].forEach((key) => {
      settings[key] = String(values.get(key));
    });
  } else {
    Object.values(sliderGroups).flat().forEach((slider) => {
      settings[slider.key] = String(values.get(slider.key));
    });
  }
  const setup = {
    id: `user-${Date.now()}`,
    name: String(values.get("name")).trim(),
    author: String(values.get("author")).trim(),
    track: String(values.get("track")),
    session: String(values.get("session")),
    game: String(values.get("game")).trim() || "F1 25",
    date: String(values.get("date")),
    mode,
    setupType: mode === "fixed" ? String(values.get("fixedPreset")) : "",
    description: String(values.get("description")).trim(),
    settings,
    userCreated: true
  };
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  try {
    await saveRemoteSetup(setup);
  } catch (error) {
    console.error("No se pudo guardar el setup.", error);
    showToast("No se pudo guardar el setup. Inténtalo de nuevo.");
    submitButton.disabled = false;
    return;
  }
  submitButton.disabled = false;
  form.reset();
  document.querySelector('[name="date"]').value = getLocalISODate();
  creatorDialog.close();
  activeTrack = "all";
  showAllSetups = true;
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip.dataset.track === "all"));
  renderSetups();
  document.querySelector("#setups").scrollIntoView({ behavior: "smooth" });
  showToast("Setup enviado. Aparecerá en la web cuando un admin lo apruebe.");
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
renderSliderGroup(fixedWingSliders, "fixed-aero-sliders");
document.querySelector("#fixed-aero-sliders").insertAdjacentHTML("beforeend", `
  <div class="game-slider-row fixed-locked-row">
    <span class="game-slider-label">Post parada · Trasera</span>
    <span class="fixed-locked-value" aria-label="Ala trasera de boxes, bloqueada"><span aria-hidden="true">🔒</span> <output id="fixedPitRearWing"></output></span>
    <span class="game-slider-range">Igual a la carga inicial</span>
    <input type="hidden" name="fixedPitRearWing">
  </div>
`);
document.querySelector("#creator-form").addEventListener("input", (event) => {
  if (event.target.matches('input[type="range"]')) {
    updateSlider(event.target);
    if (event.target.name === "fixedPitFrontWing") fixedPitFrontEdited = true;
    if (["fixedFrontWing", "fixedRearWing"].includes(event.target.name)) syncFixedPitWings();
  }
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
document.querySelector("#fixed-preset").addEventListener("change", () => {
  fixedPitFrontEdited = false;
  applyFixedPreset();
});
document.querySelector('[name="fixedPitRearWing"]').value = document.querySelector("#fixedRearWing").value;
document.querySelector("#fixedPitRearWing").textContent = document.querySelector("#fixedRearWing").value;
renderSetups();
if (supabaseEnabled) {
  supabaseClient.auth.onAuthStateChange((_event, session) => {
    window.setTimeout(() => {
      refreshAuthentication(session).catch((error) => {
        console.error("No se pudo actualizar el estado de la cuenta.", error);
        showToast("No se pudo actualizar el estado de tu cuenta.");
      });
    }, 0);
  });
  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) throw error;
    return refreshAuthentication(data.session);
  }).catch((error) => {
    console.error("No se pudo recuperar la sesión.", error);
    showToast("No se pudo comprobar tu sesión. Recarga la página e inténtalo de nuevo.");
  });
} else {
  document.querySelector("#account-button").addEventListener("click", () => {
    setAuthMessage("La autenticación no está disponible. Comprueba la configuración de Supabase.");
  });
}