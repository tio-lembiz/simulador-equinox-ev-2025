import { setLanguage, onLangChange, t } from "./i18n.js";

function renderWelcomeView() {
  const viewport = document.getElementById("main-viewport");
  if (!viewport) return;

  viewport.innerHTML = `
    <div class="viewport-placeholder">
      <h2 data-i18n="app.agent_guide_title">${t("app.agent_guide_title")}</h2>
      <p data-i18n="zones.viewport_welcome">${t("zones.viewport_welcome")}</p>
    </div>
  `;
}

function bindLanguageButtons() {
  const buttons = document.querySelectorAll(".lang-btn[data-lang]");

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const lang = btn.getAttribute("data-lang");
      await setLanguage(lang);

      buttons.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });
}

async function init() {
  bindLanguageButtons();

  onLangChange(() => {
    renderWelcomeView();
  });

  await setLanguage("es");
  renderWelcomeView();
}

init();