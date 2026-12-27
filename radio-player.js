(() => {
  const params = new URLSearchParams(location.search);
  const station = params.get("station") || "Radio en vivo";
  const stream = params.get("stream");
  const page = params.get("page");
  const audio = document.getElementById("standalone-audio");
  const frame = document.getElementById("station-frame");
  const status = document.getElementById("player-status");
  const play = document.getElementById("player-play");
  const pause = document.getElementById("player-pause");
  const volume = document.getElementById("player-volume");
  const mute = document.getElementById("player-mute");
  let frameAudio = null;
  let muted = false;

  document.getElementById("station-name").textContent = station;
  const setStatus = message => { status.textContent = message; };
  const activeAudio = () => {
    if (!frameAudio && page) {
      try { frameAudio = frame.contentDocument?.querySelector("audio") || null; }
      catch { frameAudio = null; }
    }
    return frameAudio || audio;
  };

  if (page) {
    const safePage = new URL(page, location.origin);
    if (safePage.origin !== location.origin || !safePage.pathname.startsWith("/radios/")) {
      setStatus("No se reconoce la página de esta emisora.");
    } else {
      frame.src = safePage.href;
      frame.addEventListener("load", () => {
        try {
          frameAudio = frame.contentDocument.querySelector("audio");
          if (frameAudio) {
            frameAudio.autoplay = false;
            frameAudio.pause();
            frameAudio.volume = Number(volume.value);
            setStatus("Emisora preparada. Presioná Reproducir.");
          } else setStatus("No se encontró la transmisión en esta página.");
        } catch { setStatus("No se pudo acceder al reproductor de la emisora."); }
      });
    }
  } else if (stream) {
    audio.src = stream;
    setStatus("Emisora preparada. Presioná Reproducir.");
  } else {
    setStatus("No se indicó una emisora.");
  }

  play.addEventListener("click", async () => {
    const target = activeAudio();
    if (!target) { setStatus("La fuente de audio todavía se está cargando."); return; }
    try {
      target.volume = Number(volume.value);
      target.muted = muted;
      await target.play();
      setStatus("Reproduciendo");
    } catch {
      setStatus("No se pudo iniciar la transmisión. Puede que la señal no esté disponible.");
    }
  });
  pause.addEventListener("click", () => {
    const target = activeAudio();
    if (target) target.pause();
    setStatus("Pausado");
  });
  volume.addEventListener("input", () => {
    const target = activeAudio();
    if (target) target.volume = Number(volume.value);
  });
  mute.addEventListener("click", () => {
    muted = !muted;
    const target = activeAudio();
    if (target) target.muted = muted;
    mute.textContent = muted ? "Activar sonido" : "Silenciar";
    mute.setAttribute("aria-pressed", String(muted));
  });

  const watch = () => {
    const target = activeAudio();
    if (!target) return;
    target.addEventListener("playing", () => setStatus("Reproduciendo"));
    target.addEventListener("waiting", () => setStatus("Conectando con la emisora…"));
    target.addEventListener("pause", () => setStatus("Pausado"));
    target.addEventListener("error", () => setStatus("Error al conectar con la transmisión."));
  };
  if (page) frame.addEventListener("load", watch, { once: true });
  else watch();
})();