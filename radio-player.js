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
  let frameMedia = null;
  let muted = false;

  document.getElementById("station-name").textContent = station;
  const setStatus = message => { status.textContent = message; };
  const activeMedia = () => {
    if (!frameMedia && page) {
      try {
        // Las páginas heredadas pueden usar <audio> o <video> (por ejemplo, Video.js/HLS).
        frameMedia = frame.contentDocument?.querySelector("audio, video") || null;
      } catch {
        frameMedia = null;
      }
    }
    return frameMedia || audio;
  };

  if (page) {
    const safePage = new URL(page, location.origin);
    if (safePage.origin !== location.origin || !safePage.pathname.startsWith("/radios/")) {
      setStatus("No se reconoce la página de esta emisora.");
    } else {
      frame.src = safePage.href;
      frame.addEventListener("load", () => {
        try {
          frameMedia = frame.contentDocument.querySelector("audio, video");
          if (frameMedia) {
            frameMedia.autoplay = false;
            frameMedia.pause();
            frameMedia.volume = Number(volume.value);
            setStatus("Emisora preparada. Presioná Reproducir.");
          } else {
            setStatus("No se encontró un reproductor de audio o video en esta página.");
          }
        } catch {
          setStatus("No se pudo acceder al reproductor de la emisora.");
        }
      });
    }
  } else if (stream) {
    audio.src = stream;
    setStatus("Emisora preparada. Presioná Reproducir.");
  } else {
    setStatus("No se indicó una emisora.");
  }

  play.addEventListener("click", async () => {
    const target = activeMedia();
    if (!target) {
      setStatus("La fuente de audio todavía se está cargando.");
      return;
    }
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
    const target = activeMedia();
    if (target) target.pause();
    setStatus("Pausado");
  });

  volume.addEventListener("input", () => {
    const target = activeMedia();
    if (target) target.volume = Number(volume.value);
  });

  mute.addEventListener("click", () => {
    muted = !muted;
    const target = activeMedia();
    if (target) target.muted = muted;
    mute.textContent = muted ? "Activar sonido" : "Silenciar";
    mute.setAttribute("aria-pressed", String(muted));
  });

  const watch = () => {
    const target = activeMedia();
    if (!target) return;
    target.addEventListener("playing", () => setStatus("Reproduciendo"));
    target.addEventListener("waiting", () => setStatus("Conectando con la emisora…"));
    target.addEventListener("pause", () => setStatus("Pausado"));
    target.addEventListener("error", () => setStatus("Error al conectar con la transmisión."));
  };

  if (page) frame.addEventListener("load", watch, { once: true });
  else watch();
})();
