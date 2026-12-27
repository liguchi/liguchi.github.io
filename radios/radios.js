(() => {
  const stations = [
    { name: "Radio 10", category: "am", url: "/radios/radio10/", detail: "Actualidad y noticias" },
    { name: "Radio Continental", category: "am", url: "/radios/continental/", detail: "Noticias y actualidad" },
    { name: "Radio La Red", category: "am", url: "/radios/lared/", detail: "Información y deportes" },
    { name: "Radio Mitre", category: "am", url: "/radios/mitre/", detail: "Noticias y actualidad" },
    { name: "Cadena 3", category: "am", url: "/radios/cadena3/", detail: "Información y entretenimiento" },
    { name: "Radio Belgrano AM 650", category: "am", url: "/radios/am650/", detail: "Emisora AM" },
    { name: "AM 750", category: "am", url: "/radios/am750/", detail: "Noticias y actualidad" },
    { name: "AM del Plata", category: "am", url: "/radios/amdelplata/", detail: "Información y actualidad" },
    { name: "Radio Rivadavia", category: "am", url: "/radios/rivadavia/", detail: "Noticias y deportes" },
    { name: "Radio Nacional", category: "am", url: "/radios/nacional/", detail: "Radio pública" },
    { name: "Radio 2 Rosario", category: "am", url: "/radios/radio2/", detail: "Emisora de Rosario" },
    { name: "LT11 Radio Nacional", category: "am", url: "/radios/lt11/", detail: "Concepción del Uruguay" },

    { name: "FM Vale", category: "fm", url: "/radios/vale/", detail: "Música y entretenimiento" },
    { name: "FM Con Vos", category: "fm", url: "/radios/con-vos/", detail: "Música y actualidad" },
    { name: "FM La Patriada", category: "fm", url: "/radios/lapatriada/", detail: "Noticias y cultura" },
    { name: "FM One", category: "fm", url: "/radios/one/", detail: "Música" },
    { name: "FM Córdoba", category: "fm", url: "/radios/cordoba/", detail: "Emisora de Córdoba" },
    { name: "Metro", category: "fm", url: "/radios/metro/", detail: "Música y actualidad" },
    { name: "La 100", category: "fm", url: "/radios/la100/", detail: "Música y entretenimiento" },
    { name: "Latina FM", category: "fm", url: "/radios/latina/", detail: "Música" },
    { name: "Los 40", category: "fm", url: "/radios/los40principales/", detail: "Éxitos musicales" },
    { name: "Radio Disney", category: "fm", url: "/radios/radiodisney/", detail: "Música" },
    { name: "FM Pop", category: "fm", url: "/radios/pop/", detail: "Música pop" },
    { name: "Vorterix", category: "fm", url: "/radios/vorterix/", detail: "Música y contenidos" },
    { name: "Radio Popular", category: "fm", url: "/radios/radiopopular/", detail: "Música popular" },
    { name: "Aspen", category: "fm", url: "/radios/aspen/", detail: "Clásicos internacionales" },
    { name: "Rock & Pop", category: "fm", url: "/radios/rockandpop/", detail: "Rock y música" },
    { name: "CNN Radio", category: "fm", url: "/radios/cnnradio/", detail: "Noticias" },
    { name: "FM Vida 97.9", category: "fm", url: "/radios/vida/", detail: "Rosario" },

    { name: "Net 80 Radio", category: "online", url: "/radios/net80radio/", detail: "Música sin tiempo" },

    { name: "Top 40", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM01" },
    { name: "Top Europa", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM02" },
    { name: "Nuevos Clásicos", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM03" },
    { name: "90 Internacional", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM04" },
    { name: "80 Internacional", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM05" },
    { name: "80/90 Internacional", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM06" },
    { name: "70 Internacional", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM07" },
    { name: "60 Internacional", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM08" },
    { name: "50 Internacional", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM09" },
    { name: "Grandes Cantantes", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM10" },
    { name: "Ellos", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM11" },
    { name: "Ellas", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM12" },
    { name: "Vivo", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM13" },
    { name: "Disco", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM14" },
    { name: "New Party Radio", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM15" },
    { name: "Retro Mix", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM16" },
    { name: "Rock Nacional", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM17" },
    { name: "Grandes del Rock", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM18" },
    { name: "Heavy Metal", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM19" },
    { name: "Rock Alternativo", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM20" },
    { name: "Power Ballads", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM21" },
    { name: "New Wave", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM22" },
    { name: "Reggae", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM23" },
    { name: "Películas", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM24" },
    { name: "Classic Cinema", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM25" },
    { name: "Romántica", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM26" },
    { name: "Lentos", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM27" },
    { name: "Teens", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM28" },
    { name: "Reggaeton", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM29" },
    { name: "Reggaeton Romántico", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM30" },
    { name: "Latino", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM31" },
    { name: "Letras y Canciones", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM32" },
    { name: "Salsa", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM33" },
    { name: "MPB", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM34" },
    { name: "Bossa", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM35" },
    { name: "Axé", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM36" },
    { name: "Jazz", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM37" },
    { name: "Smooth Jazz", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM38" },
    { name: "Chill Out", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM39" },
    { name: "Chill Africa", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM40" },
    { name: "Electrónica", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM41" },
    { name: "Trendy", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM42" },
    { name: "Lounge", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM43" },
    { name: "Blend", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM44" },
    { name: "New Age", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM45" },
    { name: "Tango", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM46" },
    { name: "Tango Electrónico", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM47" },
    { name: "Clásica", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM48" },
    { name: "Ópera", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM49" },
    { name: "Ópera Romántica", category: "musical", url: "https://musicsrc.cvattv.com.ar/RM50" },

    { name: "Club Octubre 94.7", category: "deportiva", url: "/radios/cluboctubre/", detail: "Radio deportiva" },
    { name: "Cadena COPE", category: "deportiva", url: "/radios/cadenacope/", detail: "España" },
    { name: "Cadena SER", category: "deportiva", url: "/radios/cadenaser/", detail: "España" },
    { name: "Onda Cero", category: "deportiva", url: "/radios/ondacero/", detail: "España" },
    { name: "Radio Marca", category: "deportiva", url: "/radios/radiomarca/", detail: "España" },
    { name: "Sport Uruguay", category: "deportiva", url: "http://radios-mp3-uy.cdn.nedmedia.io/sport.mp3", detail: "Uruguay" },
    { name: "Fútbol de Primera", category: "deportiva", url: "/radios/fdp/", detail: "Estados Unidos" }
  ];

  const labels = { am: "AM", fm: "FM", online: "Online", musical: "Musical", deportiva: "Deportiva" };
  const grid = document.getElementById("radio-grid");
  const search = document.getElementById("radio-search");
  const count = document.getElementById("radio-result-count");
  const total = document.getElementById("radio-total");
  const empty = document.getElementById("radio-empty");
  const favoritesButton = document.getElementById("favorites-only");
  const filters = [...document.querySelectorAll("[data-filter]")];
  let activeFilter = "todas";
  let favoritesOnly = false;
  let favorites = [];
  try { favorites = JSON.parse(localStorage.getItem("li-radio-favorites") || "[]"); } catch { favorites = []; }

  total.textContent = stations.length;
  const normalize = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const saveFavorites = () => localStorage.setItem("li-radio-favorites", JSON.stringify(favorites));

  function render() {
    const term = normalize(search.value.trim());
    const visible = stations.filter(station => {
      const matchesCategory = activeFilter === "todas" || station.category === activeFilter;
      const matchesSearch = normalize(station.name + " " + (station.detail || "")).includes(term);
      const matchesFavorite = !favoritesOnly || favorites.includes(station.url);
      return matchesCategory && matchesSearch && matchesFavorite;
    });
    grid.replaceChildren();
    visible.forEach(station => {
      const card = document.createElement("article");
      card.className = "radio-card";
      const icon = document.createElement("span");
      icon.className = "radio-card-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = station.category === "musical" ? "♫" : station.category === "deportiva" ? "⚽" : "◖";
      const info = document.createElement("div");
      info.className = "radio-card-info";
      const category = document.createElement("span");
      category.className = "radio-category";
      category.textContent = labels[station.category];
      const title = document.createElement("h3");
      title.textContent = station.name;
      const detail = document.createElement("p");
      detail.textContent = station.detail || "Señal musical online";
      info.append(category, title, detail);
      const actions = document.createElement("div");
      actions.className = "radio-card-actions";
      const link = document.createElement("a");
      link.className = "radio-open";
      const playerUrl = new URL("/radio-player.html", window.location.origin);
      playerUrl.searchParams.set("station", station.name);
      if (/^https?:/.test(station.url)) playerUrl.searchParams.set("stream", station.url);
      else playerUrl.searchParams.set("page", station.url);
      link.href = playerUrl.toString();
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Escuchar ↗";
      const favorite = document.createElement("button");
      favorite.className = "favorite-button";
      const isFavorite = favorites.includes(station.url);
      favorite.textContent = isFavorite ? "★" : "☆";
      favorite.setAttribute("aria-label", (isFavorite ? "Quitar de" : "Agregar a") + " favoritas: " + station.name);
      favorite.setAttribute("aria-pressed", String(isFavorite));
      favorite.addEventListener("click", () => {
        favorites = isFavorite ? favorites.filter(url => url !== station.url) : [...favorites, station.url];
        saveFavorites();
        render();
      });
      actions.append(link, favorite);
      card.append(icon, info, actions);
      grid.append(card);
    });
    count.textContent = visible.length + (visible.length === 1 ? " resultado" : " resultados");
    empty.hidden = visible.length !== 0;
    grid.hidden = visible.length === 0;
    favoritesButton.setAttribute("aria-pressed", String(favoritesOnly));
    favoritesButton.textContent = favoritesOnly ? "★ Ver todas" : "☆ Mis favoritas";
  }

  filters.forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    render();
  }));
  search.addEventListener("input", render);
  favoritesButton.addEventListener("click", () => { favoritesOnly = !favoritesOnly; render(); });
  document.getElementById("clear-radio-filters").addEventListener("click", () => {
    search.value = "";
    activeFilter = "todas";
    favoritesOnly = false;
    filters.forEach(item => {
      const selected = item.dataset.filter === "todas";
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    render();
    search.focus();
  });
  render();
})();