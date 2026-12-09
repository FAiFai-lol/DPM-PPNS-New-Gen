/**
 * Editor Studio Controller untuk DPM PPNS — Parlemen Paramantara.
 * Mendukung auto-save lokal (perorangan), live preview, upload logo, CRUD tautan, tema, & export data.js.
 */
(function () {
  const Store = window.ParamantaraStore;
  const View = window.ParamantaraView;

  let state = Store.loadState();
  let saveIndicatorTimer = null;

  const ICON_OPTIONS = [
    { value: "megaphone", label: "Aspirasi / Megafon" },
    { value: "book", label: "Produk Hukum / Buku" },
    { value: "file", label: "Dokumen / Formulir" },
    { value: "calendar", label: "Agenda / Kalender" },
    { value: "users", label: "Komisi / Keanggotaan" },
    { value: "compass", label: "Visi / Kompas" },
    { value: "instagram", label: "Instagram" },
    { value: "tiktok", label: "TikTok" },
    { value: "youtube", label: "YouTube" },
    { value: "whatsapp", label: "WhatsApp" },
    { value: "mail", label: "Email" },
    { value: "globe", label: "Website / Portal" },
    { value: "link", label: "Tautan Umum" }
  ];

  const SOCIAL_OPTIONS = [
    { value: "instagram", label: "Instagram" },
    { value: "tiktok", label: "TikTok" },
    { value: "youtube", label: "YouTube" },
    { value: "whatsapp", label: "WhatsApp" },
    { value: "mail", label: "Email" },
    { value: "globe", label: "Website" }
  ];

  const previewTarget = document.getElementById("ed-preview-canvas");
  const savePillText = document.getElementById("ed-save-text");
  const toastEl = document.getElementById("pm-toast");
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function escapeAttr(val) {
    return String(val === null || val === undefined ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function commitChange(skipLinksRerender) {
    Store.saveState(state);
    renderPreview();
    savePillText.textContent = "Menyimpan...";
    clearTimeout(saveIndicatorTimer);
    saveIndicatorTimer = setTimeout(function () {
      savePillText.textContent = "Tersimpan otomatis";
    }, 350);
    if (!skipLinksRerender) {
      // Only re-render lists when structural edits happen
    }
  }

  function encodeDraftForFileProtocol(currentState) {
    try {
      const json = JSON.stringify(currentState);
      if (json.length > 24000) return "";
      return "#draft=" + btoa(unescape(encodeURIComponent(json)));
    } catch (e) {
      return "";
    }
  }

  function updateViewLinks() {
    const suffix =
      window.location.protocol === "file:" ? encodeDraftForFileProtocol(state) : "";
    document.querySelectorAll(".js-open-view-link").forEach(function (el) {
      el.setAttribute("href", "index.html?from=editor" + suffix);
    });
  }

  function renderPreview() {
    View.render(previewTarget, state, { disableActions: true });
    updateViewLinks();
  }

  // ---- Tabs ----
  document.querySelectorAll(".ed-tab").forEach(function (tabBtn) {
    tabBtn.addEventListener("click", function () {
      const targetId = tabBtn.getAttribute("data-tab");
      document.querySelectorAll(".ed-tab").forEach(function (b) {
        b.classList.toggle("is-active", b === tabBtn);
      });
      document.querySelectorAll(".ed-section").forEach(function (sec) {
        sec.classList.toggle("is-active", sec.id === "tab-" + targetId);
      });
    });
  });

  // ---- Device Toggle ----
  const phoneFrame = document.getElementById("ed-phone-frame");
  document.querySelectorAll(".ed-device-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const mode = btn.getAttribute("data-device");
      document.querySelectorAll(".ed-device-btn").forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      phoneFrame.classList.toggle("is-desktop", mode === "desktop");
    });
  });

  // ---- Profile Bindings ----
  const profileInputs = {
    title: document.getElementById("pf-title"),
    subtitle: document.getElementById("pf-subtitle"),
    period: document.getElementById("pf-period"),
    bio: document.getElementById("pf-bio"),
    handle: document.getElementById("pf-handle"),
    avatarShape: document.getElementById("pf-avatar-shape"),
    footerText: document.getElementById("pf-footer"),
    showInstitutionalBar: document.getElementById("pf-show-inst"),
    showPpnsLogo: document.getElementById("pf-show-ppns"),
    showDpmLogo: document.getElementById("pf-show-dpm")
  };
  const avatarThumb = document.getElementById("pf-avatar-thumb");
  const avatarFileInput = document.getElementById("pf-avatar-file");

  function syncProfileForm() {
    const p = state.profile;
    profileInputs.title.value = p.title || "";
    profileInputs.subtitle.value = p.subtitle || "";
    profileInputs.period.value = p.period || "";
    profileInputs.bio.value = p.bio || "";
    profileInputs.handle.value = p.handle || "";
    profileInputs.avatarShape.value = p.avatarShape || "circle";
    profileInputs.footerText.value = p.footerText || "";
    profileInputs.showInstitutionalBar.checked = p.showInstitutionalBar !== false;
    profileInputs.showPpnsLogo.checked = p.showPpnsLogo !== false;
    profileInputs.showDpmLogo.checked = p.showDpmLogo !== false;
    avatarThumb.src = p.avatarUrl || "assets/logo-paramantara.png";

    document.querySelectorAll("[data-avatar-preset]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-avatar-preset") === p.avatarUrl);
    });
  }

  Object.keys(profileInputs).forEach(function (key) {
    const el = profileInputs[key];
    if (!el) return;
    const evt = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
    el.addEventListener(evt, function () {
      state.profile[key] = el.type === "checkbox" ? el.checked : el.value;
      commitChange(true);
    });
  });

  document.querySelectorAll("[data-avatar-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.profile.avatarUrl = btn.getAttribute("data-avatar-preset");
      syncProfileForm();
      commitChange(true);
    });
  });

  avatarFileInput.addEventListener("change", function (e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const maxSide = 360;
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          const ratio = Math.min(maxSide / w, maxSide / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        state.profile.avatarUrl = canvas.toDataURL("image/png");
        syncProfileForm();
        commitChange(true);
        showToast("Logo profil diperbarui");
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  // ---- Links CRUD ----
  const linksListEl = document.getElementById("ed-links-list");

  function renderLinksEditor() {
    if (!state.links.length) {
      linksListEl.innerHTML =
        '<div class="ed-card" style="text-align:center;color:var(--ed-muted);font-size:13px;">Belum ada tautan. Klik <strong>+ Tambah Tautan</strong> di atas.</div>';
      return;
    }

    linksListEl.innerHTML = state.links
      .map(function (item, idx) {
        const isHeader = item.type === "header";
        const isFirst = idx === 0;
        const isLast = idx === state.links.length - 1;

        const iconSelectHtml = ICON_OPTIONS.map(function (opt) {
          return (
            '<option value="' +
            opt.value +
            '"' +
            (item.icon === opt.value ? " selected" : "") +
            ">" +
            opt.label +
            "</option>"
          );
        }).join("");

        return (
          '<div class="ed-link-item ' +
          (item.active === false ? "is-inactive " : "") +
          (isHeader ? "is-header-item" : "") +
          '" data-index="' +
          idx +
          '">' +
          '<div class="ed-link-item-head">' +
          '<span class="ed-link-item-badge">' +
          (isHeader ? "HEADER SEKSI" : "TAUTAN #" + (idx + 1)) +
          "</span>" +
          '<div class="ed-link-item-controls">' +
          '<label class="ed-switch" title="Aktifkan / Sembunyikan">' +
          '<input type="checkbox" data-field="active"' +
          (item.active !== false ? " checked" : "") +
          ">" +
          '<span class="ed-slider"></span>' +
          "</label>" +
          '<button type="button" class="ed-icon-btn" data-move="-1" title="Geser ke atas"' +
          (isFirst ? " disabled" : "") +
          ">↑</button>" +
          '<button type="button" class="ed-icon-btn" data-move="1" title="Geser ke bawah"' +
          (isLast ? " disabled" : "") +
          ">↓</button>" +
          '<button type="button" class="ed-icon-btn is-danger" data-delete="1" title="Hapus">✕</button>' +
          "</div>" +
          "</div>" +
          (isHeader
            ? '<div class="ed-field"><label class="ed-label">Judul Seksi</label><input class="ed-input" type="text" data-field="title" value="' +
              escapeAttr(item.title) +
              '" placeholder="Misal: Aspirasi & Produk Hukum"></div>'
            : '<div class="ed-grid-2">' +
              '<div class="ed-field"><label class="ed-label">Judul Tautan</label><input class="ed-input" type="text" data-field="title" value="' +
              escapeAttr(item.title) +
              '" placeholder="Nama tombol"></div>' +
              '<div class="ed-field"><label class="ed-label">Badge (Opsional)</label><input class="ed-input" type="text" data-field="badge" value="' +
              escapeAttr(item.badge || "") +
              '" placeholder="BARU / ASPIRASI"></div>' +
              "</div>" +
              '<div class="ed-field"><label class="ed-label">URL Tujuan</label><input class="ed-input" type="url" data-field="url" value="' +
              escapeAttr(item.url) +
              '" placeholder="https://..."></div>' +
              '<div class="ed-grid-2">' +
              '<div class="ed-field"><label class="ed-label">Deskripsi Singkat (Opsional)</label><input class="ed-input" type="text" data-field="subtitle" value="' +
              escapeAttr(item.subtitle || "") +
              '" placeholder="Keterangan di bawah judul"></div>' +
              '<div class="ed-field"><label class="ed-label">Ikon</label><select class="ed-select" data-field="icon">' +
              iconSelectHtml +
              "</select></div>" +
              "</div>" +
              '<div class="ed-toggle-row" style="padding-top:6px;">' +
              '<div><div class="ed-toggle-label">Sorot Utama (Highlight Emas)</div><div class="ed-toggle-hint">Beri aksen bingkai emas Paramantara</div></div>' +
              '<label class="ed-switch"><input type="checkbox" data-field="featured"' +
              (item.featured ? " checked" : "") +
              '><span class="ed-slider"></span></label>' +
              "</div>") +
          "</div>"
        );
      })
      .join("");

    // Bind events per card
    linksListEl.querySelectorAll(".ed-link-item").forEach(function (cardEl) {
      const idx = Number(cardEl.getAttribute("data-index"));

      cardEl.querySelectorAll("[data-field]").forEach(function (inputEl) {
        const field = inputEl.getAttribute("data-field");
        const evt = inputEl.type === "checkbox" || inputEl.tagName === "SELECT" ? "change" : "input";
        inputEl.addEventListener(evt, function () {
          state.links[idx][field] = inputEl.type === "checkbox" ? inputEl.checked : inputEl.value;
          if (field === "active") {
            cardEl.classList.toggle("is-inactive", !inputEl.checked);
          }
          commitChange(true);
        });
      });

      cardEl.querySelectorAll("[data-move]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const dir = Number(btn.getAttribute("data-move"));
          const targetIdx = idx + dir;
          if (targetIdx < 0 || targetIdx >= state.links.length) return;
          const temp = state.links[idx];
          state.links[idx] = state.links[targetIdx];
          state.links[targetIdx] = temp;
          renderLinksEditor();
          commitChange(true);
        });
      });

      const delBtn = cardEl.querySelector("[data-delete]");
      if (delBtn) {
        delBtn.addEventListener("click", function () {
          state.links.splice(idx, 1);
          renderLinksEditor();
          commitChange(true);
          showToast("Item dihapus");
        });
      }
    });
  }

  document.getElementById("btn-add-link").addEventListener("click", function () {
    state.links.push({
      id: Store.generateId("link"),
      type: "link",
      title: "Tautan Baru",
      subtitle: "",
      url: "https://",
      icon: "link",
      badge: "",
      featured: false,
      active: true
    });
    renderLinksEditor();
    commitChange(true);
    showToast("Tautan baru ditambahkan");
  });

  document.getElementById("btn-add-header").addEventListener("click", function () {
    state.links.push({
      id: Store.generateId("sec"),
      type: "header",
      title: "Kategori Baru",
      active: true
    });
    renderLinksEditor();
    commitChange(true);
    showToast("Header seksi ditambahkan");
  });

  // ---- Socials CRUD ----
  const socialsListEl = document.getElementById("ed-socials-list");

  function renderSocialsEditor() {
    if (!state.socials.length) {
      socialsListEl.innerHTML =
        '<div class="ed-card" style="text-align:center;color:var(--ed-muted);font-size:13px;">Belum ada ikon sosial media.</div>';
      return;
    }

    socialsListEl.innerHTML = state.socials
      .map(function (soc, idx) {
        const optsHtml = SOCIAL_OPTIONS.map(function (opt) {
          return (
            '<option value="' +
            opt.value +
            '"' +
            (soc.platform === opt.value ? " selected" : "") +
            ">" +
            opt.label +
            "</option>"
          );
        }).join("");

        return (
          '<div class="ed-link-item ' +
          (soc.active === false ? "is-inactive" : "") +
          '" data-sindex="' +
          idx +
          '">' +
          '<div class="ed-link-item-head">' +
          '<span class="ed-link-item-badge">IKON SOSIAL #' +
          (idx + 1) +
          "</span>" +
          '<div class="ed-link-item-controls">' +
          '<label class="ed-switch"><input type="checkbox" data-sfield="active"' +
          (soc.active !== false ? " checked" : "") +
          '><span class="ed-slider"></span></label>' +
          '<button type="button" class="ed-icon-btn is-danger" data-sdelete="1" title="Hapus">✕</button>' +
          "</div></div>" +
          '<div class="ed-grid-2">' +
          '<div class="ed-field"><label class="ed-label">Platform</label><select class="ed-select" data-sfield="platform">' +
          optsHtml +
          "</select></div>" +
          '<div class="ed-field"><label class="ed-label">Label Tooltip</label><input class="ed-input" type="text" data-sfield="label" value="' +
          escapeAttr(soc.label || "") +
          '"></div>' +
          "</div>" +
          '<div class="ed-field"><label class="ed-label">URL / Tautan</label><input class="ed-input" type="url" data-sfield="url" value="' +
          escapeAttr(soc.url || "") +
          '" placeholder="https://... atau mailto:..."></div>' +
          "</div>"
        );
      })
      .join("");

    socialsListEl.querySelectorAll(".ed-link-item").forEach(function (cardEl) {
      const idx = Number(cardEl.getAttribute("data-sindex"));
      cardEl.querySelectorAll("[data-sfield]").forEach(function (inputEl) {
        const field = inputEl.getAttribute("data-sfield");
        const evt = inputEl.type === "checkbox" || inputEl.tagName === "SELECT" ? "change" : "input";
        inputEl.addEventListener(evt, function () {
          state.socials[idx][field] = inputEl.type === "checkbox" ? inputEl.checked : inputEl.value;
          if (field === "active") {
            cardEl.classList.toggle("is-inactive", !inputEl.checked);
          }
          commitChange(true);
        });
      });

      const delBtn = cardEl.querySelector("[data-sdelete]");
      if (delBtn) {
        delBtn.addEventListener("click", function () {
          state.socials.splice(idx, 1);
          renderSocialsEditor();
          commitChange(true);
        });
      }
    });
  }

  document.getElementById("btn-add-social").addEventListener("click", function () {
    state.socials.push({
      id: Store.generateId("soc"),
      platform: "instagram",
      label: "Instagram",
      url: "https://instagram.com/",
      active: true
    });
    renderSocialsEditor();
    commitChange(true);
  });

  // ---- Theme Controls ----
  const presetGridEl = document.getElementById("ed-preset-grid");
  const themeInputs = {
    bgMode: document.getElementById("th-bg-mode"),
    bgPrimary: document.getElementById("th-bg-primary"),
    bgSecondary: document.getElementById("th-bg-secondary"),
    surfaceColor: document.getElementById("th-surface"),
    textColor: document.getElementById("th-text"),
    mutedTextColor: document.getElementById("th-muted"),
    accentColor: document.getElementById("th-accent"),
    accentSecondary: document.getElementById("th-accent-2"),
    buttonStyle: document.getElementById("th-btn-style"),
    cardElevation: document.getElementById("th-elevation"),
    fontPair: document.getElementById("th-font"),
    showDecorOrbs: document.getElementById("th-decor")
  };

  function renderPresetGrid() {
    const presets = Store.THEME_PRESETS;
    presetGridEl.innerHTML = Object.keys(presets)
      .map(function (id) {
        const p = presets[id];
        const isActive = state.theme.presetId === id;
        return (
          '<button type="button" class="ed-preset-card ' +
          (isActive ? "is-active" : "") +
          '" data-preset-id="' +
          id +
          '">' +
          '<div class="ed-preset-swatches">' +
          '<span class="ed-swatch" style="background:' +
          p.bgPrimary +
          '"></span>' +
          '<span class="ed-swatch" style="background:' +
          p.accentSecondary +
          '"></span>' +
          '<span class="ed-swatch" style="background:' +
          p.accentColor +
          '"></span>' +
          '<span class="ed-swatch" style="background:' +
          p.surfaceColor +
          '"></span>' +
          "</div>" +
          '<span class="ed-preset-name">' +
          p.name +
          "</span>" +
          '<span class="ed-preset-desc">' +
          p.description +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    presetGridEl.querySelectorAll("[data-preset-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-preset-id");
        const preset = Store.THEME_PRESETS[id];
        if (!preset) return;
        state.theme = Object.assign({}, state.theme, preset, { presetId: id });
        syncThemeForm();
        renderPresetGrid();
        commitChange(true);
        showToast("Tema " + preset.name + " diterapkan");
      });
    });
  }

  function syncThemeForm() {
    const t = state.theme;
    themeInputs.bgMode.value = t.bgMode || "gradient";
    themeInputs.bgPrimary.value = t.bgPrimary || "#FAF7F2";
    themeInputs.bgSecondary.value = t.bgSecondary || "#EDE7DC";
    themeInputs.surfaceColor.value = t.surfaceColor || "#FFFFFF";
    themeInputs.textColor.value = t.textColor || "#233642";
    themeInputs.mutedTextColor.value = t.mutedTextColor || "#5E6B75";
    themeInputs.accentColor.value = t.accentColor || "#C4893B";
    themeInputs.accentSecondary.value = t.accentSecondary || "#355C70";
    themeInputs.buttonStyle.value = t.buttonStyle || "pill";
    themeInputs.cardElevation.value = t.cardElevation || "soft";
    themeInputs.fontPair.value = t.fontPair || "paramantara";
    themeInputs.showDecorOrbs.checked = t.showDecorOrbs !== false;
  }

  Object.keys(themeInputs).forEach(function (key) {
    const el = themeInputs[key];
    if (!el) return;
    const evt = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
    el.addEventListener(evt, function () {
      state.theme[key] = el.type === "checkbox" ? el.checked : el.value;
      state.theme.presetId = "custom";
      renderPresetGrid();
      commitChange(true);
    });
  });

  // ---- Export / Import / Reset ----
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  document.getElementById("btn-download-datajs").addEventListener("click", function () {
    downloadFile("data.js", Store.formatDataJsExport(state), "application/javascript;charset=utf-8");
    showToast("data.js berhasil diunduh");
  });

  document.getElementById("btn-export-json").addEventListener("click", function () {
    downloadFile(
      "paramantara-backup.json",
      JSON.stringify(state, null, 2),
      "application/json;charset=utf-8"
    );
    showToast("Backup JSON diunduh");
  });

  document.getElementById("input-import-json").addEventListener("change", function (e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      try {
        const parsed = JSON.parse(ev.target.result);
        state = Store.mergeWithDefaults(parsed);
        Store.saveState(state);
        hydrateAll();
        showToast("Konfigurasi berhasil diimpor");
      } catch (err) {
        showToast("File JSON tidak valid");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-reset-default").addEventListener("click", function () {
    if (!window.confirm("Kembalikan semua pengaturan ke default awal Paramantara?")) return;
    state = Store.resetState();
    hydrateAll();
    showToast("Dikembalikan ke pengaturan awal");
  });

  function hydrateAll() {
    syncProfileForm();
    renderLinksEditor();
    renderSocialsEditor();
    renderPresetGrid();
    syncThemeForm();
    renderPreview();
  }

  hydrateAll();
})();
