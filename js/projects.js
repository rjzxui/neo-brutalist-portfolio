(function () {
  "use strict";
  const { D, icon, art, esc, qs, openProject } = window.UI;
  const list = D.projects;
  const cats = ["All", ...new Set(list.map((p) => p.category))];
  const params = new URLSearchParams(location.search);
  const state = { cat: "All", q: "", tag: params.get("tag") || "" };

  qs("[data-spark]").innerHTML = icon("spark");
  qs("[data-search-icon]").innerHTML = icon("search");
  qs("#hero-count").textContent = `${list.length} projects and counting.`;

  const filters = qs("#filters");
  const grid = qs("#grid");
  const tagBar = qs("#tag-bar");

  function renderFilters() {
    filters.innerHTML = cats
      .map((c) => `<button class="filter" type="button" data-cat="${esc(c)}" aria-pressed="${state.cat === c}">${esc(c)}</button>`)
      .join("");
  }

  function render() {
    const q = state.q.trim().toLowerCase();
    const items = list.filter((p) => {
      if (state.cat !== "All" && p.category !== state.cat) return false;
      if (state.tag && !p.tags.some((t) => t.toLowerCase() === state.tag.toLowerCase())) return false;
      if (!q) return true;
      return [p.title, p.summary, p.category, ...p.tags].join(" ").toLowerCase().includes(q);
    });
    tagBar.hidden = !state.tag;
    if (state.tag) qs(".chip", tagBar).textContent = "Tech: " + state.tag;
    if (!items.length) {
      grid.innerHTML = `<div class="empty"><h3>No projects found</h3><p>Nothing matches these filters yet.</p><button class="btn lime" type="button" data-reset>Reset filters</button></div>`;
      return;
    }
    grid.innerHTML = items
      .map(
        (p, i) => `
        <button class="project-card" type="button" data-id="${p.id}" style="--d:${Math.min(i, 8) * 0.05}s" aria-label="Open ${esc(p.title)} details">
          <div class="slide-art ${p.color}"><div class="art-frame">${art(p.art)}</div></div>
          <div class="body">
            <span class="meta-line" style="margin:0">${esc(p.category)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <div class="tags">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
            <span class="more">View details ${icon("upright")}</span>
          </div>
        </button>`
      )
      .join("");
  }

  filters.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    state.cat = b.dataset.cat;
    renderFilters();
    render();
  });
  qs("#q").addEventListener("input", (e) => {
    state.q = e.target.value;
    render();
  });
  const clearTag = () => {
    state.tag = "";
    history.replaceState(null, "", location.pathname);
    render();
  };
  qs("#clear-tag").addEventListener("click", clearTag);
  grid.addEventListener("click", (e) => {
    if (e.target.closest("[data-reset]")) {
      state.cat = "All";
      state.q = "";
      qs("#q").value = "";
      renderFilters();
      return clearTag();
    }
    const c = e.target.closest("[data-id]");
    if (c) openProject(c.dataset.id);
  });

  renderFilters();
  render();
})();
