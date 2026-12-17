/* Shared UI: icons, artwork, header/footer, dialogs, toasts, scroll effects */
(function () {
  "use strict";

  const D = window.PORTFOLIO;
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const qs = (s, r = document) => r.querySelector(s);
  const qsa = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- Icons ---------------- */
  const S = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter"';
  const ICONS = {
    github:
      '<path fill="currentColor" d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/>',
    linkedin: `<g ${S}><rect x="3" y="3" width="18" height="18"/><path d="M8 10.5V17M8 7v.01M12 17v-6.5M12 13.5a3 3 0 0 1 6 0V17"/></g>`,
    mail: `<g ${S}><rect x="3" y="5" width="18" height="14"/><path d="m3 6 9 7 9-7"/></g>`,
    globe: `<g ${S}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></g>`,
    right: `<g ${S}><path d="M4 12h15M13 6l6 6-6 6"/></g>`,
    upright: `<g ${S}><path d="M7 17 17 7M8 7h9v9"/></g>`,
    down: `<g ${S}><path d="M12 4v15M6 13l6 6 6-6"/></g>`,
    left: `<g ${S}><path d="M20 12H5M11 6l-6 6 6 6"/></g>`,
    chevL: `<g ${S}><path d="m15 5-7 7 7 7"/></g>`,
    chevR: `<g ${S}><path d="m9 5 7 7-7 7"/></g>`,
    menu: `<g ${S}><path d="M3 6h18M3 12h18M3 18h18"/></g>`,
    close: `<g ${S}><path d="M5 5l14 14M19 5 5 19"/></g>`,
    bookmark: `<g ${S}><path d="M6 3h12v18l-6-4.5L6 21Z"/></g>`,
    calendar: `<g ${S}><rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/></g>`,
    award: `<g ${S}><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/></g>`,
    code: `<g ${S}><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></g>`,
    wrench: `<g ${S}><path d="M14 6a4 4 0 0 0 5 5l-9 9a2.5 2.5 0 0 1-4-4l9-9a4 4 0 0 0-1-1Z"/></g>`,
    db: `<g ${S}><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></g>`,
    server: `<g ${S}><rect x="3" y="4" width="18" height="6"/><rect x="3" y="14" width="18" height="6"/><path d="M7 7h.01M7 17h.01"/></g>`,
    search: `<g ${S}><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></g>`,
    spark: `<g ${S}><path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/></g>`,
    quote:
      '<path fill="currentColor" d="M4 18v-6c0-4.4 2.4-7.4 7-8l.6 2.2C9 6.9 8 8.3 8 10h3v8H4Zm9 0v-6c0-4.4 2.4-7.4 7-8l.6 2.2C18 6.9 17 8.3 17 10h3v8h-7Z"/>',
    copy: `<g ${S}><rect x="8" y="8" width="12" height="12"/><path d="M4 16V4h12"/></g>`,
    filter: `<g ${S}><path d="M3 5h18l-7 8v6l-4 2v-8Z"/></g>`,
    send: `<g ${S}><path d="M3 12 21 4l-6 17-3-7Z"/></g>`,
    download: `<g ${S}><path d="M12 3v13M6 11l6 6 6-6M4 21h16"/></g>`,
    // skills
    react:
      '<g fill="none" stroke="#000" stroke-width="2.6"><ellipse cx="24" cy="24" rx="19" ry="7.5"/><ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(120 24 24)"/></g><circle cx="24" cy="24" r="3.6" fill="#000"/>',
    ts: '<rect x="3" y="3" width="42" height="42" fill="#000"/><text x="24" y="38" text-anchor="middle" font-family="Archivo Black,Arial Black,sans-serif" font-size="25" fill="#fff">TS</text>',
    node: '<path d="M24 3 43 14v20L24 45 5 34V14Z" fill="none" stroke="#000" stroke-width="3"/><text x="24" y="31" text-anchor="middle" font-family="Space Mono,monospace" font-weight="700" font-size="16" fill="#000">JS</text>',
    tailwind:
      '<path fill="#000" d="M24 11c-6.4 0-10.4 3.2-12 9.6 2.4-3.2 5.2-4.4 8.4-3.6 1.8.5 3.1 1.8 4.5 3.3 2.3 2.4 5 5.2 10.9 5.2 6.4 0 10.4-3.2 12-9.6-2.4 3.2-5.2 4.4-8.4 3.6-1.8-.5-3.1-1.8-4.5-3.3C32.600 13.800 29.900 11 24 11Zm-12 14.400c-6.400 0-10.400 3.200-12 9.600 2.400-3.200 5.200-4.400 8.400-3.600 1.800.5 3.100 1.800 4.500 3.300C15.200 37.100 17.900 39.900 23.800 39.900c6.400 0 10.400-3.200 12-9.600-2.400 3.200-5.200 4.400-8.400 3.600-1.800-.5-3.100-1.800-4.500-3.300-2.300-2.400-5-5.200-10.900-5.200Z" transform="translate(1 -2)"/>',
    python:
      '<path d="M23 4c-8 0-8 3.500-8 3.500V12h8.500v1.500H11S5 13 5 22s5 8.500 5 8.500h3V26s-.2-5 5-5h8s4.800.1 4.800-4.600V9S31.700 4 23 4Z" fill="none" stroke="#000" stroke-width="2.8" stroke-linejoin="round"/><path d="M25 44c8 0 8-3.500 8-3.500V36h-8.500v-1.500H37S43 35 43 26s-5-8.500-5-8.500h-3V22s.2 5-5 5h-8s-4.800-.1-4.800 4.600V39S16.300 44 25 44Z" fill="#000"/><circle cx="19" cy="9" r="1.6" fill="#000"/><circle cx="29" cy="39" r="1.6" fill="#fff"/>',
    git: '<path d="M24 2.500 45.500 24 24 45.500 2.500 24Z" fill="#000"/><g fill="none" stroke="#fff" stroke-width="3"><path d="M20 15v17M20 22l9 4"/></g><g fill="#fff"><circle cx="20" cy="14" r="3.4"/><circle cx="20" cy="33" r="3.4"/><circle cx="30" cy="26.500" r="3.4"/></g>',
  };
  function icon(name, cls) {
    const skill = ["react", "ts", "node", "tailwind", "python", "git"].includes(name);
    const vb = skill ? "0 0 48 48" : "0 0 24 24";
    return `<svg viewBox="${vb}" aria-hidden="true" focusable="false"${cls ? ` class="${cls}"` : ""}>${ICONS[name] || ""}</svg>`;
  }

  /* ---------------- Artwork (original, flat + thick outlines) ---------------- */
  const INK = "#000";
  const A = {
    gauge: () => `
      <svg viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Burnout gauge illustration">
        <rect width="640" height="256" fill="#fbf6ea"/>
        <g stroke="${INK}" stroke-width="6" stroke-linejoin="round">
          <path d="M70 210a130 130 0 0 1 60-110l36 46Z" fill="#c6f24e"/>
          <path d="M130 100a130 130 0 0 1 130 0l-48 40-46-4Z" fill="#ffb347" transform="translate(0 0)"/>
          <path d="M260 100a130 130 0 0 1 60 110h-110l-8-70Z" fill="#ff7f9e"/>
          <circle cx="195" cy="205" r="26" fill="#fff"/>
          <path d="M195 205 252 130" fill="none" stroke-linecap="round" class="needle"/>
        </g>
        <g stroke="${INK}" stroke-width="6">
          <rect x="400" y="140" width="46" height="70" fill="#7b4df5"/>
          <rect x="462" y="100" width="46" height="110" fill="#c6f24e"/>
          <rect x="524" y="60" width="46" height="150" fill="#ff7f9e"/>
          <path d="M385 210h205" fill="none"/>
        </g>
        <circle cx="195" cy="205" r="7" fill="${INK}"/>
      </svg>`,
    branch: () => `
      <svg viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Git branch graph illustration">
        <rect width="640" height="256" fill="#fbf6ea"/>
        <g fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round">
          <path d="M60 78H580"/><path d="M60 178H580"/>
          <path d="M170 78C230 78 230 178 290 178"/>
          <path d="M400 178C450 178 450 78 500 78"/>
        </g>
        <g stroke="${INK}" stroke-width="6">
          <circle cx="80" cy="78" r="17" fill="#c6f24e"/><circle cx="170" cy="78" r="17" fill="#fff"/>
          <circle cx="290" cy="178" r="17" fill="#ff7f9e"/><circle cx="345" cy="178" r="17" fill="#fff"/>
          <circle cx="400" cy="178" r="17" fill="#7b4df5"/><circle cx="500" cy="78" r="17" fill="#fff"/>
          <circle cx="570" cy="78" r="21" fill="#c6f24e"/>
        </g>
        <path d="M560 78l8 8 14-16" fill="none" stroke="${INK}" stroke-width="6"/>
        <rect x="205" y="30" width="110" height="26" fill="#7b4df5" stroke="${INK}" stroke-width="5"/>
        <rect x="330" y="198" width="120" height="26" fill="#fff" stroke="${INK}" stroke-width="5"/>
      </svg>`,
    radar: () => `
      <svg viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Radar illustration">
        <rect width="640" height="256" fill="#fbf6ea"/>
        <g fill="none" stroke="${INK}" stroke-width="5">
          <circle cx="320" cy="128" r="112" fill="#fff"/><circle cx="320" cy="128" r="76"/><circle cx="320" cy="128" r="38"/>
          <path d="M208 128h224M320 16v224"/>
        </g>
        <path d="M320 128 408 56A112 112 0 0 1 432 128Z" fill="#c6f24e" stroke="${INK}" stroke-width="5" stroke-linejoin="round" class="sweep"/>
        <g stroke="${INK}" stroke-width="5">
          <circle cx="260" cy="82" r="10" fill="#ff7f9e"/><circle cx="372" cy="170" r="10" fill="#7b4df5"/><circle cx="300" cy="190" r="8" fill="#ff7f9e"/>
        </g>
        <g transform="translate(86 96)" stroke="${INK}" stroke-width="5" stroke-linejoin="round" fill="#7b4df5">
          <path d="M0 32 66 8l-2 14-40 12 8 22-10 2-14-20-8 2Z" fill="#fff"/>
        </g>
        <g stroke="${INK}" stroke-width="5"><rect x="500" y="60" width="90" height="22" fill="#ffb347"/><rect x="500" y="100" width="64" height="22" fill="#fff"/><rect x="500" y="140" width="76" height="22" fill="#c6f24e"/></g>
      </svg>`,
    terminal: () => `
      <svg viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Terminal illustration">
        <rect width="640" height="256" fill="#fbf6ea"/>
        <rect x="46" y="34" width="330" height="188" fill="#111" stroke="${INK}" stroke-width="6"/>
        <rect x="46" y="34" width="330" height="30" fill="#c6f24e" stroke="${INK}" stroke-width="6"/>
        <g fill="${INK}"><circle cx="68" cy="49" r="5"/><circle cx="88" cy="49" r="5"/><circle cx="108" cy="49" r="5"/></g>
        <g font-family="Space Mono, monospace" font-size="17" font-weight="700">
          <text x="66" y="98" fill="#c6f24e">$ ovault list</text>
          <text x="66" y="128" fill="#fff">12 notes linked</text>
          <text x="66" y="158" fill="#ff7f9e">$ ovault sync</text>
          <text x="66" y="188" fill="#fff">done<tspan fill="#c6f24e" class="caret-tspan"> ▌</tspan></text>
        </g>
        <g stroke="${INK}" stroke-width="5" fill="none"><path d="M470 70 540 110 500 186M540 110 590 60M500 186 592 168"/></g>
        <g stroke="${INK}" stroke-width="5">
          <circle cx="470" cy="70" r="16" fill="#7b4df5"/><circle cx="540" cy="110" r="20" fill="#ff7f9e"/>
          <circle cx="500" cy="186" r="16" fill="#c6f24e"/><circle cx="590" cy="60" r="12" fill="#fff"/><circle cx="592" cy="168" r="14" fill="#fff"/>
        </g>
      </svg>`,
    weave: () => {
      const cols = ["#c6f24e", "#7b4df5", "#ff7f9e", "#fff", "#ffb347"];
      let cells = "";
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 20; c++) {
          const v = (r + c * 2 + (r % 2 ? 1 : 0)) % 5;
          cells += `<rect x="${c * 32}" y="${r * 32}" width="32" height="32" fill="${cols[v]}" stroke="${INK}" stroke-width="3"/>`;
        }
      }
      return `<svg viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Woven pixel pattern with a letter J">
        ${cells}
        <g stroke="${INK}" stroke-width="6"><rect x="224" y="48" width="192" height="160" fill="#fff"/></g>
        <g fill="${INK}"><rect x="288" y="72" width="64" height="32"/><rect x="320" y="104" width="32" height="64"/><rect x="256" y="152" width="96" height="32"/><rect x="256" y="120" width="32" height="32"/></g>
      </svg>`;
    },
    search: () => `
      <svg viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Search illustration">
        <rect width="640" height="256" fill="#fbf6ea"/>
        <g stroke="${INK}" stroke-width="6">
          <rect x="300" y="44" width="290" height="34" fill="#fff"/><rect x="300" y="98" width="230" height="34" fill="#c6f24e"/>
          <rect x="300" y="152" width="270" height="34" fill="#fff"/><rect x="300" y="206" width="180" height="22" fill="#ff7f9e"/>
        </g>
        <circle cx="170" cy="112" r="66" fill="#fff" stroke="${INK}" stroke-width="10"/>
        <circle cx="170" cy="112" r="44" fill="#7b4df5" opacity=".9"/>
        <path d="m220 162 62 64" stroke="${INK}" stroke-width="18" stroke-linecap="square"/>
        <g fill="${INK}"><rect x="140" y="98" width="60" height="8"/><rect x="140" y="118" width="40" height="8"/></g>
      </svg>`,
  };
  const art = (name) => (A[name] || A.weave)();

  /* Hero illustration: sunset airfield */
  function heroArt() {
    return '<img src="assets/img/profile.webp" width="1000" height="1000" decoding="async" fetchpriority="high" alt="Portrait of Rishaan Kala standing on an airport apron at night, with an airliner behind him">';
  }

  /* ---------------- Header / footer ---------------- */
  const page = document.body.dataset.page || "home";
  const NAV = [
    { href: "index.html#skills", label: "Skills", key: "skills" },
    { href: "projects.html", label: "Projects", key: "projects" },
    { href: "index.html#experience", label: "Experience", key: "experience" },
    { href: "certifications.html", label: "Certifications", key: "certs" },
    { href: "blog.html", label: "Blog", key: "blog" },
  ];

  function renderChrome() {
    const P = D.person;
    const headerHost = qs("#site-header");
    if (headerHost) {
      const links = NAV.map(
        (n) => `<a href="${n.href}" data-key="${n.key}"${n.key === page ? ' aria-current="page"' : ""}>${n.label}</a>`
      ).join("");
      const mLinks = NAV.map(
        (n) => `<a class="m-link" href="${n.href}">${n.label}${icon("right")}</a>`
      ).join("");
      headerHost.outerHTML = `
        <header class="site-header">
          <a class="logo" href="index.html" aria-label="${esc(P.brand)} home">${icon("code")}<span>${esc(P.brand)}</span></a>
          <nav class="nav" aria-label="Primary">${links}</nav>
          <button class="header-cta" type="button" data-contact>Contact me ${icon("right")}</button>
          <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
            <span class="ic-open">${icon("menu")}</span><span class="ic-close">${icon("close")}</span>
          </button>
        </header>
        <div class="mobile-menu" id="mobile-menu" role="dialog" aria-label="Menu">
          ${mLinks}
          <button class="btn purple m-contact" type="button" data-contact>Contact me ${icon("right")}</button>
        </div>`;
    }
    const footHost = qs("#site-footer");
    if (footHost) {
      footHost.outerHTML = `
        <footer class="site-footer">
          <a class="logo" href="index.html">${icon("code")}<span>${esc(P.brand)}</span></a>
          <p class="copyright">&copy; ${new Date().getFullYear()} ${esc(P.name)}. All rights reserved.</p>
          <div class="footer-socials">${socials()}</div>
        </footer>`;
    }
    if (D.sampleNotice && page !== "blog" && page !== "projects") {
      const strip = document.createElement("div");
      strip.className = "sample-strip";
      strip.innerHTML = "Sample content in this section &mdash; edit <code>js/data.js</code> to add your own";
      const wrap = qs(".frame") || document.body;
      wrap.insertBefore(strip, wrap.firstChild);
    }
  }

  function socials() {
    const P = D.person;
    return `
      <a class="icon-btn" href="${P.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${icon("github")}</a>
      <a class="icon-btn" href="${P.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icon("linkedin")}</a>
      <a class="icon-btn" href="${P.site}" target="_blank" rel="noopener noreferrer" aria-label="Website">${icon("globe")}</a>
      <a class="icon-btn" href="mailto:${P.email}" aria-label="Email">${icon("mail")}</a>`;
  }

  /* ---------------- Mobile menu ---------------- */
  function initMenu() {
    const btn = qs(".burger");
    const menu = qs("#mobile-menu");
    if (!btn || !menu) return;
    let timer;
    const set = (open) => {
      clearTimeout(timer);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
      if (open) {
        menu.style.top = Math.max(0, qs(".site-header").getBoundingClientRect().bottom) + "px";
        menu.classList.add("open");
        requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add("show")));
      } else {
        menu.classList.remove("show");
        timer = setTimeout(() => menu.classList.remove("open"), 250);
      }
    };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) set(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") set(false);
    });
    window.matchMedia("(min-width: 901px)").addEventListener("change", (m) => m.matches && set(false));
  }

  /* ---------------- Toast ---------------- */
  let toastEl, toastT;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  /* ---------------- Dialogs ---------------- */
  function makeDialog(html, barClass, title) {
    const dlg = document.createElement("dialog");
    dlg.className = "modal";
    dlg.innerHTML = `
      <div class="modal-bar ${barClass || ""}">
        <span>${title}</span>
        <button class="modal-close" type="button" aria-label="Close">${icon("close")}</button>
      </div>
      <div class="modal-body">${html}</div>`;
    document.body.appendChild(dlg);
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg || e.target.closest(".modal-close")) dlg.close();
    });
    dlg.addEventListener("close", () => {
      document.body.style.overflow = "";
      dlg.remove();
    });
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
    document.body.style.overflow = "hidden";
    return dlg;
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (_) {}
      ta.remove();
      return ok;
    }
  }

  function openContact() {
    if (qs("dialog.modal[open] form#contact-form")) return;
    const P = D.person;
    const dlg = makeDialog(
      `<h3>Let's talk</h3>
       <p>Tell me a bit about what you have in mind. Sending opens your email app with the message ready to go.</p>
       <form id="contact-form" novalidate>
         <div class="field"><label for="cf-name">Your name</label><input id="cf-name" name="name" autocomplete="name" required /></div>
         <div class="field"><label for="cf-msg">Message</label><textarea id="cf-msg" name="msg" required placeholder="Hi ${esc(P.first)}, I'd like to..."></textarea></div>
         <button class="btn lime" type="submit">Send message ${icon("send")}</button>
       </form>
       <div class="contact-alt">
         <span>Or email directly:</span><strong>${esc(P.email)}</strong>
         <button class="btn sm" type="button" data-copy>${icon("copy")} Copy</button>
       </div>`,
      "",
      "Contact"
    );
    const form = qs("#contact-form", dlg);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const msg = form.msg.value.trim();
      if (!name || !msg) {
        (name ? form.msg : form.name).focus();
        toast("Please fill in both fields");
        return;
      }
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${msg}\n\n— ${name}`);
      window.location.href = `mailto:${P.email}?subject=${subject}&body=${body}`;
      toast("Opening your email app...");
    });
    qs("[data-copy]", dlg).addEventListener("click", async () => {
      toast((await copyText(P.email)) ? "Email copied" : "Copy failed - select it manually");
    });
    setTimeout(() => qs("#cf-name", dlg)?.focus(), 50);
  }

  function openProject(id) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    const links = p.links
      .map(
        (l) =>
          `<a class="btn ${/source/i.test(l.label) ? "lime" : ""}" href="${l.href}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ${icon("upright")}</a>`
      )
      .join("");
    makeDialog(
      `<div class="modal-art">${art(p.art)}</div>
       <div class="meta-line">${esc(p.category)}</div>
       <h3>${esc(p.title)}</h3>
       <p>${esc(p.description)}</p>
       <div class="tags">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
       <div class="modal-actions">
         ${links}
         <button class="btn" type="button" data-contact-close>Ask about this ${icon("right")}</button>
       </div>`,
      p.color === "purple" ? "purple" : p.color === "pink" ? "pink" : "",
      esc(p.title)
    );
    const dlg = qs("dialog.modal[open]");
    qs("[data-contact-close]", dlg)?.addEventListener("click", () => {
      dlg.close();
      setTimeout(openContact, 60);
    });
  }

  /* ---------------- Global click wiring ---------------- */
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-contact]")) {
      e.preventDefault();
      openContact();
    }
  });

  /* ---------------- Scroll effects ---------------- */
  function initScroll() {
    // progress
    const bar = document.createElement("div");
    bar.className = "progress";
    bar.innerHTML = "<span></span>";
    document.body.appendChild(bar);
    const fill = bar.firstChild;
    let ticking = false;
    const upd = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      fill.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`;
      ticking = false;
    };
    window.addEventListener("scroll", () => !ticking && ((ticking = true), requestAnimationFrame(upd)), { passive: true });
    upd();

    // reveal (runs after DOMContentLoaded so elements rendered by page scripts are included)
    const initReveal = () => {
      const els = qsa(".reveal");
      if (!("IntersectionObserver" in window) || RM) {
        els.forEach((el) => el.classList.add("in"));
        return;
      }
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              io.unobserve(en.target);
            }
          }),
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      els.forEach((el) => io.observe(el));
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initReveal);
    else initReveal();

    // scroll-spy for in-page nav targets on the home page
    if (page === "home" && "IntersectionObserver" in window) {
      const map = { skills: "skills", experience: "experience" };
      const spy = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            qsa(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.key === map[en.target.id]));
          }),
        { rootMargin: "-45% 0px -50% 0px" }
      );
      Object.keys(map).forEach((id) => qs("#" + id) && spy.observe(qs("#" + id)));
    }
  }

  /* ---------------- Page transitions ---------------- */
  function initTransitions() {
    const wipe = document.createElement("div");
    wipe.className = "wipe";
    document.body.appendChild(wipe);
    try {
      if (sessionStorage.getItem("wipe") === "1" && !RM) {
        sessionStorage.removeItem("wipe");
        wipe.classList.add("uncover");
        wipe.addEventListener("animationend", () => wipe.classList.remove("uncover"), { once: true });
      }
    } catch (_) {}
    window.addEventListener("pageshow", (e) => e.persisted && wipe.classList.remove("cover"));
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (a.target && a.target !== "_self") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (!/\.html$|\/$/.test(url.pathname)) return;
      if (RM) return;
      e.preventDefault();
      try {
        sessionStorage.setItem("wipe", "1");
      } catch (_) {}
      wipe.classList.add("cover");
      setTimeout(() => (location.href = a.href), 260);
    });
  }

  /* ---------------- Init ---------------- */
  renderChrome();
  initMenu();
  initScroll();
  initTransitions();
  qsa("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  window.UI = { icon, art, heroArt, socials, toast, openContact, openProject, makeDialog, copyText, esc, qs, qsa, RM, D };
})();
