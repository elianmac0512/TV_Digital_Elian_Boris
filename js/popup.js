// ================= VIDEOS LOCALES (.MP4) =================
// Cada ID (100 al 125) apunta al archivo .mp4 con el nombre de su película dentro de videos/
const localVideos = {
  100: "videos/un_mal_dia.mp4",
  101: "videos/la_odisea.mp4",
  102: "videos/paper_tiger.mp4",
  103: "videos/clayface.mp4",
  104: "videos/wildwood.mp4",
  126: "videos/avengers_doomsday_world_premiere.mp4",
  106: "videos/el_unico_carterista_vivo_de_nueva_york.mp4",
  107: "videos/ramayana.mp4",
  108: "videos/resident_evil.mp4",
  109: "videos/vengadores_doomsday.mp4",
  110: "videos/recep_ivedik_8.mp4",
  111: "videos/dune_parte_tres.mp4",
  112: "videos/spider_man_brand_new_day.mp4",
  113: "videos/en_nombre_de_otro.mp4",
  114: "videos/los_juegos_del_hambre_amanecer_en_la_cosecha.mp4",
  115: "videos/dune_parte_dos.mp4",
  116: "videos/dune.mp4",
  117: "videos/yo_soy_rocky.mp4",
  118: "videos/ray_gunn.mp4",
  119: "videos/batman_el_ocaso_del_caballero_oscuro.mp4",
  120: "videos/avatar_aang.mp4",
  121: "videos/intercambiados.mp4",
  122: "videos/socias_por_accidente.mp4",
  123: "videos/guardianes_de_la_noche_kimetsu_no_yaiba.mp4",
  124: "videos/cadena_perpetua.mp4",
  125: "videos/la_captura.mp4"
};

// Función auxiliar para buscar una película por ID dentro de js/datos.js (RENVEX_DATA)
const getLocalMovieById = (id) => {
  if (typeof RENVEX_DATA === "undefined") return null;
  const allMovies = [
    ...(RENVEX_DATA.trending || []),
    ...(RENVEX_DATA.popular || []),
    ...(RENVEX_DATA.nowPlaying || []),
    ...(RENVEX_DATA.topRated || [])
  ];
  return allMovies.find(m => Number(m.id) === Number(id)) || null;
};

// ================= ELEMENTOS DEL POPUP (VENTANA EMERGENTE) =================
let movieOverlay = document.getElementById("movie-overlay");
let closeBtn = document.getElementById("popup-close");

closeBtn.addEventListener("click", () => {
  movieOverlay.classList.remove("active");
  document.getElementById("popup-trailer").innerHTML = "";
});

movieOverlay.addEventListener("click", (e) => {
  if (e.target === movieOverlay) {
    movieOverlay.classList.remove("active");
    document.getElementById("popup-trailer").innerHTML = "";
  }
});

// ================= FUNCIÓN PRINCIPAL PARA ABRIR EL POPUP =================
let openPopup = (id) => {
  console.log("ID de esta película:", id);

  const movie = getLocalMovieById(id);
  movieOverlay.classList.add("active");

  if (!movie) return;

  // ---------- 1. DETALLES DE LA PELÍCULA (DESDE RENVEX_DATA) ----------
  document.getElementById("popup-poster").src = `${posterPath}${movie.poster_path}`;
  document.getElementById("popup-title").innerText = movie.title || movie.original_title;
  document.getElementById("popup-tagline").innerText = movie.original_title || "";
  document.getElementById("popup-overview").innerText = movie.overview || "Sinopsis no disponible en español.";

  const genresEl = document.getElementById("popup-genres");
  if (genresEl && RENVEX_DATA.genres && movie.genre_ids) {
    const names = movie.genre_ids
      .map(gid => RENVEX_DATA.genres.find(g => g.id === gid)?.name)
      .filter(Boolean);
    genresEl.innerText = names.join(" • ");
  }

  document.getElementById('popup-chips').innerHTML = `
    <span class="p-chip">${movie.release_date?.slice(0, 4) || 'N/A'}</span>
    <span class="p-chip">${(movie.original_language || 'N/A').toUpperCase()}</span>
    <div class="p-chip-rating">★ ${movie.vote_average.toFixed(1)}<span>/10</span> (${movie.vote_count} votos)</div>
  `;

  document.getElementById('popup-extra-details').innerHTML = `
    <span class="pd-key">ID local</span>
    <span class="pd-val">${movie.id}</span>

    <span class="pd-key">Idioma</span>
    <span class="pd-val">${(movie.original_language || 'N/A').toUpperCase()}</span>

    <span class="pd-key">Popularidad</span>
    <span class="pd-val">${movie.popularity.toFixed(1)}</span>

    <span class="pd-key">Estreno</span>
    <span class="pd-val">${movie.release_date || 'N/A'}</span>
  `;

  document.getElementById('popup-stats').innerHTML = `
    <div class="stat-item">
      <div class="stat-top">
        <span class="stat-icon">⭐</span>
        <span class="stat-value">${movie.vote_average.toFixed(1)}<span class="stat-denom">/10</span></span>
      </div>
      <span class="stat-sub">Calificación</span>
    </div>

    <div class="stat-item">
      <div class="stat-top">
        <span class="stat-icon">👥</span>
        <span class="stat-value">${movie.vote_count.toLocaleString('es-ES')}</span>
      </div>
      <span class="stat-sub">Votos</span>
    </div>

    <div class="stat-item">
      <div class="stat-top">
        <span class="stat-icon">🔥</span>
        <span class="stat-value">${movie.popularity.toFixed(1)}</span>
      </div>
      <span class="stat-sub">Popularidad</span>
    </div>

    <div class="stat-item">
      <div class="stat-top">
        <span class="stat-icon" style="color:#4caf85;">●</span>
        <span class="stat-value">${movie.vote_average.toFixed(1)}<span class="stat-denom">/10</span></span>
      </div>
      <span class="stat-sub">Puntuación</span>
    </div>
  `;

  // ---------- 2. SECCIÓN DE DETALLES Y REPARTO (OFFLINE) ----------
  document.getElementById('popup-director-label').innerText = "Catálogo local Renvex";
  document.getElementById('popup-details-grid').innerHTML = `
    <span class="pd-key">Título original</span>
    <span class="pd-val red">${movie.original_title || movie.title}</span>

    <span class="pd-key">Estreno</span>
    <span class="pd-val">
      ${movie.release_date ? new Date(movie.release_date).toLocaleDateString("es-ES") : 'N/A'}
    </span>

    <span class="pd-key">ID</span>
    <span class="pd-val">${movie.id}</span>
  `;

  document.getElementById('popup-cast').innerHTML = `
    <div style="color:#aaa; font-size:0.9rem; padding:8px 0;">
      Modo presentación offline activo (datos cargados desde js/datos.js).
    </div>
  `;

  // ---------- 3. PELÍCULAS SIMILARES (DEL MISMO CATÁLOGO LOCAL) ----------
  const allLocal = [
    ...(RENVEX_DATA.trending || []),
    ...(RENVEX_DATA.popular || []),
    ...(RENVEX_DATA.nowPlaying || []),
    ...(RENVEX_DATA.topRated || [])
  ];
  const uniqueSimilar = [];
  const seen = new Set([Number(id)]);
  for (const item of allLocal) {
    if (!seen.has(Number(item.id))) {
      seen.add(Number(item.id));
      uniqueSimilar.push(item);
    }
    if (uniqueSimilar.length >= 10) break;
  }

  document.getElementById('popup-similar').innerHTML = uniqueSimilar.map(v => `
    <div class="similar-card" onclick="openPopup(${v.id})">
      ${v.poster_path
        ? `<img src="${posterPath}${v.poster_path}" class="similar-poster" alt="${v.title}">`
        : `<div class="similar-poster-placeholder">🎬</div>`
      }
      <span class="similar-title">${v.title}</span>
      <span class="similar-year">${v.release_date?.slice(0, 4) || 'N/A'}</span>
    </div>
  `).join('');

  // ---------- 4. REPRODUCTOR DE VIDEO LOCAL (.MP4) ----------
  const trailerContainer = document.getElementById("popup-trailer");

  if (localVideos[id]) {
    trailerContainer.innerHTML = `
      <video
        src="${localVideos[id]}"
        controls
        autoplay
        playsinline
        style="width:100%; height:100%; min-height:380px; border-radius:8px; background:#000; object-fit:cover; display:block;">
        Tu navegador no soporta la reproducción de video HTML5.
      </video>
    `;
  } else {
    trailerContainer.innerHTML = `
      <div style="height:380px; display:flex; align-items:center; justify-content:center; background:#111; color:#aaa; border-radius:8px; text-align:center; padding:16px;">
        Video local (.mp4) no agregado aún para esta película.<br>ID: ${id}
      </div>
    `;
  }

  // ---------- 5. BANNER INFERIOR ----------
  document.getElementById('popup-bottom-bg').src = `${imagePath}${movie.backdrop_path}`;
  document.getElementById('popup-bottom-content').innerHTML = `
    <p class="bottom-releasing">Estreno el</p>
    <p class="bottom-date">${movie.release_date
      ? new Date(movie.release_date).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
      : 'Próximamente'}</p>
    <p class="bottom-tagline">En cines de todo el mundo</p>
  `;
};

window.openPopup = openPopup;