// ================= CONFIGURACIÓN DE IMÁGENES =================
const imagePath = "https://image.tmdb.org/t/p/original";
const posterPath = "https://image.tmdb.org/t/p/w500";

// ================= OBTENER CATÁLOGO ÚNICO DESDE RENVEX_DATA =================
const getAllUniqueMovies = () => {
  if (typeof RENVEX_DATA === "undefined") return [];
  const combined = [
    ...(RENVEX_DATA.trending || []),
    ...(RENVEX_DATA.popular || []),
    ...(RENVEX_DATA.nowPlaying || []),
    ...(RENVEX_DATA.topRated || [])
  ];

  const unique = [];
  const seen = new Set();

  for (const m of combined) {
    if (!seen.has(Number(m.id))) {
      seen.add(Number(m.id));
      unique.push(m);
    }
  }
  return unique;
};

const allMovies = getAllUniqueMovies();

// ================= RENDERIZAR TARJETAS DE PELÍCULAS =================
const moviesGrid = document.getElementById("movies-grid") || document.getElementById("popular-movies");

const renderMovies = (list) => {
  if (!moviesGrid) return;

  if (list.length === 0) {
    moviesGrid.innerHTML = `<p style="color:#aaa; padding:20px;">No se encontraron películas.</p>`;
    return;
  }

  moviesGrid.innerHTML = list.map((v) => `
    <div class="movie-card" onclick="openPopup(${v.id})">
      <div class="movie-poster-wrap">
        <img src="${posterPath}${v.poster_path}" alt="${v.title}" class="movie-poster">
        <span class="movie-badge movie-badge--rating">⭐ ${v.vote_average.toFixed(1)}</span>
      </div>
      <h3 class="movie-card-title">${v.title}</h3>
      <p class="movie-card-year">${v.release_date?.slice(0, 4) || 'N/A'}</p>
    </div>
  `).join("");
};

// Cargar todas las películas al abrir Movies.html
renderMovies(allMovies);

// ================= BUSCADOR (SI EXISTE EN MOVIES.HTML) =================
const searchInput = document.getElementById("search-input");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    const filtered = allMovies.filter(m =>
      (m.title || "").toLowerCase().includes(query) ||
      (m.original_title || "").toLowerCase().includes(query)
    );
    renderMovies(filtered);
  });
}

// ================= FILTRO POR GÉNEROS (SI EXISTE EN MOVIES.HTML) =================
const genreTags = document.getElementById("genre-tags");
if (genreTags && typeof RENVEX_DATA !== "undefined" && RENVEX_DATA.genres) {
  genreTags.innerHTML = `<button class="genre-tag active" data-id="all">Todos</button>` +
    RENVEX_DATA.genres.map(g =>
      `<button class="genre-tag" data-id="${g.id}">${g.name}</button>`
    ).join("");

  genreTags.querySelectorAll(".genre-tag").forEach(btn => {
    btn.addEventListener("click", () => {
      genreTags.querySelectorAll(".genre-tag").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const gid = btn.dataset.id;
      if (gid === "all") {
        renderMovies(allMovies);
      } else {
        const filtered = allMovies.filter(m => (m.genre_ids || []).includes(Number(gid)));
        renderMovies(filtered);
      }
    });
  });
}

// ================= MENÚ HAMBURGUESA (MÓVIL) =================
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('.nav');

if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav--open');
    hamburger.classList.toggle('hamburger--open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });
}