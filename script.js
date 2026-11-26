/* ============ DATOS DE JUEGOS ============ */
const games = [
  { id: "neon-racer",      title: "Neon Racer",        genre: "Acción",    emoji: "🏎️", rating: "4.9", description: "Carreras nocturnas a toda velocidad por ciudades futuristas.",       year: "2026", platforms: "PC · Consola",   players: "120 mil", from: "#5b21b6", to: "#0ea5e9" },
  { id: "ciudad-sombras",  title: "Ciudad de Sombras", genre: "Acción",    emoji: "🌆", rating: "4.6", description: "Enfréntate a enemigos en un mundo urbano lleno de secretos.",         year: "2025", platforms: "PC · Móvil",     players: "84 mil",  from: "#7f1d1d", to: "#f97316" },
  { id: "bosque-magico",   title: "Bosque Mágico",     genre: "Aventura",  emoji: "🌲", rating: "4.8", description: "Explora un bosque encantado y descubre criaturas fantásticas.",      year: "2026", platforms: "PC · Consola",   players: "63 mil",  from: "#14532d", to: "#22c55e" },
  { id: "isla-perdida",    title: "Isla Perdida",      genre: "Aventura",  emoji: "🏝️", rating: "4.5", description: "Sobrevive, construye tu refugio y explora una isla misteriosa.",      year: "2024", platforms: "PC · Móvil",     players: "97 mil",  from: "#0e7490", to: "#facc15" },
  { id: "cubos-cristal",   title: "Cubos de Cristal",  genre: "Puzzle",    emoji: "💎", rating: "4.7", description: "Combina piezas, resuelve rompecabezas y alcanza la puntuación ideal.", year: "2025", platforms: "Móvil · PC",     players: "150 mil", from: "#4338ca", to: "#22d3ee" },
  { id: "laberinto",       title: "Laberinto Lógico",  genre: "Puzzle",    emoji: "🧩", rating: "4.4", description: "Cientos de niveles que pondrán a prueba tu ingenio y paciencia.",     year: "2026", platforms: "Móvil",          players: "210 mil", from: "#831843", to: "#a855f7" },
  { id: "imperio-galactico", title: "Imperio Galáctico", genre: "Estrategia", emoji: "🚀", rating: "4.9", description: "Construye una flota, conquista planetas y domina la galaxia.",        year: "2025", platforms: "PC · Consola",   players: "76 mil",  from: "#1e1b4b", to: "#6366f1" },
  { id: "reino-piedra",    title: "Reino de Piedra",   genre: "Estrategia", emoji: "🏰", rating: "4.3", description: "Gestiona recursos y defiende tu castillo de ejércitos enemigos.",     year: "2024", platforms: "PC · Móvil",     players: "48 mil",  from: "#44403c", to: "#0d9488" },
  { id: "copa-mundial",    title: "Copa Mundial",      genre: "Deportes",  emoji: "⚽", rating: "4.7", description: "Dirige a tu equipo hacia la gloria en el torneo más emocionante.",   year: "2026", platforms: "Consola · PC",   players: "180 mil", from: "#065f46", to: "#84cc16" },
  { id: "cancha-street",   title: "Cancha Street",     genre: "Deportes",  emoji: "🏀", rating: "4.2", description: "Partidos rápidos de baloncesto callejero con tus amigos.",          year: "2025", platforms: "Móvil · Consola", players: "55 mil",  from: "#9a3412", to: "#f59e0b" },
  { id: "arcade-clasico",  title: "Arcade Clásico",    genre: "Retro",     emoji: "👾", rating: "4.6", description: "Revive la época dorada de los videojuegos con estilo pixelado.",      year: "2024", platforms: "PC · Móvil",     players: "92 mil",  from: "#4c1d95", to: "#db2777" },
  { id: "pixel-quest",     title: "Pixel Quest",       genre: "Retro",     emoji: "🕹️", rating: "4.5", description: "Una aventura pixel art llena de enemigos, tesoros y nostalgia.",     year: "2026", platforms: "Móvil · PC",     players: "71 mil",  from: "#164e63", to: "#f43f5e" }
];

const genres = ["Todos", "Acción", "Aventura", "Puzzle", "Estrategia", "Deportes", "Retro"];

/* ============ ELEMENTOS ============ */
const grid = document.getElementById("gamesGrid");
const filtersEl = document.getElementById("filters");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const dialog = document.getElementById("gameDialog");
const toastEl = document.getElementById("toast");

let activeGenre = "Todos";
let toastTimer;

/* ============ UTILIDADES ============ */
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

/* ============ FILTROS Y CATÁLOGO ============ */
function renderFilters() {
  filtersEl.innerHTML = genres.map((genre) => `
    <button class="filter-btn${genre === activeGenre ? " active" : ""}" type="button" data-genre="${genre}" aria-pressed="${genre === activeGenre}">${genre}</button>
  `).join("");
}

function renderGames() {
  const query = searchInput.value.trim().toLowerCase();
  const results = games.filter((game) => {
    const matchesGenre = activeGenre === "Todos" || game.genre === activeGenre;
    const matchesSearch = [game.title, game.description, game.genre]
      .join(" ").toLowerCase().includes(query);
    return matchesGenre && matchesSearch;
  });

  grid.innerHTML = results.map((game) => `
    <article class="game-card" style="--from:${game.from}; --to:${game.to}">
      <div class="game-cover">
        <span class="game-emoji" aria-hidden="true">${game.emoji}</span>
        <span class="game-genre">${game.genre}</span>
      </div>
      <div class="game-body">
        <div class="game-title-row">
          <h3>${game.title}</h3>
          <span class="rating" aria-label="Valoración ${game.rating} de 5">★ ${game.rating}</span>
        </div>
        <p>${game.description}</p>
        <button class="card-btn" type="button" data-id="${game.id}">Ver detalles <span aria-hidden="true">→</span></button>
      </div>
    </article>
  `).join("");

  emptyState.hidden = results.length > 0;
}

filtersEl.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  activeGenre = button.dataset.genre;
  renderFilters();
  renderGames();
});

searchInput.addEventListener("input", renderGames);

/* ============ VENTANA DE DETALLES ============ */
function openDialog(game) {
  const cover = document.getElementById("dialogCover");
  cover.textContent = game.emoji;
  cover.style.setProperty("--from", game.from);
  cover.style.setProperty("--to", game.to);
  document.getElementById("dialogGenre").textContent = game.genre;
  document.getElementById("dialogRating").textContent = `★ ${game.rating}`;
  document.getElementById("dialogTitle").textContent = game.title;
  document.getElementById("dialogDescription").textContent = game.description;
  document.getElementById("dialogYear").textContent = game.year;
  document.getElementById("dialogPlatforms").textContent = game.platforms;
  document.getElementById("dialogPlayers").textContent = game.players;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".card-btn");
  if (!button) return;
  const game = games.find((item) => item.id === button.dataset.id);
  if (game) openDialog(game);
});

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.getElementById("playDemo").addEventListener("click", () => {
  dialog.close();
  document.getElementById("reflejos").scrollIntoView({ behavior: "smooth", block: "start" });
  showToast("Demo lista. ¡Pon a prueba tus reflejos!");
});

/* ============ MENÚ MÓVIL ============ */
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

siteNav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  }
});

/* ============ MINIJUEGO DE REFLEJOS ============ */
const cells = Array.from(document.querySelectorAll(".reflex-cell"));
const timeValue = document.getElementById("timeValue");
const scoreValue = document.getElementById("scoreValue");
const bestScoreEl = document.getElementById("bestScore");
const startButton = document.getElementById("startReflex");
const reflexMessage = document.getElementById("reflexMessage");

let playing = false;
let score = 0;
let timeLeft = 20;
let targetIndex = -1;
let timer = null;
let best = 0;

try {
  best = Number(localStorage.getItem("nexus-arcade-best")) || 0;
} catch (error) {
  best = 0;
}
bestScoreEl.textContent = best;

function spawnStar() {
  cells.forEach((cell) => {
    cell.classList.remove("active", "hit");
    cell.textContent = "";
  });
  targetIndex = Math.floor(Math.random() * cells.length);
  cells[targetIndex].classList.add("active");
  cells[targetIndex].textContent = "⭐";
}

function updateHud() {
  timeValue.textContent = timeLeft;
  scoreValue.textContent = score;
}

function endGame() {
  clearInterval(timer);
  timer = null;
  playing = false;
  cells.forEach((cell) => {
    cell.classList.remove("active", "hit");
    cell.textContent = "";
  });
  targetIndex = -1;
  startButton.disabled = false;
  startButton.textContent = "Jugar de nuevo";

  if (score > best) {
    best = score;
    bestScoreEl.textContent = best;
    try { localStorage.setItem("nexus-arcade-best", String(best)); } catch (error) { /* almacenamiento no disponible */ }
    reflexMessage.textContent = `¡Nuevo récord! Terminaste con ${score} puntos.`;
    showToast("🏅 ¡Nuevo récord!");
  } else {
    reflexMessage.textContent = `Tiempo terminado. Puntuación: ${score} puntos.`;
  }
}

function startGame() {
  if (playing) return;
  playing = true;
  score = 0;
  timeLeft = 20;
  updateHud();
  startButton.disabled = true;
  startButton.textContent = "En juego...";
  reflexMessage.textContent = "¡Atrapa la estrella!";
  spawnStar();
  timer = setInterval(() => {
    timeLeft -= 1;
    updateHud();
    if (timeLeft <= 0) endGame();
  }, 1000);
}

startButton.addEventListener("click", startGame);

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (!playing) return;
    if (index === targetIndex) {
      score += 1;
      cell.classList.add("hit");
      setTimeout(() => cell.classList.remove("hit"), 150);
      spawnStar();
    } else {
      score = Math.max(0, score - 1);
    }
    updateHud();
  });
});

/* ============ SUSCRIPCIÓN ============ */
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMsg = document.getElementById("newsletterMsg");

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("newsletterEmail");
  if (!email.checkValidity()) {
    newsletterMsg.textContent = "Introduce un correo válido.";
    email.focus();
    return;
  }
  newsletterMsg.textContent = "¡Listo! Te avisaremos de todas las novedades.";
  showToast("Suscripción completada 🎉");
  newsletterForm.reset();
});

/* ============ INICIALIZACIÓN ============ */
renderFilters();
renderGames();
