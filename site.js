(() => {
  const root = document.documentElement;
  const storedTheme = localStorage.getItem("li-theme");
  if (storedTheme === "light" || storedTheme === "dark") root.dataset.theme = storedTheme;

  const themeButton = document.querySelector("[data-theme-toggle]");
  const updateThemeButton = () => {
    if (!themeButton) return;
    const light = root.dataset.theme === "light";
    themeButton.textContent = light ? "☾" : "☀";
    themeButton.setAttribute("aria-label", light ? "Cambiar a tema oscuro" : "Cambiar a tema claro");
    themeButton.setAttribute("aria-pressed", String(light));
  };
  themeButton?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    localStorage.setItem("li-theme", next);
    updateThemeButton();
  });
  updateThemeButton();

  const now = new Date();
  const date = document.getElementById("fecha-actual");
  const year = document.getElementById("anio-actual");
  if (date) date.textContent = new Intl.DateTimeFormat("es-AR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
  if (year) year.textContent = now.getFullYear();

  const audio = document.getElementById("reproductor1");
  if (!audio) return;
  const status = document.getElementById("estado-radio");
  const play = document.getElementById("play-radio");
  const pause = document.getElementById("pause-radio");
  const volume = document.getElementById("volumen-radio");
  const setStatus = (message) => { if (status) status.textContent = message; };

  play?.addEventListener("click", async () => {
    try { await audio.play(); setStatus("Reproduciendo"); }
    catch { setStatus("No se pudo iniciar la transmisión. Comprobá tu conexión e intentá nuevamente."); }
  });
  pause?.addEventListener("click", () => { audio.pause(); setStatus("Pausado"); });
  volume?.addEventListener("input", () => { audio.volume = Number(volume.value); });
  audio.addEventListener("playing", () => setStatus("Reproduciendo"));
  audio.addEventListener("waiting", () => setStatus("Conectando con la emisora…"));
  audio.addEventListener("pause", () => setStatus("Pausado"));
  audio.addEventListener("error", () => setStatus("No se pudo conectar con la transmisión."));
})();