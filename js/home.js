(function () {
  "use strict";
  const { D, icon, art, heroArt, socials, esc, qs, qsa, RM, openProject } = window.UI;
  const P = D.person;

  /* static bindings */
  qs("[data-first]").textContent = P.first;
  qs("[data-tagline]").textContent = P.tagline;
  qs("[data-socials]").innerHTML = socials();
  qs("[data-hero-art]").innerHTML = heroArt();
  qs("[data-prev]").innerHTML = icon("chevL");
  qs("[data-next]").innerHTML = icon("chevR");

  /* hero code card: typed snippet */
  (function typeCode() {
    const el = qs("#code-typed");
    const lines = [
      [["c", "> "], ["k", "const"], ["", " developer = {"]],
      [["", "  "], ["k", "code"], ["", ": "], ["s", "'TypeScript'"], ["", ","]],
      [["", "  "], ["k", "build"], ["", ": "], ["s", "'React'"], ["", ","]],
      [["", "  "], ["k", "ship"], ["", ": "], ["s", "'GitHub'"], ["", ","]],
      [["", "  "], ["k", "passion"], ["", ": "], ["s", "'Aviation + code'"]],
      [["", "}"]],
    ];
    const html = (n) => {
      let out = "";
      let left = n;
      for (const line of lines) {
        for (const [cls, txt] of line) {
          if (left <= 0) break;
          const part = txt.slice(0, left);
          out += cls ? `<span class="${cls}">${esc(part)}</span>` : esc(part);
          left -= txt.length;
        }
        if (left <= 0) break;
        out += "\n";
        left -= 1;
      }
      return out;
    };
    const total = lines.reduce((a, l) => a + l.reduce((b, [, t]) => b + t.length, 0) + 1, 0);
    if (RM) {
      el.innerHTML = html(total);
      return;
    }
    let n = 0;
    const tick = () => {
      el.innerHTML = html(n) + '<span class="caret"></span>';
      if (n < total) {
        n++;
        setTimeout(tick, 28 + Math.random() * 30);
      }
    };
    setTimeout(tick, 700);
  })();

  /* skills */
  qs("[data-skills]").innerHTML = D.skills
    .map(
      (s, i) =>
        `<li style="display:contents"><a class="skill reveal" style="--d:${i * 0.05}s" href="projects.html?tag=${encodeURIComponent(s.id)}" title="See projects using ${esc(s.label)}">${icon(s.icon)}<span>${esc(s.label)}</span></a></li>`
    )
    .join("");

  /* certifications (3 most recent) */
  const recent = [...D.certifications].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const fmt = (d) => {
    const [y, m] = d.split("-");
    return new Date(+y, +m - 1, 1).toLocaleString("en", { month: "short", year: "numeric" });
  };
  const tiles = qs("[data-cert-tiles]");
  tiles.innerHTML = recent
    .map(
      (c, i) => `
      <a class="cert-tile reveal" style="--d:${i * 0.08}s" href="certifications.html?open=${encodeURIComponent(c.id)}">
        <span class="issuer">${esc(c.issuer)}</span>
        <h3>${esc(c.title)}</h3>
        <span class="when">${fmt(c.date)}</span>
      </a>`
    )
    .join("");

  /* experience */
  qs("[data-timeline]").innerHTML = D.experience
    .map(
      (j, i) => `
      <li class="job reveal" style="--d:${i * 0.08}s">
        <div class="job-top">
          <h3>${esc(j.role)} <i>&bull;</i> ${esc(j.org)}</h3>
          <span class="period">${esc(j.period)}</span>
        </div>
        <p>${esc(j.summary)}</p>
      </li>`
    )
    .join("");

  /* carousel */
  const root = qs("[data-carousel]");
  const track = qs("[data-track]", root);
  const dotsEl = qs("[data-dots]", root);
  const projects = D.projects;
  let idx = 0;
  let timer = null;
  let hovering = false;

  track.innerHTML = projects
    .map(
      (p, i) => `
      <article class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${projects.length}">
        <div class="slide-card">
          <div class="slide-art ${p.color}"><div class="art-frame">${art(p.art)}</div></div>
          <div class="slide-body">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <div class="tags">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
            <button class="btn" type="button" data-details="${p.id}">View details ${icon("right")}</button>
          </div>
        </div>
      </article>`
    )
    .join("");
  dotsEl.innerHTML = projects
    .map((p, i) => `<button class="dot" type="button" data-dot="${i}" aria-label="Show ${esc(p.title)}"></button>`)
    .join("");

  const slides = qsa(".slide", track);
  const dots = qsa(".dot", dotsEl);

  function go(i, user) {
    idx = (i + projects.length) % projects.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    slides.forEach((s, n) => {
      if (n === idx) s.removeAttribute("inert");
      else s.setAttribute("inert", "");
      s.setAttribute("aria-hidden", n === idx ? "false" : "true");
    });
    dots.forEach((d, n) => (n === idx ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
    if (user) restart();
  }

  function restart() {
    clearInterval(timer);
    if (RM || hovering || document.hidden) return;
    timer = setInterval(() => go(idx + 1), 6500);
  }

  qs("[data-prev]").addEventListener("click", () => go(idx - 1, true));
  qs("[data-next]").addEventListener("click", () => go(idx + 1, true));
  dotsEl.addEventListener("click", (e) => {
    const d = e.target.closest("[data-dot]");
    if (d) go(+d.dataset.dot, true);
  });
  track.addEventListener("click", (e) => {
    const b = e.target.closest("[data-details]");
    if (b) openProject(b.dataset.details);
  });
  root.addEventListener("keydown", (e) => {
    if (e.target !== root) return;
    if (e.key === "ArrowLeft") (e.preventDefault(), go(idx - 1, true));
    if (e.key === "ArrowRight") (e.preventDefault(), go(idx + 1, true));
  });
  root.addEventListener("mouseenter", () => ((hovering = true), clearInterval(timer)));
  root.addEventListener("mouseleave", () => ((hovering = false), restart()));
  root.addEventListener("focusin", () => ((hovering = true), clearInterval(timer)));
  root.addEventListener("focusout", () => ((hovering = false), restart()));
  document.addEventListener("visibilitychange", restart);

  // swipe
  let sx = null,
    sy = null;
  root.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || e.target.closest("button, a")) return;
    sx = e.clientX;
    sy = e.clientY;
  });
  root.addEventListener("pointerup", (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    sx = sy = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1), true);
  });
  root.addEventListener("pointercancel", () => (sx = sy = null));

  go(0);
  restart();
})();
