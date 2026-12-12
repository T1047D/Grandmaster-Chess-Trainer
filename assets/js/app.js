
const state = {
  games: [],
  filtered: [],
  gm: "all",
  query: "",
  result: "all",
  page: 1,
  pageSize: 40
};

const $ = s => document.querySelector(s);

const fmt = n => new Intl.NumberFormat().format(n);

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

async function fetchJSON(url, label) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`${label} failed: HTTP ${response.status}`);
  }

  return response.json();
}

async function boot() {
  try {
    const [manifest, games] = await Promise.all([
      fetchJSON("./data/manifest.json", "Manifest"),
      fetchJSON("./data/indexes/games.json", "Game index")
    ]);

    state.games = games;
    state.filtered = games;

    $("#total-games").textContent = fmt(manifest.totalGames);
    $("#gm-count").textContent = manifest.grandmasters.length;
    $("#source-count").textContent = manifest.grandmasters.length;

    $("#gm-grid").innerHTML = manifest.grandmasters.map((g, i) => `
      <button class="gm-card" data-gm="${esc(g.slug)}">
        <span class="gm-avatar">${["♔", "♕", "♖", "♘", "♗"][i]}</span>
        <span class="gm-name">${esc(g.name)}</span>
        <span class="gm-games">${fmt(g.games)} games</span>
        <span class="gm-arrow">↗</span>
      </button>
    `).join("");

    $("#gm-grid").querySelectorAll("[data-gm]").forEach(b => {
      b.addEventListener("click", () => {
        state.gm = b.dataset.gm;
        $("#gm-filter").value = state.gm;
        state.page = 1;
        showPage("library");
        applyFilters();
      });
    });

    // Removed five stat updates that referenced missing HTML elements.

    $("#loading").classList.add("hidden");
    $("#app").classList.remove("hidden");

    renderGames();

  } catch (e) {
    console.error("Game library startup error:", e);

    const loading = $("#loading");

    if (loading) {
      loading.innerHTML = `
        <div class="error-card">
          <b>Could not load the game library.</b>
          <p>Check that the JSON files exist and are accessible through GitHub Pages.</p>
          <code>${esc(e.message)}</code>
        </div>
      `;
    }
  }
}

function showPage(page) {
  document.querySelectorAll(".page").forEach(p => {
    p.classList.toggle("active", p.id === `page-${page}`);
  });

  document.querySelectorAll("[data-page]").forEach(b => {
    b.classList.toggle("active", b.dataset.page === page);
  });

  $("#page-title").textContent =
    page === "dashboard" ? "Dashboard" :
    page === "library" ? "Game Library" :
    "About this project";

  if (page === "library") renderGames();
}

function applyFilters() {
  state.query = $("#search-games").value.trim().toLowerCase();
  state.result = $("#result-filter").value;

  state.filtered = state.games.filter(g =>
    (state.gm === "all" || g.source.toLowerCase().startsWith(state.gm)) &&
    (state.result === "all" || g.result === state.result) &&
    (
      !state.query ||
      [
        g.white, g.black, g.event, g.opening,
        g.eco, g.site, g.date, g.gm
      ].join(" ").toLowerCase().includes(state.query)
    )
  );

  state.page = 1;
  renderGames();
}

function renderGames() {
  const start = (state.page - 1) * state.pageSize;
  const rows = state.filtered.slice(start, start + state.pageSize);

  $("#games-count").textContent = `${fmt(state.filtered.length)} games`;

  $("#games-table").innerHTML = rows.length
    ? rows.map(g => `
      <button class="game-row" data-id="${esc(g.id)}">
        <span class="game-players">
          <b>${esc(g.white)}</b>
          <small>vs</small>
          <b>${esc(g.black)}</b>
        </span>
        <span class="game-opening">${esc(g.opening || g.eco || "Opening not tagged")}</span>
        <span class="game-result ${
          g.result === "1-0" ? "white-win" :
          g.result === "0-1" ? "black-win" : "draw"
        }">${esc(g.result)}</span>
        <span class="game-date">${esc(g.date || "Date unknown")}</span>
        <span class="game-gm">${esc(g.gm)}</span>
      </button>
    `).join("")
    : `<div class="empty">No games match these filters.</div>`;

  $("#games-table").querySelectorAll("[data-id]").forEach(b => {
    b.addEventListener("click", () => openGame(b.dataset.id));
  });

  const pages = Math.max(
    1,
    Math.ceil(state.filtered.length / state.pageSize)
  );

  $("#page-indicator").textContent = `Page ${state.page} of ${pages}`;

  $("#prev-page").disabled = state.page <= 1;
  $("#next-page").disabled = state.page >= pages;
}

async function openGame(id) {
  const g = state.games.find(x => x.id === id);

  if (!g) return;

  try {
    const response = await fetch(
      `./data/pgn/${encodeURIComponent(g.source)}`
    );

    if (!response.ok) {
      throw new Error(`PGN request failed: HTTP ${response.status}`);
    }

    const raw = await response.text();
    const pgn = raw.slice(g.offset, g.offset + g.length).trim();

    $("#game-modal-title").textContent =
      `${g.white} vs ${g.black}`;

    $("#game-modal-subtitle").textContent =
      [g.gm, g.event, g.date, g.result]
        .filter(Boolean)
        .join(" · ");

    $("#game-pgn").textContent = pgn;
    $("#game-modal").classList.remove("hidden");

  } catch (e) {
    console.error("Could not load PGN:", e);
    alert("Could not load this PGN game. Check the browser console for details.");
  }
}

// Navigation
document.querySelectorAll("[data-page]").forEach(b => {
  b.addEventListener("click", () => showPage(b.dataset.page));
});

// Search
$("#search-games").addEventListener("input", applyFilters);

// Result filter
$("#result-filter").addEventListener("change", applyFilters);

// Grandmaster filter
$("#gm-filter").addEventListener("change", () => {
  state.gm = $("#gm-filter").value;
  applyFilters();
});

// Pagination
$("#prev-page").addEventListener("click", () => {
  if (state.page > 1) {
    state.page--;
    renderGames();
  }
});

$("#next-page").addEventListener("click", () => {
  const pages = Math.max(
    1,
    Math.ceil(state.filtered.length / state.pageSize)
  );

  if (state.page < pages) {
    state.page++;
    renderGames();
  }
});

// Modal
$("#close-modal").addEventListener("click", () => {
  $("#game-modal").classList.add("hidden");
});

$("#game-modal").addEventListener("click", e => {
  if (e.target.id === "game-modal") {
    $("#game-modal").classList.add("hidden");
  }
});

// Copy PGN
$("#copy-pgn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("#game-pgn").textContent);
    $("#copy-pgn").textContent = "Copied";

    setTimeout(() => {
      $("#copy-pgn").textContent = "Copy PGN";
    }, 1200);

  } catch (e) {
    $("#copy-pgn").textContent = "Select text to copy";
  }
});

// Theme
$("#theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("light");

  localStorage.setItem(
    "gct-theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
});

if (localStorage.getItem("gct-theme") === "light") {
  document.body.classList.add("light");
}

// Start application
boot();
