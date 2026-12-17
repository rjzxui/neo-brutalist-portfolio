(function () {
  "use strict";
  const { D, icon, esc, qs, qsa, RM, toast, makeDialog } = window.UI;
  const certs = D.certifications;
  const COLORS = { lime: "#c6f24e", pink: "#ff7f9e", purple: "#7b4df5" };

  const CATS = [
    ["All", "award"],
    ["Web Development", "globe"],
    ["Frontend", "code"],
    ["Backend", "server"],
    ["Database", "db"],
    ["Tools & Platforms", "wrench"],
  ];

  /* state */
  const state = { cat: "All", tag: null, sort: "new" };
  let saved = new Set();
  try {
    saved = new Set(JSON.parse(localStorage.getItem("saved-certs") || "[]"));
  } catch (_) {}
  const persist = () => {
    try {
      localStorage.setItem("saved-certs", JSON.stringify([...saved]));
    } catch (_) {}
  };

  const fmt = (d) => {
    const [y, m] = d.split("-");
    return new Date(+y, +m - 1, 1).toLocaleString("en", { month: "short", year: "numeric" });
  };

  /* static icon slots */
  qsa("[data-i]").forEach((el) => (el.innerHTML = icon(el.dataset.i)));
  qs("[data-spark]").innerHTML = icon("spark");
  qs("[data-award]").innerHTML = icon("award");
  qs("[data-quote]").outerHTML = icon("quote", "q");
  qs("[data-filter-icon]").innerHTML = icon("filter");

  /* ---------- stats ---------- */
  const years = certs.map((c) => +c.date.slice(0, 4));
  const allTags = [...new Set(certs.flatMap((c) => c.tags))];
  const stats = {
    "st-certs": certs.length,
    "st-years": Math.max(...years) - Math.min(...years) + 1,
    "st-skills": allTags.length,
    "st-cats": new Set(certs.map((c) => c.category)).size,
  };
  const animateStats = () => {
    Object.entries(stats).forEach(([id, target]) => {
      const el = qs("#" + id);
      if (RM) return (el.textContent = target);
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 900);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) {
        animateStats();
        io.disconnect();
      }
    });
    io.observe(qs(".stats"));
  } else animateStats();

  /* ---------- certificate thumbnail ---------- */
  function thumb(c) {
    const col = COLORS[c.color] || COLORS.lime;
    return `<svg viewBox="0 0 160 112" role="img" aria-label="Certificate preview">
      <rect x="2" y="2" width="156" height="108" fill="#fff" stroke="#000" stroke-width="3"/>
      <rect x="10" y="10" width="140" height="92" fill="none" stroke="${col}" stroke-width="3"/>
      <rect x="22" y="20" width="50" height="6" fill="#000"/>
      <rect x="22" y="32" width="86" height="4" fill="#bbb"/>
      <rect x="22" y="42" width="116" height="4" fill="#bbb"/>
      <rect x="22" y="52" width="100" height="4" fill="#bbb"/>
      <circle cx="128" cy="30" r="10" fill="${col}" stroke="#000" stroke-width="2.5"/>
      <path d="M22 88c8-10 14 6 22-4s12 4 20-2" fill="none" stroke="#000" stroke-width="2.5"/>
      <rect x="96" y="82" width="42" height="3" fill="#000"/>
    </svg>`;
  }

  /* ---------- sidebar ---------- */
  function renderSide() {
    const count = (cat) => (cat === "All" ? certs.length : certs.filter((c) => c.category === cat).length);
    const cats = CATS.map(
      ([name, ic]) =>
        `<button type="button" data-cat="${esc(name)}" aria-pressed="${state.cat === name}"><span>${icon(ic)}${name === "All" ? "All Certifications" : esc(name)}</span><span class="count">${count(name)}</span></button>`
    ).join("");
    const savedBtn = `<button type="button" data-cat="__saved" aria-pressed="${state.cat === "__saved"}"><span>${icon("bookmark")}Saved</span><span class="count">${saved.size}</span></button>`;
    qs("#cat-list").innerHTML = cats + savedBtn;
    qs("#skill-tags").innerHTML = allTags
      .map((t) => `<button type="button" data-tag="${esc(t)}" aria-pressed="${state.tag === t}">${esc(t)}</button>`)
      .join("");
  }

  /* ---------- list ---------- */
  function visible() {
    let list = certs.filter((c) => {
      if (state.cat === "__saved") return saved.has(c.id);
      return state.cat === "All" || c.category === state.cat;
    });
    if (state.tag) list = list.filter((c) => c.tags.includes(state.tag));
    const s = {
      new: (a, b) => b.date.localeCompare(a.date),
      old: (a, b) => a.date.localeCompare(b.date),
      az: (a, b) => a.title.localeCompare(b.title),
    }[state.sort];
    return list.sort(s);
  }

  const newest = [...certs].sort((a, b) => b.date.localeCompare(a.date))[0]?.id;

  function renderList() {
    const list = visible();
    qs("#result-count").textContent = list.length;
    const grid = qs("#cert-grid");
    if (!list.length) {
      grid.innerHTML = `<div class="empty"><h3>Nothing here yet</h3><p>${
        state.cat === "__saved" ? "You haven't saved any certifications." : "No certifications match these filters."
      }</p><button class="btn lime" type="button" data-reset>Reset filters</button></div>`;
      return;
    }
    grid.innerHTML = list
      .map(
        (c, i) => `
      <article class="cert-card c-${c.color}" style="--d:${Math.min(i, 8) * 0.05}s" data-id="${c.id}">
        <button class="bookmark" type="button" data-save="${c.id}" aria-pressed="${saved.has(c.id)}" aria-label="${saved.has(c.id) ? "Remove" : "Save"} ${esc(c.title)}">${icon("bookmark")}</button>
        <div class="cert-thumb">${c.id === newest ? '<span class="new-flag">NEW</span>' : ""}${thumb(c)}</div>
        <div class="cert-info" data-open="${c.id}" role="button" tabindex="0" aria-label="Open details for ${esc(c.title)}">
          <span class="issuer">${esc(c.issuer)}</span>
          <h3>${esc(c.title)}</h3>
          <span class="date">${icon("calendar")}${fmt(c.date)}</span>
          <p>${esc(c.description)}</p>
          <div class="tags">${c.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        </div>
      </article>`
      )
      .join("");
  }

  function refresh() {
    renderSide();
    renderList();
  }

  /* ---------- details dialog ---------- */
  function openCert(id) {
    const c = certs.find((x) => x.id === id);
    if (!c) return;
    const isSaved = saved.has(c.id);
    const dlg = makeDialog(
      `<div class="modal-art" style="aspect-ratio:auto;background:#000;padding:18px 22%">${thumb(c)}</div>
       <div class="meta-line">${esc(c.issuer)} &middot; ${fmt(c.date)} &middot; ${esc(c.category)}</div>
       <h3>${esc(c.title)}</h3>
       <p>${esc(c.description)}</p>
       <div class="tags">${c.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
       <div class="modal-actions">
         ${c.url ? `<a class="btn lime" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">Verify credential ${icon("upright")}</a>` : ""}
         <button class="btn" type="button" data-save-modal aria-pressed="${isSaved}">${icon("bookmark")}<span>${isSaved ? "Saved" : "Save"}</span></button>
       </div>`,
      c.color === "purple" ? "purple" : c.color === "pink" ? "pink" : "",
      "Certification"
    );
    qs("[data-save-modal]", dlg).addEventListener("click", (e) => {
      const on = toggleSave(c.id);
      const b = e.currentTarget;
      b.setAttribute("aria-pressed", on);
      qs("span", b).textContent = on ? "Saved" : "Save";
    });
  }

  function toggleSave(id) {
    const on = !saved.has(id);
    on ? saved.add(id) : saved.delete(id);
    persist();
    toast(on ? "Saved to bookmarks" : "Removed from bookmarks");
    refresh();
    return on;
  }

  /* ---------- events ---------- */
  qs("#cat-list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    state.cat = b.dataset.cat;
    refresh();
  });
  qs("#skill-tags").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tag]");
    if (!b) return;
    state.tag = state.tag === b.dataset.tag ? null : b.dataset.tag;
    refresh();
  });
  qs("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderList();
  });
  qs("#cert-grid").addEventListener("click", (e) => {
    if (e.target.closest("[data-reset]")) {
      state.cat = "All";
      state.tag = null;
      return refresh();
    }
    const s = e.target.closest("[data-save]");
    if (s) return toggleSave(s.dataset.save);
    const o = e.target.closest("[data-open]");
    if (o) openCert(o.dataset.open);
  });
  qs("#cert-grid").addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-open]")) {
      e.preventDefault();
      openCert(e.target.dataset.open);
    }
  });
  const toggle = qs("#filter-toggle");
  toggle.addEventListener("click", () => {
    const open = qs("#side").classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  /* ---------- learning journey chart ---------- */
  function renderChart() {
    const minY = Math.min(...years);
    const maxY = Math.max(new Date().getFullYear(), Math.max(...years));
    const ys = [];
    for (let y = minY; y <= maxY; y++) ys.push(y);
    const counts = ys.map((y) => years.filter((v) => v === y).length);
    const W = 960,
      H = 210,
      padX = 60,
      top = 40,
      base = 160;
    const maxC = Math.max(...counts, 1);
    const pts = ys.map((y, i) => [
      padX + (ys.length === 1 ? (W - 2 * padX) / 2 : (i * (W - 2 * padX)) / (ys.length - 1)),
      base - ((counts[i] / maxC) * (base - top) * 0.75 + 12),
    ]);
    // smooth path (Catmull-Rom -> Bezier)
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i],
        p1 = pts[i],
        p2 = pts[i + 1],
        p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
    }
    const area = `${d} L${pts[pts.length - 1][0]} ${base + 6} L${pts[0][0]} ${base + 6} Z`;
    const cols = [COLORS.pink, COLORS.lime, COLORS.pink, COLORS.purple, COLORS.lime];
    const last = ys.length - 1;
    const dots = pts
      .map(
        ([x, y], i) =>
          `<circle class="pt" cx="${x}" cy="${y}" r="${i === last ? 11 : 9}" fill="${cols[i % cols.length]}" stroke="#000" stroke-width="3" tabindex="0" role="button" aria-label="${ys[i]}: ${counts[i]} certification${counts[i] === 1 ? "" : "s"}" data-y="${ys[i]}"/>`
      )
      .join("");
    const labels = ys
      .map(
        (y, i) =>
          `<text x="${pts[i][0]}" y="${base + 30}" text-anchor="middle" font-family="Space Mono,monospace" font-weight="700" font-size="14">${y}</text>
           <text x="${pts[i][0]}" y="${base + 48}" text-anchor="middle" font-family="Space Mono,monospace" font-size="11" fill="#555">${i === last && maxY > Math.max(...years) ? "+ More to come" : counts[i] + (counts[i] === 1 ? " Cert" : " Certs")}</text>`
      )
      .join("");
    const lastPt = pts[last];
    qs("#chart").innerHTML = `
      <svg viewBox="0 0 ${W} ${H + 40}" role="group" aria-label="Certifications earned per year">
        <defs><linearGradient id="ar" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7b4df5" stop-opacity=".28"/><stop offset="1" stop-color="#7b4df5" stop-opacity="0"/></linearGradient></defs>
        <path d="${area}" fill="url(#ar)"/>
        <path id="line" d="${d}" fill="none" stroke="#9b7bdc" stroke-width="5" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${RM ? 0 : 1}"/>
        ${dots}${labels}
        <g transform="translate(${lastPt[0] - 6} ${lastPt[1] - 46})"><path d="M0 0v30" stroke="#000" stroke-width="3"/><path d="M0 0h22l-6 7 6 7H0Z" fill="#ff7f9e" stroke="#000" stroke-width="2.5"/></g>
      </svg>`;
    const tip = qs("#chart-tip");
    const show = (y) => {
      const list = certs.filter((c) => c.date.startsWith(y));
      tip.textContent = list.length
        ? `${y}: ${list.map((c) => c.title).join(" · ")}`
        : `${y}: no certifications yet, more to come.`;
    };
    qs("#chart").addEventListener("mouseover", (e) => e.target.dataset.y && show(e.target.dataset.y));
    qs("#chart").addEventListener("click", (e) => e.target.dataset.y && show(e.target.dataset.y));
    qs("#chart").addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.dataset.y) {
        e.preventDefault();
        show(e.target.dataset.y);
      }
    });
    if (!RM && "IntersectionObserver" in window) {
      const line = qs("#line");
      const io = new IntersectionObserver((en) => {
        if (en[0].isIntersecting) {
          line.style.transition = "stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)";
          line.style.strokeDashoffset = "0";
          io.disconnect();
        }
      }, { threshold: 0.4 });
      io.observe(qs("#chart"));
    } else qs("#line").style.strokeDashoffset = "0";
  }

  refresh();
  renderChart();

  // deep link from the home page: certifications.html?open=<id>
  const open = new URLSearchParams(location.search).get("open");
  if (open) setTimeout(() => openCert(open), 350);
})();
