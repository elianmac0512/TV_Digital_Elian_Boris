// ================= CONFIGURACIÓN DE LA API DE TMDB =================
const API_KEY = "8b6e9b0f80c1340d69cab7c761dadf27";
const BASE_URL = "https://api.themoviedb.org/3";
const imagePath = "https://image.tmdb.org/t/p/original";
const posterPath = "https://image.tmdb.org/t/p/w500";

// ================= BANNER PRINCIPAL (HERO) =================
// Ahora lee las películas fijas desde js/datos.js (RENVEX_DATA)
let res = RENVEX_DATA.trending || [];
let currentIndex = 0;

const heroBg = document.getElementById("hero-bg");
let dotContainer = document.getElementById('hero-dots');

heroBg.style.opacity = "0";

// Función para actualizar la película visible en el banner principal
const showHeroMovie = () => {
    const movie = res[currentIndex];
    if (!movie) return;

    heroBg.style.opacity = "0";

    setTimeout(() => {
        heroBg.style.backgroundImage = `url(${imagePath}${movie.backdrop_path})`;
        heroBg.style.opacity = "1";

        document.getElementById("hero-title").innerText = movie.title;
        document.getElementById("hero-meta").innerText =
            `${movie.release_date?.slice(0, 4) || 'N/A'} | ${(movie.original_language || '').toUpperCase()} | ⭐ ${movie.vote_average.toFixed(1)}`;
        document.getElementById("hero-desc").innerText = movie.overview || "Sinopsis no disponible.";
    }, 300);

    dotContainer.querySelectorAll(".hero-dot").forEach((v, i) => {
        v.classList.toggle("active", i === currentIndex);
    });
};

// Flecha izquierda (anterior)
document.getElementById("hero-prev").addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) currentIndex = res.length - 1;
    showHeroMovie();
});

// Flecha derecha (siguiente)
document.getElementById("hero-next").addEventListener("click", () => {
    currentIndex++;
    if (currentIndex > res.length - 1) currentIndex = 0;
    showHeroMovie();
});

// Cambio automático de diapositiva cada 5 segundos (5000 ms)
setInterval(() => {
    if (res.length === 0) return;
    currentIndex++;
    if (currentIndex > res.length - 1) currentIndex = 0;
    showHeroMovie();
}, 5000);

// Crear los puntos indicadores del banner con los datos fijos
res.forEach((v, i) => {
    let dotBtn = document.createElement('button');
    dotBtn.className = 'hero-dot';
    if (i === currentIndex) dotBtn.classList.add("active");

    dotContainer.appendChild(dotBtn);
    dotBtn.addEventListener("click", () => {
        currentIndex = i;
        showHeroMovie();
    });
});
showHeroMovie();

// Botón "Ver ahora" del banner: abre el popup donde se reproduce el video
document.querySelector(".btn-watch").addEventListener("click", () => {
    if (res[currentIndex]) {
        openPopup(res[currentIndex].id);
    }
});

// Botón "Más información" del banner: abre el popup
document.querySelector(".btn-info").addEventListener("click", () => {
    if (res[currentIndex]) {
        openPopup(res[currentIndex].id);
    }
});

// ================= PELÍCULAS POPULARES =================
let movie = RENVEX_DATA.popular || [];
let popularMovies = document.getElementById("popular-movies");

movie.forEach((v) => {
    popularMovies.innerHTML += `
    <div class="movie-card" onclick="openPopup(${v.id})">
        <div class="movie-poster-wrap">
            <img src="${posterPath}${v.poster_path}" alt="${v.title}" class="movie-poster">
            <span class="movie-badge movie-badge--rating">⭐ ${v.vote_average.toFixed(1)}</span>
        </div>
        <h3 class="movie-card-title">${v.title}</h3>
        <p class="movie-card-year">${v.release_date?.slice(0, 4) || 'N/A'}</p>
    </div>`;
});

// ================= NUEVOS LANZAMIENTOS =================
let NewReleases = RENVEX_DATA.nowPlaying || [];
let newReleases = document.getElementById("new-releases");

NewReleases.forEach((v) => {
    newReleases.innerHTML += `
    <div class="movie-card" onclick="openPopup(${v.id})">
        <div class="movie-poster-wrap">
            <img src="${posterPath}${v.poster_path}" alt="${v.title}" class="movie-poster">
            <span class="movie-badge movie-badge--rating">⭐ ${v.vote_average.toFixed(1)}</span>
        </div>
        <h3 class="movie-card-title">${v.title}</h3>
        <p class="movie-card-year">${v.release_date?.slice(0, 4) || 'N/A'}</p>
    </div>`;
});

// ================= MEJOR VALORADAS =================
let newtopRated = RENVEX_DATA.topRated || [];
let newTopRated = document.getElementById("top-rated");

newtopRated.forEach((v) => {
    newTopRated.innerHTML += `
    <div class="movie-card" onclick="openPopup(${v.id})">
        <div class="movie-poster-wrap">
            <img src="${posterPath}${v.poster_path}" alt="${v.title}" class="movie-poster">
            <span class="movie-badge movie-badge--rating">⭐ ${v.vote_average.toFixed(1)}</span>
        </div>
        <h3 class="movie-card-title">${v.title}</h3>
        <p class="movie-card-year">${v.release_date?.slice(0, 4) || 'N/A'}</p>
    </div>`;
});

// ================= GÉNEROS =================
let finalGenres = RENVEX_DATA.genres || [];
let genreTags = document.getElementById("genre-tags");

finalGenres.forEach(val => {
    genreTags.innerHTML += `
        <button class="genre-tag">${val.name}</button>`;
});

// ================= MENÚ HAMBURGUESA (MÓVIL) =================
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('.nav');

hamburger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav--open');
    hamburger.classList.toggle('hamburger--open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
});