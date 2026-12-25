/**
 * Renderer Halaman Kabinet (Struktur, Anggota & Program Kerja)
 * Mengambil state dari ParamantaraStore & Supabase Cloud, lalu mengikuti tema aktif.
 */
(function () {
  const shellEl = document.getElementById("kabinet-shell");
  const navLogoEl = document.getElementById("kb-nav-logo");
  const navTitleEl = document.getElementById("kb-nav-title");
  const heroTitleEl = document.getElementById("kb-hero-title");
  const heroSubEl = document.getElementById("kb-hero-sub");
  const filtersEl = document.getElementById("kb-filters");
  const unitsEl = document.getElementById("kb-units");

  let activeFilter = "all";
  let currentState = window.ParamantaraStore.loadState();
  let switchTimer = null;

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    const parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return "DP";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function readFilterFromHash() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (!raw) return "all";
    return raw;
  }

  function renderPage(state, shouldAnimate) {
    currentState = state;
    const profile = state.profile || {};
    const theme = state.theme || {};
    const cabinet = Array.isArray(state.cabinet) ? state.cabinet : [];

    window.ParamantaraView.applyThemeVars(shellEl, theme);

    document.title = "Struktur Parlemen — " + (profile.title || "DPM PPNS");
    navLogoEl.src = profile.avatarUrl || "assets/logo-paramantara.png";
    navTitleEl.textContent = profile.title || "DPM PPNS";
    heroTitleEl.textContent = "Struktur Parlemen " + (profile.title || "DPM PPNS");
    heroSubEl.textContent =
      (profile.period ? profile.period + " • " : "") +
      "Mengenal Badan Pengurus Inti, 6 Komisi, dan 3 Biro beserta program kerja periode berjalan.";

    const validIds = new Set(cabinet.map(function (u) { return u.id; }));
    if (activeFilter !== "all" && !validIds.has(activeFilter)) {
      activeFilter = "all";
    }

    // Filter Pills
    let filterHtml =
      '<button type="button" class="kb-filter-btn' +
      (activeFilter === "all" ? " is-active" : "") +
      '" data-filter="all">Semua Struktur</button>';

    cabinet.forEach(function (unit) {
      filterHtml +=
        '<button type="button" class="kb-filter-btn' +
        (activeFilter === unit.id ? " is-active" : "") +
        '" data-filter="' +
        esc(unit.id) +
        '">' +
        esc(unit.shortName || unit.name) +
        "</button>";
    });
    filtersEl.innerHTML = filterHtml;

    filtersEl.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextFilter = btn.getAttribute("data-filter");
        if (nextFilter === activeFilter) return;

        activeFilter = nextFilter;
        if (activeFilter === "all") {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        } else {
          history.replaceState(null, "", "#" + activeFilter);
        }

        // Update active state on filter pill immediately for snappy feedback
        filtersEl.querySelectorAll("[data-filter]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-filter") === activeFilter);
        });
        if (btn.scrollIntoView) {
          btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }

        clearTimeout(switchTimer);
        unitsEl.classList.add("is-leaving");
        switchTimer = setTimeout(function () {
          renderPage(currentState, true);
          unitsEl.classList.remove("is-leaving");
        }, 160);
      });
    });

    // Units
    const visibleUnits =
      activeFilter === "all"
        ? cabinet
        : cabinet.filter(function (u) {
            return u.id === activeFilter;
          });

    if (visibleUnits.length === 0) {
      unitsEl.innerHTML =
        '<div class="kb-unit-card" style="text-align:center;color:var(--pm-muted);">Data struktur parlemen belum tersedia.</div>';
      return;
    }

    const enterClass = shouldAnimate ? " is-entering" : "";

    unitsEl.innerHTML = visibleUnits
      .map(function (unit, uIdx) {
        const members = Array.isArray(unit.members) ? unit.members : [];
        const programs = Array.isArray(unit.programs) ? unit.programs : [];
        const missions = Array.isArray(unit.missions) ? unit.missions : [];

        const membersHtml = members.length
          ? '<div class="kb-members-grid">' +
            members
              .map(function (m, mIdx) {
                return (
                  '<article class="kb-member-card" style="--kb-i:' +
                  Math.min(mIdx, 14) +
                  '">' +
                  (m.photoUrl
                    ? '<img class="kb-member-avatar" src="' + esc(m.photoUrl) + '" alt="' + esc(m.name) + '">'
                    : '<div class="kb-member-initials">' + esc(getInitials(m.name)) + "</div>") +
                  '<span class="kb-member-role">' +
                  esc(m.role || "Pengurus") +
                  "</span>" +
                  '<h3 class="kb-member-name">' +
                  esc(m.name || "-") +
                  "</h3>" +
                  (m.nrp ? '<p class="kb-member-nrp">NRP ' + esc(m.nrp) + "</p>" : "") +
                  (m.motto ? '<p class="kb-member-motto">"' + esc(m.motto) + '"</p>' : "") +
                  "</article>"
                );
              })
              .join("") +
            "</div>"
          : '<p style="font-size:13px;color:var(--pm-muted);margin-bottom:20px;">Data anggota sedang dilengkapi.</p>';

        const prokerHtml = programs.length
          ? '<div class="kb-proker-grid">' +
            programs
              .map(function (p, pIdx) {
                return (
                  '<article class="kb-proker-card" style="--kb-i:' +
                  Math.min(pIdx, 10) +
                  '">' +
                  '<div class="kb-proker-top">' +
                  '<span class="kb-proker-kind">' +
                  esc(p.kind || "Program Kerja") +
                  "</span>" +
                  (p.time ? '<span class="kb-proker-time">' + esc(p.time) + "</span>" : "") +
                  "</div>" +
                  '<h4 class="kb-proker-title">' +
                  esc(p.title || "-") +
                  "</h4>" +
                  (p.description ? '<p class="kb-proker-desc">' + esc(p.description) + "</p>" : "") +
                  (p.pic ? '<div class="kb-proker-pic">PJ: ' + esc(p.pic) + "</div>" : "") +
                  "</article>"
                );
              })
              .join("") +
            "</div>"
          : "";

        return (
          '<section id="' +
          esc(unit.id) +
          '" class="kb-unit-card' +
          enterClass +
          '" style="--kb-unit-i:' +
          Math.min(uIdx, 6) +
          '">' +
          '<div class="kb-unit-head">' +
          "<div>" +
          '<span class="kb-unit-badge">' +
          esc(unit.group || "STRUKTUR") +
          "</span>" +
          '<h2 class="kb-unit-title">' +
          esc(unit.name) +
          "</h2>" +
          (unit.description ? '<p class="kb-unit-desc">' + esc(unit.description) + "</p>" : "") +
          "</div>" +
          "</div>" +
          (unit.vision || missions.length
            ? '<div class="kb-vm-grid">' +
              '<div class="kb-vm-box"><div class="kb-vm-label">Visi</div><p class="kb-vm-text">' +
              esc(unit.vision || "-") +
              "</p></div>" +
              '<div class="kb-vm-box"><div class="kb-vm-label">Misi</div>' +
              (missions.length
                ? '<ol class="kb-misi-list">' +
                  missions
                    .map(function (ms) {
                      return "<li>" + esc(ms) + "</li>";
                    })
                    .join("") +
                  "</ol>"
                : '<p class="kb-vm-text">-</p>') +
              "</div></div>"
            : "") +
          '<h3 class="kb-sub-heading">Pengurus &amp; Anggota (' +
          members.length +
          ")</h3>" +
          membersHtml +
          (programs.length
            ? '<h3 class="kb-sub-heading">Program Kerja &amp; Agenda (' + programs.length + ")</h3>" + prokerHtml
            : "") +
          "</section>"
        );
      })
      .join("");
  }

  activeFilter = readFilterFromHash();
  renderPage(currentState, true);

  window.addEventListener("hashchange", function () {
    activeFilter = readFilterFromHash();
    renderPage(currentState, true);
  });

  if (window.ParamantaraCloud && window.ParamantaraCloud.isConfigured()) {
    window.ParamantaraCloud.fetchPublicConfig().then(function (res) {
      if (res && res.ok && res.data) {
        const merged = window.ParamantaraStore.mergeWithDefaults(res.data);
        window.ParamantaraStore.saveState(merged);
        renderPage(merged);
      }
    });
  }
})();
