/* ============================================================
   SkillTree — Logika interaksi (JavaScript murni)
   - State (progress, XP, like, postingan, profil) disimpan di
     localStorage agar terasa seperti aplikasi sungguhan.
   - Data konten ada di js/data.js (window.SKILLTREE_DATA).
   ============================================================ */
(function () {
  "use strict";
  var DATA = window.SKILLTREE_DATA || {};

  /* ---------- Ikon SVG inline (tanpa emoji, tanpa gambar eksternal) ---------- */
  var ICONS = {
    logo: '<circle cx="12" cy="5" r="2.6"/><circle cx="5.5" cy="19" r="2.6"/><circle cx="18.5" cy="19" r="2.6"/><path d="M12 7.6v4M12 11.6L6.6 16.6M12 11.6l5.4 5"/>',
    code: '<polyline points="8 6 3 12 8 18"/><polyline points="16 6 21 12 16 18"/>',
    palette: '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="7.5" r="1" fill="currentColor"/><circle cx="15.5" cy="10" r="1" fill="currentColor"/><path d="M12 21c4 0 3-3.2 5.5-3.2H19a2.5 2.5 0 0 0 2-4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    database: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    cloud: '<path d="M7 18h10a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.2 11 3.8 3.8 0 0 0 7 18z"/>',
    bolt: '<polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/>',
    fire: '<path d="M12 3c1 3-2.5 4.5-2.5 7a2.5 2.5 0 0 0 5 0c0-1-.5-1.8-1-2.5 2.3 1.2 3.5 3.3 3.5 5.5a5.5 5.5 0 0 1-11 0C6.5 8.5 10.5 6.5 12 3z"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4a1 1 0 0 0-1 1c0 2.2 1.8 4 4 4M17 6h3a1 1 0 0 1 1 1c0 2.2-1.8 4-4 4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
    compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 6M18.5 14.8c1.6.8 2.5 2.4 2.5 5.2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c.8-3.8 3.8-6 7.5-6s6.7 2.2 7.5 6"/>',
    book: '<path d="M5 3.5h13A1.5 1.5 0 0 1 19.5 5v14A1.5 1.5 0 0 1 18 20.5H5z"/><path d="M5 17.5A1.5 1.5 0 0 1 6.5 16H19.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
    check: '<polyline points="4.5 12.5 9.5 17.5 19.5 6.5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    play: '<polygon points="7 4.5 19.5 12 7 19.5 7 4.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15L6 16z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
    heart: '<path d="M12 20.5S4 15.3 4 9.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8 3.6c0 5.7-8 10.9-8 10.9z"/>',
    bookmark: '<path d="M6.5 3.5h11V21L12 16.8 6.5 21z"/>',
    message: '<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/>',
    chevron: '<polyline points="5 9 12 16 19 9"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M4 12h15M14 6l6 6-6 6"/>',
    star: '<polygon points="12 3 14.7 8.6 21 9.4 16.4 13.8 17.6 20 12 17 6.4 20 7.6 13.8 3 9.4 9.3 8.6 12 3"/>',
    layers: '<polygon points="12 3 22 8.5 12 14 2 8.5 12 3"/><polyline points="3.5 13 12 17.5 20.5 13"/><polyline points="3.5 17.5 12 22 20.5 17.5"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
    sparkle: '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3z"/><path d="M19 16.5l.8 2.2 2.2.8-2.2.8L19 22.5l-.8-2.2-2.2-.8 2.2-.8L19 16.5z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    send: '<path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8 21 3z"/>',
    edit: '<path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4.2 1.2L5 16 16.5 4.5z"/>',
    shield: '<path d="M12 3l7.5 3v6c0 4.6-3.2 7.7-7.5 9-4.3-1.3-7.5-4.4-7.5-9V6L12 3z"/><polyline points="9 12 11.2 14.2 15.2 10"/>',
    leaf: '<path d="M12 21v-8"/><path d="M12 13c0-4 3-7 8-7 0 5-3 8-8 7z"/><path d="M12 13c0-3.4-2.4-6-6.5-6C5.5 11 8 13.6 12 13z"/>',
    tomato: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 6c0-1.8.8-3 2.5-3.5M8.5 5.5c1.2.8 2.3 1.2 3.5 1.2s2.3-.4 3.5-1.2"/>',
    brain: '<path d="M9.5 4A3.5 3.5 0 0 0 6 7.5c-1.7.6-2.8 2.2-2.5 4A4.5 4.5 0 0 0 7 19.5c.8.5 2 .5 2.5-.5V5.5c0-.8.2-1.5 0-1.5z"/><path d="M14.5 4A3.5 3.5 0 0 1 18 7.5c1.7.6 2.8 2.2 2.5 4A4.5 4.5 0 0 1 17 19.5c-.8.5-2 .5-2.5-.5V5.5c0-.8-.2-1.5 0-1.5z"/>',
    github: '<path d="M9 19c-4 1.2-4-2-5.5-2.5M15 21v-3.2c0-.9-.3-1.5-.6-1.8 2.2-.2 4.6-1.1 4.6-4.8a3.7 3.7 0 0 0-1-2.6 3.4 3.4 0 0 0-.1-2.5s-.8-.3-2.7 1a9.4 9.4 0 0 0-4.9 0c-1.9-1.3-2.7-1-2.7-1a3.4 3.4 0 0 0-.1 2.5A3.7 3.7 0 0 0 5 11.2c0 3.7 2.3 4.6 4.5 4.8-.3.3-.5.8-.5 1.6V21"/>',
    twitter: '<path d="M4 4l16 16M20 4L4 20"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
    linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 11v5M8 8v.1M12 16v-3a2.5 2.5 0 0 1 5 0v3"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.sparkle) + "</svg>";
  }
  /* Isi semua placeholder <span data-icon="..."> di HTML statis. */
  document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.dataset.icon); });

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- State persisten (localStorage) ---------- */
  var KEY = "skilltree-state-v1";
  var seed = {
    xp: 1248, streak: 15, level: 12,
    completedModules: ["react-1", "react-2"],
    liked: [], saved: [], userPosts: [], extraComments: {},
    profile: { name: "Erlangga", email: "erlangga@student.example.ac.id",
               goal: "Menjadi Frontend Developer", bio: "Mahasiswa yang sedang mendalami UI/UX dan pengembangan web." },
    settings: { notif: true, emailDigest: false, publicProfile: true }
  };
  var state;
  try { state = Object.assign({}, seed, JSON.parse(localStorage.getItem(KEY) || "{}")); }
  catch (e) { state = JSON.parse(JSON.stringify(seed)); }
  state.profile = Object.assign({}, seed.profile, state.profile || {});
  state.settings = Object.assign({}, seed.settings, state.settings || {});
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  /* ---------- Toast (umpan balik aksi) ---------- */
  function toast(msg) {
    var wrap = $(".toast-wrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
    var t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status");
    t.innerHTML = icon("check") + "<span>" + esc(msg) + "</span>";
    wrap.appendChild(t);
    setTimeout(function () { t.remove(); }, 3600);
  }
  window.SkillTree = { toast: toast, state: state };

  /* Tombol dummy: beri feedback, jangan diam saja. */
  $$("[data-toast]").forEach(function (el) {
    el.addEventListener("click", function (e) { e.preventDefault(); toast(el.dataset.toast); });
  });

  /* ---------- Navbar: menu mobile, tautan aktif, avatar ---------- */
  var burger = $(".hamburger"), navLinks = $(".nav-links");
  if (burger && navLinks) {
    burger.innerHTML = icon("menu");
    burger.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
      burger.innerHTML = icon(open ? "x" : "menu");
    });
  }
  var page = (location.pathname.split("/").pop() || "index.html");
  $$(".nav-links a").forEach(function (a) {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
  $$("[data-avatar]").forEach(function (el) {
    el.textContent = (state.profile.name || "E").trim().charAt(0).toUpperCase();
  });
  $$("[data-user-name]").forEach(function (el) { el.textContent = state.profile.name; });
  var yearEl = $("[data-year]"); if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- FAQ accordion ---------- */
  $$(".faq-item").forEach(function (item) {
    var q = $(".faq-q", item), a = $(".faq-a", item);
    if (!q || !a) return;
    q.addEventListener("click", function () {
      var open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", open);
      a.style.maxHeight = open ? a.scrollHeight + "px" : "0";
    });
  });

  /* ---------- Helper render kartu roadmap ---------- */
  var HEX_ICON = { frontend: "frontend-developer", uiux: "ui-ux", data: "ai",
    backend: "backend-developer", mobile: "mobile-developer", cloud: "cloud" };
  function roadmapCard(r, variant) {
    var done = r.id === "frontend" ? frontendProgress() : r.progress;
    if (variant === "explore") {
      return '<article class="path-card explore-path-card">' +
        '<img class="path-logo" src="../assets/icons/' + (HEX_ICON[r.id] || "frontend-developer") +
          '.svg" alt="" aria-hidden="true" width="47" height="46">' +
        "<h3>" + esc(r.title) + "</h3>" +
        '<p class="path-skills">' + r.skills.slice(0, 3).map(esc).join(" \u2022 ") + "</p>" +
        '<p class="path-desc">' + esc(r.desc) + "</p>" +
        '<ul class="meta-row path-meta"><li>' + icon("book") + r.lessons + ' lessons</li><li>' +
          icon("clock") + esc(r.duration) + "</li><li>" + icon("users") + esc(r.learners) +
          " learners</li></ul>" +
        (done > 0
          ? '<div class="path-progress"><div class="progress-label"><span>Your progress</span><b>' +
            done + '%</b></div><div class="progress" role="progressbar" aria-label="Progress on ' +
            esc(r.title) + '" aria-valuenow="' + done + '" aria-valuemin="0" aria-valuemax="100" ' +
            'aria-valuetext="' + done + ' percent complete"><span style="width:' + done +
            '%"></span></div></div>'
          : '<p class="path-xp">XP Reward : 2400</p>') +
        '<a class="path-pill" href="detail-skill.html" aria-label="' +
          (done > 0 ? "Continue" : "View") + " the " + esc(r.title) + ' roadmap">' +
          (done > 0 ? "CONTINUE" : esc(r.level).toUpperCase()) + ' <span aria-hidden="true">\u2192</span></a></article>';
    }
    return '<article class="card hoverable roadmap-card">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start">' +
        '<div class="card-icon ' + r.tone + '">' + icon(r.icon) + "</div>" +
        '<span class="badge badge-' + r.level.toLowerCase() + '">' + esc(r.level) + "</span></div>" +
      "<h3>" + esc(r.title) + "</h3><p>" + esc(r.desc) + "</p>" +
      '<div class="meta-row"><span>' + icon("book") + r.lessons + ' lessons</span><span>' +
        icon("clock") + esc(r.duration) + "</span><span>" + icon("users") + esc(r.learners) + " learners</span></div>" +
      '<ul class="skill-tags" aria-label="Skills covered">' +
        r.skills.slice(0, 4).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
      (done > 0
        ? '<div><div class="progress-label"><span>Your progress</span><b>' + done + '%</b></div>' +
          '<div class="progress" role="progressbar" aria-label="Progress on ' + esc(r.title) +
          '" aria-valuenow="' + done + '" aria-valuemin="0" aria-valuemax="100" aria-valuetext="' +
          done + ' percent complete"><span style="width:' + done + '%"></span></div></div>'
        : "") +
      '<a class="btn ' + (done > 0 ? "btn-primary" : "btn-outline") + ' btn-sm card-btn" href="detail-skill.html" aria-label="' +
        (done > 0 ? "Continue" : "View") + " the " + esc(r.title) + ' roadmap">' +
        (done > 0 ? "Continue Roadmap" : "View Roadmap") + icon("arrow") + "</a></article>";
  }
  function reactProgress() {
    var total = (DATA.modules || []).length || 1;
    var done = (DATA.modules || []).filter(function (m) {
      return state.completedModules.indexOf(m.id) !== -1;
    }).length;
    return Math.round(done / total * 100);
  }
  function frontendProgress() { return Math.min(96, 38 + Math.round(reactProgress() * 0.2)); }

  /* Landing: Popular Skill Path + status belajar */
  var popular = $("#popular-roadmaps");
  if (popular) popular.innerHTML = DATA.roadmaps.slice(0, 3).map(roadmapCard).join("");
  $$("[data-stat-xp]").forEach(function (el) { el.textContent = state.xp.toLocaleString("id-ID"); });
  $$("[data-stat-streak]").forEach(function (el) { el.textContent = state.streak; });
  $$("[data-stat-level]").forEach(function (el) { el.textContent = state.level; });
  $$("[data-react-progress]").forEach(function (el) { el.style.width = reactProgress() + "%"; });
  $$("[data-react-progress-text]").forEach(function (el) { el.textContent = reactProgress() + "%"; });

  /* ---------- Form autentikasi (validasi sederhana, tanpa backend) ---------- */
  function validateField(input, ok) {
    input.classList.toggle("invalid", !ok);
    var msg = input.parentElement.querySelector(".error-msg");
    if (msg) msg.classList.toggle("show", !ok);
    return ok;
  }
  var loginForm = $("#login-form");
  if (loginForm) loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("#login-email"), pass = $("#login-password");
    var ok = validateField(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
    ok = validateField(pass, pass.value.length >= 6) && ok;
    if (!ok) return;
    state.profile.email = email.value.trim(); save();
    toast("Login berhasil. Selamat datang kembali, " + state.profile.name + "!");
    setTimeout(function () { location.href = "dashboard.html"; }, 650);
  });
  var registerForm = $("#register-form");
  if (registerForm) registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#reg-name"), email = $("#reg-email"), pass = $("#reg-password"), pass2 = $("#reg-password2");
    var ok = validateField(name, name.value.trim().length >= 3);
    ok = validateField(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) && ok;
    ok = validateField(pass, pass.value.length >= 6) && ok;
    ok = validateField(pass2, pass2.value === pass.value && pass2.value.length >= 6) && ok;
    if (!ok) return;
    state.profile.name = name.value.trim(); state.profile.email = email.value.trim(); save();
    toast("Akun berhasil dibuat. Selamat belajar di SkillTree!");
    setTimeout(function () { location.href = "dashboard.html"; }, 650);
  });

  /* ---------- Dashboard ---------- */
  var nextModule = (DATA.modules || []).filter(function (m) {
    return state.completedModules.indexOf(m.id) === -1;
  })[0];
  var continueBox = $("#continue-learning");
  if (continueBox) {
    continueBox.innerHTML = nextModule
      ? '<div class="list-item"><div class="card-icon tone-blue" style="margin:0">' + icon("play") + "</div>" +
        '<div class="grow"><h3>' + esc(nextModule.title) + "</h3><p>React &middot; " + esc(nextModule.type) +
        " &middot; " + esc(nextModule.duration) + " &middot; +" + nextModule.xp + ' XP</p>' +
        '<div class="progress mt-1"><span style="width:' + reactProgress() + '%"></span></div></div>' +
        '<a class="btn btn-primary btn-sm" href="learning-module.html?id=' + nextModule.id + '">Lanjutkan</a></div>'
      : '<p class="text-muted">Semua modul React selesai. Kerja bagus! Lanjut ke skill berikutnya di roadmap.</p>' +
        '<a class="btn btn-primary btn-sm mt-2" href="roadmap.html">Lihat Roadmap</a>';
  }
  var recBox = $("#recommended-roadmaps");
  if (recBox) recBox.innerHTML = DATA.roadmaps.filter(function (r) { return r.progress === 0; })
    .slice(0, 3).map(roadmapCard).join("");
  var notifBox = $("#notifications-list");
  if (notifBox) notifBox.innerHTML = DATA.notifications.map(function (n) {
    return '<div class="list-item"><span class="notif-dot' + (n.read ? " read" : "") + '"></span>' +
      '<div class="grow"><p style="color:var(--ink)">' + esc(n.text) + "</p><p>" + esc(n.time) + "</p></div></div>";
  }).join("");
  var tipsBox = $("#study-tips");
  if (tipsBox) tipsBox.innerHTML = DATA.studyTips.map(function (t) {
    return '<div class="list-item"><div class="card-icon tone-orange" style="margin:0">' + icon("sparkle") + "</div>" +
      '<div class="grow"><h3 style="font-size:1rem">' + esc(t.title) + "</h3><p>" + esc(t.desc) + "</p></div></div>";
  }).join("");

  /* ---------- Explore: search + filter kategori ---------- */
  var exploreGrid = $("#explore-grid");
  if (exploreGrid) {
    var activeCat = "All", keyword = "";
    var chipsBox = $("#explore-chips");
    var statusEl = $("#explore-result-status");
    var searchInput = $("#explore-search");
    var clearBtn = $("#explore-search-clear");
    var exploreCatOrder = ["All", "Frontend", "Backend", "AI", "Cloud", "Mobile",
      "Cyber Security", "UI/UX", "Game Dev"];
    chipsBox.innerHTML = exploreCatOrder.filter(function (c) {
      return DATA.categories.indexOf(c) !== -1;
    }).map(function (c) {
      return '<button type="button" class="chip' + (c === activeCat ? " selected" : "") +
        '" data-cat="' + esc(c) + '" aria-pressed="' + (c === activeCat) + '">' + esc(c) + "</button>";
    }).join("");
    function announce(count) {
      if (!statusEl) return;
      var scope = activeCat === "All" ? "all categories" : "the " + activeCat + " category";
      statusEl.textContent = count + (count === 1 ? " recommendation" : " recommendations") + " found in " + scope +
        (keyword ? ' matching "' + keyword + '"' : "") + ".";
    }
    var projBox = $("#explore-projects");
    function renderProjects() {
      if (!projBox) return;
      var list = DATA.projects.filter(function (p) {
        var hay = (p.title + " " + p.level + " " + p.duration + " " + p.category).toLowerCase();
        return hay.indexOf(keyword) !== -1;
      });
      projBox.innerHTML = list.length ? list.map(function (p) {
        return '<article class="project-card">' +
          "<h3>" + esc(p.title) + "</h3>" +
          '<ul class="project-meta"><li>' + esc(p.level) + "</li>" +
          "<li>" + esc(p.duration) + "</li>" +
          "<li>" + esc(p.category) + "</li></ul>" +
          '<button type="button" class="project-join" data-project="' + esc(p.title) +
          '" aria-label="Join the ' + esc(p.title) + ' project">Join Project</button></article>';
      }).join("")
        : '<p class="project-empty">No projects match your search.</p>';
    }
    var RECOMMENDATIONS = [
      { label: "React Advanced", icon: "recommendation-react", category: "Frontend", cls: "rec-react" },
      { label: "Node.js API", icon: "recommendation-nodejs", category: "Backend", cls: "rec-node" },
      { label: "TypeScript", icon: "recommendation-typescript", category: "Frontend", cls: "rec-ts" },
      { label: "Next.js", icon: "recommendation-nextjs", category: "Frontend", cls: "rec-next" }
    ];
    var selectedRec = "";
    function renderExplore() {
      var list = RECOMMENDATIONS.filter(function (r) {
        var inCat = activeCat === "All" || r.category === activeCat;
        var hay = (r.label + " " + r.category).toLowerCase();
        return inCat && hay.indexOf(keyword) !== -1;
      });
      exploreGrid.innerHTML = list.length ? list.map(function (r) {
        var on = selectedRec === r.label;
        return '<button type="button" class="rec-card ' + r.cls + (on ? " selected" : "") +
          '" data-rec="' + esc(r.label) + '" aria-pressed="' + on + '">' +
          '<img src="../assets/figma/explore/' + r.icon + '.svg" alt="" aria-hidden="true" width="24" height="24">' +
          "<span>" + esc(r.label) + "</span></button>";
      }).join("")
        : '<p class="rec-empty">No recommendations match your search. ' +
          '<button type="button" class="rec-reset" id="explore-reset">Reset filters</button></p>';
      var reset = $("#explore-reset");
      if (reset) reset.addEventListener("click", function () { setCategory("All"); setKeyword(""); });
      announce(list.length);
      renderProjects();
    }
    exploreGrid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-rec]"); if (!btn) return;
      selectedRec = selectedRec === btn.dataset.rec ? "" : btn.dataset.rec;
      $$("[data-rec]", exploreGrid).forEach(function (b) {
        var on = b.dataset.rec === selectedRec;
        b.classList.toggle("selected", on);
        b.setAttribute("aria-pressed", on);
      });
    });
    function setCategory(cat) {
      activeCat = cat;
      $$(".chip", chipsBox).forEach(function (c) {
        var on = c.dataset.cat === cat;
        c.classList.toggle("selected", on);
        c.setAttribute("aria-pressed", on);
      });
      renderExplore();
    }
    function setKeyword(value) {
      keyword = value.trim().toLowerCase();
      if (searchInput.value !== value) searchInput.value = value;
      if (clearBtn) clearBtn.hidden = !value;
      $$(".tech-chip").forEach(function (t) {
        var on = t.dataset.tech.toLowerCase() === keyword;
        t.classList.toggle("selected", on);
        t.setAttribute("aria-pressed", on);
      });
      renderExplore();
    }
    chipsBox.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cat]"); if (!btn) return;
      setCategory(btn.dataset.cat);
    });
    $$(".tech-chip").forEach(function (t) {
      t.setAttribute("aria-pressed", "false");
      t.addEventListener("click", function () {
        setKeyword(keyword === t.dataset.tech.toLowerCase() ? "" : t.dataset.tech);
        var target = $("#recommendations-title");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    searchInput.addEventListener("input", function () { setKeyword(searchInput.value); });
    var searchForm = $("#explore-search-form");
    if (searchForm) searchForm.addEventListener("submit", function (e) { e.preventDefault(); });
    if (clearBtn) clearBtn.addEventListener("click", function () {
      setKeyword(""); searchInput.focus();
    });
    renderExplore();

    var trendBox = $("#trend-list");
    if (trendBox) trendBox.innerHTML = ["React", "Next.js", "Flutter", "Docker", "AI Agent", "AWS"]
      .map(function (name, i) {
        return '<li><article class="trend-card"><span class="trend-rank" aria-label="Rank ' + (i + 1) + '">#' + (i + 1) + '</span>' +
          '<h3><span aria-hidden="true">\uD83D\uDD25</span> ' + esc(name) + "</h3>" +
          '<p class="trend-meta">12K Learners<br><span class="trend-growth"><span aria-hidden="true">\u2197</span> +25% Growth</span> ' +
          '<span class="visually-hidden">in learners this week</span></p>' +
          '<button type="button" class="trend-connect" data-connect="' + esc(name) +
          '" aria-pressed="false" aria-label="Connect with the ' + esc(name) + ' community">Connect</button>' +
          "</article></li>";
      }).join("");

    var chalBox = $("#explore-challenges");
    if (chalBox) chalBox.innerHTML = DATA.challenges.map(function (c) {
      return '<article class="challenge-card">' +
        "<h3>" + esc(c.title) + "</h3>" +
        '<ul class="challenge-meta"><li>' + esc(c.desc || "") + "</li>" +
        "<li>" + esc(c.reward) + "</li>" +
        "<li>" + esc(c.participants) + "</li></ul>" +
        '<button type="button" class="challenge-join" data-challenge="' + esc(c.desc || c.title) +
        '" aria-label="Join the challenge: ' + esc(c.desc || c.title) + '">Join Challenge</button></article>';
    }).join("");
    document.addEventListener("click", function (e) {
      var p = e.target.closest("[data-project]"), c = e.target.closest("[data-challenge]"), cn = e.target.closest("[data-connect]");
      if (cn) {
        var on = cn.getAttribute("aria-pressed") !== "true";
        cn.setAttribute("aria-pressed", on);
        cn.textContent = on ? "\u2713 Connected" : "Connect";
        cn.classList.toggle("is-connected", on);
        toast(on ? "Connected with the " + cn.dataset.connect + " community."
                 : "Disconnected from the " + cn.dataset.connect + " community.");
      }
      if (p) toast('Project "' + p.dataset.project + '" was added to your learning list.');
      if (c) toast('You joined the "' + c.dataset.challenge + '" challenge. Good luck!');
    });
  }

  /* ---------- Roadmap: kategori, skill path, pohon node ---------- */
  var pathGrid = $("#roadmap-paths");
  if (pathGrid) {
    var catBox = $("#roadmap-chips"), activeRoadCat = "All";
    catBox.innerHTML = DATA.categories.map(function (c) {
      return '<button type="button" class="chip' + (c === activeRoadCat ? " selected" : "") +
        '" data-rcat="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("");
    var roadKeyword = "";
    function renderPaths() {
      var list = DATA.roadmaps.filter(function (r) {
        var hay = (r.title + " " + r.category + " " + r.skills.join(" ")).toLowerCase();
        return (activeRoadCat === "All" || r.category === activeRoadCat) &&
          hay.indexOf(roadKeyword) !== -1;
      });
      pathGrid.innerHTML = list.map(roadmapCard).join("");
    }
    catBox.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-rcat]"); if (!btn) return;
      activeRoadCat = btn.dataset.rcat;
      $$(".chip", catBox).forEach(function (c) { c.classList.toggle("selected", c === btn); });
      renderPaths();
    });
    var roadSearch = $("#roadmap-search");
    if (roadSearch) roadSearch.addEventListener("input", function () {
      roadKeyword = roadSearch.value.trim().toLowerCase(); renderPaths();
    });
    renderPaths();
  }
  function nodeHTML(n, clickable) {
    var inner = '<span class="node-circle">' +
      (n.status === "completed" ? icon("check") : n.status === "locked" ? icon("lock") : icon("play")) + "</span>" +
      "<b>" + esc(n.name) + "</b><small>" +
      (n.status === "completed" ? "Selesai" : n.status === "current" ? "Sedang dipelajari" : "Terkunci") +
      " &middot; " + n.xp + " XP</small>";
    return clickable
      ? '<button type="button" class="node ' + n.status + '" data-node="' + n.id + '" aria-label="Skill ' + esc(n.name) + '">' + inner + "</button>"
      : '<div class="node ' + n.status + '">' + inner + "</div>";
  }
  function treeHTML(clickable) {
    var levels = {};
    DATA.skillNodes.forEach(function (n) { (levels[n.level] = levels[n.level] || []).push(n); });
    return Object.keys(levels).sort().map(function (lv, i) {
      return (i > 0 ? '<div class="tree-connector" aria-hidden="true"></div>' : "") +
        '<div class="tree-row">' + levels[lv].map(function (n) { return nodeHTML(n, clickable); }).join("") + "</div>";
    }).join("");
  }
  var roadmapTree = $("#roadmap-tree");
  if (roadmapTree) roadmapTree.innerHTML = treeHTML(false);

  /* ---------- Detail Skill: klik node -> panel detail ---------- */
  var detailTree = $("#detail-tree");
  if (detailTree) {
    detailTree.innerHTML = treeHTML(true);
    var panel = $("#skill-panel");
    function nodeById(id) { return DATA.skillNodes.filter(function (n) { return n.id === id; })[0]; }
    function showNode(n) {
      $$(".node", detailTree).forEach(function (el) {
        el.classList.toggle("selected", el.dataset.node === n.id);
      });
      var pre = n.prerequisites.length
        ? n.prerequisites.map(function (id) { return nodeById(id).name; }).join(", ") : "Tidak ada";
      var statusBadge = n.status === "completed" ? '<span class="badge badge-done">Selesai</span>'
        : n.status === "current" ? '<span class="badge badge-current">Sedang dipelajari</span>'
        : '<span class="badge badge-locked">Terkunci</span>';
      panel.innerHTML = "<h3 style='font-size:1.4rem'>" + esc(n.name) + "</h3>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">' + statusBadge +
        '<span class="badge badge-' + n.difficulty.toLowerCase() + '">' + esc(n.difficulty) + "</span></div>" +
        '<p class="text-muted">' + esc(n.desc) + "</p>" +
        '<div class="meta-row mt-2"><span>' + icon("clock") + "Estimasi " + esc(n.duration) + "</span><span>" +
        icon("bolt") + n.xp + " XP</span></div>" +
        '<p class="mt-2"><b>Prerequisite:</b> <span class="text-muted">' + esc(pre) + "</span></p>" +
        (n.id === "react"
          ? '<div class="mt-2"><div class="progress-label"><span>Progress skill</span><b>' + reactProgress() +
            '%</b></div><div class="progress"><span style="width:' + reactProgress() + '%"></span></div></div>' : "") +
        (n.status === "locked"
          ? '<button type="button" class="btn btn-outline btn-block mt-3" id="locked-btn">' + icon("lock") +
            "Selesaikan prerequisite dulu</button>"
          : '<a class="btn btn-primary btn-block mt-3" href="learning-module.html">' +
            (n.status === "completed" ? "Ulangi Materi" : "Start / Continue Learning") + icon("arrow") + "</a>");
      var lockedBtn = $("#locked-btn", panel);
      if (lockedBtn) lockedBtn.addEventListener("click", function () {
        toast("Skill " + n.name + " terbuka setelah prerequisite selesai: " + pre + ".");
      });
    }
    detailTree.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-node]"); if (btn) showNode(nodeById(btn.dataset.node));
    });
    showNode(nodeById("react"));
    var moduleBox = $("#detail-modules");
    if (moduleBox) moduleBox.innerHTML = DATA.modules.map(function (m, i) {
      var done = state.completedModules.indexOf(m.id) !== -1;
      return '<div class="module-item' + (done ? " done" : "") + '"><div class="module-num">' +
        (done ? icon("check") : (i + 1)) + '</div><div class="grow"><h3>' + esc(m.title) + "</h3><p>" +
        esc(m.desc) + '</p><div class="meta-row mt-1"><span>' + icon("clock") + esc(m.duration) +
        "</span><span>" + icon("bolt") + "+" + m.xp + " XP</span><span>" + esc(m.type) + "</span></div></div>" +
        '<a class="btn ' + (done ? "btn-outline" : "btn-primary") + ' btn-sm" href="learning-module.html?id=' +
        m.id + '">' + (done ? "Ulangi" : "Buka") + "</a></div>";
    }).join("");
  }

  /* ---------- Learning Module ---------- */
  var lessonBox = $("#lesson-content");
  if (lessonBox) {
    var params = new URLSearchParams(location.search);
    var mod = DATA.modules.filter(function (m) { return m.id === params.get("id"); })[0] || nextModule || DATA.modules[0];
    var done = state.completedModules.indexOf(mod.id) !== -1;
    document.title = mod.title + " — SkillTree";
    $("#lesson-title").textContent = mod.title;
    $("#lesson-meta").innerHTML = "<span>" + icon("clock") + esc(mod.duration) + "</span><span>" +
      icon("bolt") + "+" + mod.xp + " XP</span><span>" + icon("book") + esc(mod.type) + " &middot; React</span>";
    $("#lesson-desc").textContent = mod.desc;
    $("#lesson-resources").innerHTML = mod.resources.map(function (r) {
      return '<div class="list-item"><div class="card-icon tone-cyan" style="margin:0">' + icon("book") +
        '</div><div class="grow"><b>' + esc(r) + '</b><p>Sumber belajar pendukung modul ini.</p></div>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-resource="' + esc(r) + '">Buka</button></div>';
    }).join("");
    var completeBtn = $("#complete-module");
    function paintComplete() {
      completeBtn.disabled = done;
      completeBtn.innerHTML = done ? icon("check") + "Modul Sudah Selesai" : icon("check") + "Complete Module (+" + mod.xp + " XP)";
    }
    paintComplete();
    completeBtn.addEventListener("click", function () {
      if (done) return;
      done = true;
      state.completedModules.push(mod.id);
      state.xp += mod.xp; save(); paintComplete();
      $$("[data-stat-xp]").forEach(function (el) { el.textContent = state.xp.toLocaleString("id-ID"); });
      $$("[data-react-progress]").forEach(function (el) { el.style.width = reactProgress() + "%"; });
      $$("[data-react-progress-text]").forEach(function (el) { el.textContent = reactProgress() + "%"; });
      toast("Modul selesai! +" + mod.xp + " XP. Progress React sekarang " + reactProgress() + "%.");
      var after = $("#after-complete");
      if (after) after.classList.remove("hidden");
    });
    document.addEventListener("click", function (e) {
      var r = e.target.closest("[data-resource]");
      if (r) toast("Resource “" + r.dataset.resource + "” adalah tautan dummy pada prototype ini.");
    });
    var practiceBtn = $("#practice-check");
    if (practiceBtn) practiceBtn.addEventListener("click", function () {
      var answer = $("#practice-answer").value.trim();
      toast(answer.length >= 10
        ? "Jawaban latihan tersimpan. Bagus, lanjutkan ke Complete Module!"
        : "Tulis jawaban latihanmu dulu (minimal 10 karakter).");
    });
  }

  /* ---------- Community: feed, like/save/comment, buat postingan ---------- */
  var feed = $("#community-feed");
  if (feed) {
    function allPosts() { return state.userPosts.concat(DATA.posts); }
    function commentsOf(p) { return (p.comments || []).concat(state.extraComments[p.id] || []); }
    function postHTML(p) {
      var liked = state.liked.indexOf(p.id) !== -1;
      var saved = state.saved.indexOf(p.id) !== -1;
      var comments = commentsOf(p);
      return '<article class="card" data-post="' + p.id + '">' +
        '<div class="post-head"><span class="avatar sm" aria-hidden="true">' + esc(p.initials) + "</span>" +
        '<div class="who"><b>' + esc(p.author) + "</b><br><small>" + esc(p.time) + "</small></div>" +
        '<span class="badge badge-cat">' + esc(p.topic) + "</span></div>" +
        "<h3>" + esc(p.title) + '</h3><p class="text-muted mt-1">' + esc(p.body) + "</p>" +
        '<div class="post-actions">' +
          '<button type="button" class="action-btn' + (liked ? " on" : "") + '" data-like="' + p.id +
            '" aria-pressed="' + liked + '">' + icon("heart") + (p.likes + (liked ? 1 : 0)) + " Like</button>" +
          '<button type="button" class="action-btn" data-toggle-comments="' + p.id + '">' + icon("message") +
            comments.length + " Komentar</button>" +
          '<button type="button" class="action-btn' + (saved ? " saved" : "") + '" data-save="' + p.id +
            '" aria-pressed="' + saved + '">' + icon("bookmark") + (saved ? "Tersimpan" : "Save") + "</button></div>" +
        '<div class="comments-wrap hidden" id="comments-' + p.id + '">' +
          '<div class="comments">' + comments.map(function (c) {
            return '<div class="comment"><span class="avatar sm" aria-hidden="true">' + esc(c.initials) +
              "</span><div><b>" + esc(c.author) + "</b><br>" + esc(c.text) + "</div></div>";
          }).join("") + "</div>" +
          '<form class="comment-form" data-comment-form="' + p.id + '">' +
            '<label class="hidden" for="comment-' + p.id + '">Tulis komentar</label>' +
            '<input class="input" id="comment-' + p.id + '" name="comment" placeholder="Tulis komentar..." autocomplete="off">' +
            '<button class="btn btn-primary btn-sm" type="submit">' + icon("send") + "Kirim</button></form></div></article>";
    }
    var keyword = "";
    function renderFeed() {
      var list = allPosts().filter(function (p) {
        return (p.title + " " + p.body + " " + p.topic + " " + p.author).toLowerCase().indexOf(keyword) !== -1;
      });
      feed.innerHTML = list.length ? list.map(postHTML).join("")
        : '<div class="empty-state"><h3>Diskusi tidak ditemukan</h3><p>Coba kata kunci lain atau buat postingan baru.</p></div>';
    }
    renderFeed();
    var commSearch = $("#community-search");
    if (commSearch) commSearch.addEventListener("input", function () {
      keyword = commSearch.value.trim().toLowerCase(); renderFeed();
    });
    feed.addEventListener("click", function (e) {
      var like = e.target.closest("[data-like]"), saveBtn = e.target.closest("[data-save]"),
          toggle = e.target.closest("[data-toggle-comments]");
      if (like) {
        var id = like.dataset.like, i = state.liked.indexOf(id);
        if (i === -1) state.liked.push(id); else state.liked.splice(i, 1);
        save(); renderFeed();
      }
      if (saveBtn) {
        var sid = saveBtn.dataset.save, j = state.saved.indexOf(sid);
        if (j === -1) { state.saved.push(sid); toast("Postingan disimpan ke daftar bacaanmu."); }
        else state.saved.splice(j, 1);
        save(); renderFeed();
      }
      if (toggle) {
        var wrap = document.getElementById("comments-" + toggle.dataset.toggleComments);
        if (wrap) wrap.classList.toggle("hidden");
      }
    });
    feed.addEventListener("submit", function (e) {
      var form = e.target.closest("[data-comment-form]"); if (!form) return;
      e.preventDefault();
      var input = form.querySelector("input"), text = input.value.trim();
      if (!text) { toast("Tulis komentar dulu sebelum mengirim."); return; }
      var id = form.dataset.commentForm;
      (state.extraComments[id] = state.extraComments[id] || []).push({
        author: state.profile.name,
        initials: (state.profile.name || "E").charAt(0).toUpperCase(), text: text
      });
      save(); renderFeed();
      var wrap = document.getElementById("comments-" + id);
      if (wrap) wrap.classList.remove("hidden");
      toast("Komentar terkirim.");
    });
    var createForm = $("#create-post-form");
    if (createForm) createForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = $("#post-title").value.trim(), body = $("#post-body").value.trim(),
          topic = $("#post-topic").value;
      if (title.length < 5 || body.length < 10) {
        toast("Judul minimal 5 karakter dan isi minimal 10 karakter."); return;
      }
      state.userPosts.unshift({
        id: "post-user-" + Date.now(), author: state.profile.name,
        initials: (state.profile.name || "E").charAt(0).toUpperCase(), topic: topic,
        time: "Baru saja", title: title, body: body, likes: 0, comments: []
      });
      save(); createForm.reset(); renderFeed();
      toast("Postinganmu berhasil diterbitkan di komunitas.");
      feed.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    var trendBox = $("#trending-topics");
    if (trendBox) trendBox.innerHTML = DATA.trendingTopics.map(function (t) {
      return '<button type="button" class="chip" data-topic="' + esc(t.replace("#", "")) + '">' + esc(t) + "</button>";
    }).join("");
    if (trendBox) trendBox.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-topic]"); if (!chip) return;
      keyword = chip.dataset.topic.toLowerCase();
      if (commSearch) commSearch.value = chip.dataset.topic;
      renderFeed();
    });
    var contribBox = $("#top-contributors");
    if (contribBox) contribBox.innerHTML = DATA.contributors.map(function (c, i) {
      return '<div class="rank-row"><b style="width:20px;color:var(--muted)">' + (i + 1) + '</b>' +
        '<span class="avatar sm" aria-hidden="true">' + esc(c.initials) + '</span><div class="grow"><b>' +
        esc(c.name) + "</b><small>" + esc(c.points) + "</small></div></div>";
    }).join("");
    var eventBox = $("#upcoming-events");
    if (eventBox) eventBox.innerHTML = DATA.events.map(function (ev) {
      return '<div class="list-item"><div class="card-icon tone-purple" style="margin:0">' + icon("calendar") +
        '</div><div class="grow"><b>' + esc(ev.title) + "</b><p>" + esc(ev.date) + " &middot; " + esc(ev.place) + "</p></div></div>";
    }).join("");
  }

  /* ---------- Account: profil, statistik, achievement, pengaturan ---------- */
  var achBox = $("#achievements");
  if (achBox) achBox.innerHTML = DATA.achievements.map(function (a) {
    return '<div class="achievement' + (a.unlocked ? "" : " locked") + '"><div class="card-icon ' + a.tone + '">' +
      icon(a.unlocked ? a.icon : "lock") + '</div><div class="grow"><b>' + esc(a.title) + "</b>" +
      '<p class="text-muted" style="font-size:.9rem">' + esc(a.desc) + "</p></div>" +
      (a.unlocked ? '<span class="badge badge-done">Terbuka</span>' : '<span class="badge badge-locked">Terkunci</span>') + "</div>";
  }).join("");
  var badgeBox = $("#badges");
  if (badgeBox) badgeBox.innerHTML = DATA.badges.map(function (b) {
    return '<div class="skill-badge"><div class="card-icon ' + b.tone + '">' + icon(b.icon) + "</div>" + esc(b.label) + "</div>";
  }).join("");
  $$("[data-profile-goal]").forEach(function (el) { el.textContent = state.profile.goal; });
  $$("[data-profile-bio]").forEach(function (el) { el.textContent = state.profile.bio; });
  $$("[data-profile-email]").forEach(function (el) { el.textContent = state.profile.email; });
  var editForm = $("#edit-profile-form");
  if (editForm) {
    $("#profile-name").value = state.profile.name;
    $("#profile-email").value = state.profile.email;
    $("#profile-goal").value = state.profile.goal;
    $("#profile-bio").value = state.profile.bio;
    editForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#profile-name").value.trim();
      if (name.length < 3) { toast("Nama minimal 3 karakter."); return; }
      state.profile = { name: name, email: $("#profile-email").value.trim(),
        goal: $("#profile-goal").value.trim(), bio: $("#profile-bio").value.trim() };
      save();
      $$("[data-user-name]").forEach(function (el) { el.textContent = name; });
      $$("[data-avatar]").forEach(function (el) { el.textContent = name.charAt(0).toUpperCase(); });
      $$("[data-profile-goal]").forEach(function (el) { el.textContent = state.profile.goal; });
      $$("[data-profile-bio]").forEach(function (el) { el.textContent = state.profile.bio; });
      $$("[data-profile-email]").forEach(function (el) { el.textContent = state.profile.email; });
      toast("Profil berhasil diperbarui.");
    });
  }
  $$("[data-setting]").forEach(function (input) {
    input.checked = !!state.settings[input.dataset.setting];
    input.addEventListener("change", function () {
      state.settings[input.dataset.setting] = input.checked; save();
      toast("Pengaturan disimpan.");
    });
  });
  var resetBtn = $("#reset-progress");
  if (resetBtn) resetBtn.addEventListener("click", function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    toast("Data lokal direset. Halaman akan dimuat ulang.");
    setTimeout(function () { location.reload(); }, 700);
  });
  /* Filter chip Popular Skill Paths di landing */
  $$(".path-filter").forEach(function (btn) {
    btn.setAttribute("aria-pressed", btn.classList.contains("active") ? "true" : "false");
    btn.addEventListener("click", function () {
      if (btn.classList.contains("active")) return;
      $$(".path-filter").forEach(function (b) {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      var f = btn.dataset.filter, cards = $$(".path-card");
      cards.forEach(function (card) { card.classList.add("card-leaving"); });
      setTimeout(function () {
        var shown = 0;
        cards.forEach(function (card) {
          card.classList.remove("card-leaving", "card-entering");
          card.hidden = f !== "All" && card.dataset.category !== f;
          if (!card.hidden) {
            card.style.animationDelay = (shown++ * 70) + "ms";
            void card.offsetWidth;
            card.classList.add("card-entering");
          }
        });
        var t = $(".paths-track");
        if (t) t.scrollTo({ left: 0, behavior: "smooth" });
      }, 180);
    });
  });
  /* Geser (drag) baris Popular Skill Paths sampai kartu terakhir */
  var track = $(".paths-track");
  if (track) {
    var dragging = false, startX = 0, startScroll = 0, moved = false;
    track.addEventListener("pointerdown", function (e) {
      dragging = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
      track.classList.add("dragging");
    });
    track.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = startScroll - dx;
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) {
      track.addEventListener(ev, function () {
        dragging = false; track.classList.remove("dragging");
      });
    });
    track.addEventListener("click", function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    track.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        var max = track.scrollWidth - track.clientWidth;
        var next = track.scrollLeft + e.deltaY;
        if ((e.deltaY > 0 && track.scrollLeft < max) || (e.deltaY < 0 && track.scrollLeft > 0)) {
          e.preventDefault();
          track.scrollLeft = Math.max(0, Math.min(max, next));
        }
      }
    }, { passive: false });
  }
  /* Animasi bar Featured 78%: mengisi sekali saat kartu masuk viewport.
     Tanpa JS bar tetap 78% (lebar inline); reduced-motion langsung penuh. */
  var featuredBar = document.querySelector(".explore-page .featured-progress span");
  if (featuredBar && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var fillFeatured = function () {
      requestAnimationFrame(function () { featuredBar.style.width = "78%"; });
    };
    featuredBar.style.transition = "none";
    featuredBar.style.width = "0%";
    void featuredBar.offsetWidth;
    featuredBar.style.transition = "";
    if ("IntersectionObserver" in window) {
      var featuredObserver = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          featuredObserver.disconnect();
          fillFeatured();
        }
      }, { threshold: 0.35 });
      featuredObserver.observe(featuredBar);
    } else {
      fillFeatured();
    }
  }
})();
