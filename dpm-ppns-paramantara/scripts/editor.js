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

  const HIGHLIGHT_STYLE_OPTIONS = [
    { value: "gold", label: "Bingkai & Kilau Aksen (Klasik)" },
    { value: "filled", label: "Kartu Penuh Berwarna (CTA)" },
    { value: "contrast", label: "Kontras Penuh (Teks Terbalik)" },
    { value: "glow", label: "Bingkai Bercahaya (Glow)" },
    { value: "pulse", label: "Denyut Perhatian (Pulse)" },
    { value: "stripe", label: "Garis Aksen Kiri" }
  ];

  function buildHighlightControlHtml(item) {
    const currentStyle = item.highlightStyle || "gold";
    const optsHtml = HIGHLIGHT_STYLE_OPTIONS.map(function (opt) {
      return (
        '<option value="' +
        opt.value +
        '"' +
        (currentStyle === opt.value ? " selected" : "") +
        ">" +
        opt.label +
        "</option>"
      );
    }).join("");

    return (
      '<div class="ed-toggle-row" style="padding-top:6px;">' +
      '<div><div class="ed-toggle-label">Sorot Utama (Highlight)</div><div class="ed-toggle-hint">Tonjolkan tautan ini dengan gaya khusus</div></div>' +
      '<label class="ed-switch"><input type="checkbox" data-field="featured"' +
      (item.featured ? " checked" : "") +
      '><span class="ed-slider"></span></label>' +
      "</div>" +
      '<div class="ed-field" data-highlight-row="1" style="margin-top:8px;' +
      (item.featured ? "" : "display:none;") +
      '">' +
      '<label class="ed-label">Gaya Sorotan</label>' +
      '<select class="ed-select" data-field="highlightStyle">' +
      optsHtml +
      "</select>" +
      "</div>"
    );
  }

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
    savePillText.textContent = "Menyimpan lokal...";
    clearTimeout(saveIndicatorTimer);
    saveIndicatorTimer = setTimeout(function () {
      savePillText.textContent = currentUser ? "Draft lokal (belum ke Cloud)" : "Tersimpan lokal";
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
        const isDropdown = item.type === "dropdown";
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

        let bodyHtml = "";
        if (isHeader) {
          bodyHtml =
            '<div class="ed-field"><label class="ed-label">Judul Seksi</label><input class="ed-input" type="text" data-field="title" value="' +
            escapeAttr(item.title) +
            '" placeholder="Misal: Aspirasi & Produk Hukum"></div>';
        } else if (isDropdown) {
          const subItems = Array.isArray(item.items) ? item.items : (item.items = []);
          const subHtml = subItems.length
            ? subItems
                .map(function (sub, sIdx) {
                  const sFirst = sIdx === 0;
                  const sLast = sIdx === subItems.length - 1;
                  return (
                    '<div class="ed-subitem-card ' +
                    (sub.active === false ? "is-inactive" : "") +
                    '" data-subindex="' +
                    sIdx +
                    '">' +
                    '<div class="ed-subitem-head">' +
                    '<span class="ed-subitem-badge">SUB-TAUTAN #' +
                    (sIdx + 1) +
                    "</span>" +
                    '<div class="ed-link-item-controls">' +
                    '<label class="ed-switch" title="Aktifkan / Sembunyikan">' +
                    '<input type="checkbox" data-subfield="active"' +
                    (sub.active !== false ? " checked" : "") +
                    '><span class="ed-slider"></span></label>' +
                    '<button type="button" class="ed-icon-btn" data-submove="-1" title="Geser ke atas"' +
                    (sFirst ? " disabled" : "") +
                    ">↑</button>" +
                    '<button type="button" class="ed-icon-btn" data-submove="1" title="Geser ke bawah"' +
                    (sLast ? " disabled" : "") +
                    ">↓</button>" +
                    '<button type="button" class="ed-icon-btn is-danger" data-subdelete="1" title="Hapus">✕</button>' +
                    "</div></div>" +
                    '<div class="ed-grid-2">' +
                    '<div class="ed-field"><label class="ed-label">Judul</label><input class="ed-input" type="text" data-subfield="title" value="' +
                    escapeAttr(sub.title || "") +
                    '" placeholder="Nama sub-tautan / anggota / proker"></div>' +
                    '<div class="ed-field"><label class="ed-label">URL Tujuan (Opsional)</label><input class="ed-input" type="url" data-subfield="url" value="' +
                    escapeAttr(sub.url || "") +
                    '" placeholder="https://... (kosongkan jika info saja)"></div>' +
                    "</div>" +
                    '<div class="ed-field"><label class="ed-label">Deskripsi Singkat (Opsional)</label><input class="ed-input" type="text" data-subfield="subtitle" value="' +
                    escapeAttr(sub.subtitle || "") +
                    '" placeholder="Jabatan / NRP / jadwal / keterangan"></div>' +
                    '<div class="ed-field" style="margin-top:6px;">' +
                    '<label class="ed-label">Foto Anggota / Thumbnail (Opsional)</label>' +
                    '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
                    (sub.photoUrl
                      ? '<img src="' +
                        escapeAttr(sub.photoUrl) +
                        '" alt="Foto" style="width:34px;height:34px;border-radius:50%;object-fit:cover;border:1px solid var(--ed-border);">'
                      : "") +
                    '<label class="ed-btn ed-btn--sm" style="cursor:pointer;">' +
                    (sub.photoUrl ? "Ganti Foto" : "Unggah Foto") +
                    '<input type="file" accept="image/*" data-subphoto="1" hidden>' +
                    "</label>" +
                    (sub.photoUrl
                      ? '<button type="button" class="ed-btn ed-btn--sm ed-btn--danger" data-subphoto-clear="1">Hapus Foto</button>'
                      : "") +
                    "</div></div>" +
                    "</div>"
                  );
                })
                .join("")
            : '<div style="font-size:12px;color:var(--ed-muted);text-align:center;padding:8px;">Belum ada sub-tautan. Klik <strong>+ Sub-tautan</strong> untuk menambahkan.</div>';

          bodyHtml =
            '<div class="ed-grid-2">' +
            '<div class="ed-field"><label class="ed-label">Judul Dropdown</label><input class="ed-input" type="text" data-field="title" value="' +
            escapeAttr(item.title || "") +
            '" placeholder="Nama menu dropdown"></div>' +
            '<div class="ed-field"><label class="ed-label">Badge (Opsional)</label><input class="ed-input" type="text" data-field="badge" value="' +
            escapeAttr(item.badge || "") +
            '" placeholder="MENU / INFO"></div>' +
            "</div>" +
            '<div class="ed-grid-2">' +
            '<div class="ed-field"><label class="ed-label">Deskripsi Singkat (Opsional)</label><input class="ed-input" type="text" data-field="subtitle" value="' +
            escapeAttr(item.subtitle || "") +
            '" placeholder="Keterangan di bawah judul"></div>' +
            '<div class="ed-field"><label class="ed-label">Ikon</label><select class="ed-select" data-field="icon">' +
            iconSelectHtml +
            "</select></div>" +
            "</div>" +
            '<div class="ed-subitems-wrap">' +
            '<div class="ed-subitems-head">' +
            '<span class="ed-subitems-title">Daftar Sub-tautan (' +
            subItems.length +
            ")</span>" +
            '<button type="button" class="ed-btn ed-btn--sm" data-add-subitem="1">+ Sub-tautan</button>' +
            "</div>" +
            '<div class="ed-subitems-list">' +
            subHtml +
            "</div></div>" +
            buildHighlightControlHtml(item);
        } else {
          bodyHtml =
            '<div class="ed-grid-2">' +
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
            buildHighlightControlHtml(item);
        }

        const badgeLabel = isHeader
          ? "HEADER SEKSI"
          : isDropdown
            ? "DROPDOWN #" + (idx + 1)
            : "TAUTAN #" + (idx + 1);

        return (
          '<div class="ed-link-item ' +
          (item.active === false ? "is-inactive " : "") +
          (isHeader ? "is-header-item " : "") +
          (isDropdown ? "is-dropdown-item" : "") +
          '" data-index="' +
          idx +
          '">' +
          '<div class="ed-link-item-head">' +
          '<span class="ed-link-item-badge">' +
          badgeLabel +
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
          bodyHtml +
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
          if (field === "featured") {
            if (inputEl.checked && !state.links[idx].highlightStyle) {
              state.links[idx].highlightStyle = "gold";
            }
            const hlRow = cardEl.querySelector('[data-highlight-row="1"]');
            if (hlRow) {
              hlRow.style.display = inputEl.checked ? "" : "none";
            }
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

      // Bind sub-item controls for dropdown
      const addSubBtn = cardEl.querySelector("[data-add-subitem]");
      if (addSubBtn) {
        addSubBtn.addEventListener("click", function () {
          if (!Array.isArray(state.links[idx].items)) state.links[idx].items = [];
          state.links[idx].items.push({
            id: Store.generateId("sub"),
            title: "Sub-tautan " + (state.links[idx].items.length + 1),
            subtitle: "",
            url: "https://",
            active: true
          });
          renderLinksEditor();
          commitChange(true);
          showToast("Sub-tautan ditambahkan");
        });
      }

      cardEl.querySelectorAll(".ed-subitem-card").forEach(function (subCardEl) {
        const sIdx = Number(subCardEl.getAttribute("data-subindex"));
        subCardEl.querySelectorAll("[data-subfield]").forEach(function (subInput) {
          const sField = subInput.getAttribute("data-subfield");
          const evt = subInput.type === "checkbox" ? "change" : "input";
          subInput.addEventListener(evt, function () {
            state.links[idx].items[sIdx][sField] =
              subInput.type === "checkbox" ? subInput.checked : subInput.value;
            if (sField === "active") {
              subCardEl.classList.toggle("is-inactive", !subInput.checked);
            }
            commitChange(true);
          });
        });

        subCardEl.querySelectorAll("[data-submove]").forEach(function (sBtn) {
          sBtn.addEventListener("click", function () {
            const dir = Number(sBtn.getAttribute("data-submove"));
            const arr = state.links[idx].items;
            const target = sIdx + dir;
            if (!Array.isArray(arr) || target < 0 || target >= arr.length) return;
            const temp = arr[sIdx];
            arr[sIdx] = arr[target];
            arr[target] = temp;
            renderLinksEditor();
            commitChange(true);
          });
        });

        const sDelBtn = subCardEl.querySelector("[data-subdelete]");
        if (sDelBtn) {
          sDelBtn.addEventListener("click", function () {
            state.links[idx].items.splice(sIdx, 1);
            renderLinksEditor();
            commitChange(true);
            showToast("Sub-tautan dihapus");
          });
        }

        const photoInput = subCardEl.querySelector("[data-subphoto]");
        if (photoInput) {
          photoInput.addEventListener("change", function (ev) {
            const file = ev.target.files && ev.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (rEv) {
              const img = new Image();
              img.onload = function () {
                const maxSide = 160;
                const ratio = Math.min(maxSide / img.width, maxSide / img.height, 1);
                const canvas = document.createElement("canvas");
                canvas.width = Math.round(img.width * ratio);
                canvas.height = Math.round(img.height * ratio);
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                state.links[idx].items[sIdx].photoUrl = canvas.toDataURL("image/jpeg", 0.82);
                renderLinksEditor();
                commitChange(true);
                showToast("Foto ditambahkan");
              };
              img.src = rEv.target.result;
            };
            reader.readAsDataURL(file);
          });
        }

        const photoClearBtn = subCardEl.querySelector("[data-subphoto-clear]");
        if (photoClearBtn) {
          photoClearBtn.addEventListener("click", function () {
            delete state.links[idx].items[sIdx].photoUrl;
            renderLinksEditor();
            commitChange(true);
            showToast("Foto dihapus");
          });
        }
      });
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

  document.getElementById("btn-add-dropdown").addEventListener("click", function () {
    state.links.push({
      id: Store.generateId("dd"),
      type: "dropdown",
      title: "Menu Dropdown Baru",
      subtitle: "Klik untuk membuka daftar tautan",
      icon: "compass",
      badge: "",
      active: true,
      items: [
        {
          id: Store.generateId("sub"),
          title: "Sub-tautan 1",
          subtitle: "",
          url: "https://",
          active: true
        }
      ]
    });
    renderLinksEditor();
    commitChange(true);
    showToast("Dropdown baru ditambahkan");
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

  const themeHexInputs = {
    bgPrimary: document.getElementById("th-bg-primary-hex"),
    bgSecondary: document.getElementById("th-bg-secondary-hex"),
    surfaceColor: document.getElementById("th-surface-hex"),
    textColor: document.getElementById("th-text-hex"),
    mutedTextColor: document.getElementById("th-muted-hex"),
    accentColor: document.getElementById("th-accent-hex"),
    accentSecondary: document.getElementById("th-accent-2-hex")
  };

  function normalizeHex(val) {
    const raw = String(val || "").trim();
    const withHash = raw.charAt(0) === "#" ? raw : "#" + raw;
    if (/^#[0-9a-fA-F]{6}$/.test(withHash)) return withHash.toUpperCase();
    return null;
  }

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
        state.theme = Object.assign({}, state.theme, preset, {
          presetId: id,
          bgPattern: preset.bgPattern || "none"
        });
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
    themeInputs.cardElevation.value = t.cardElevation === "soft" ? "shadow" : (t.cardElevation || "shadow");
    themeInputs.fontPair.value = t.fontPair || "paramantara";
    themeInputs.showDecorOrbs.checked = t.showDecorOrbs !== false;

    Object.keys(themeHexInputs).forEach(function (key) {
      const hexEl = themeHexInputs[key];
      const colorEl = themeInputs[key];
      if (hexEl && colorEl) {
        hexEl.value = String(colorEl.value || "").toUpperCase();
      }
    });
  }

  Object.keys(themeInputs).forEach(function (key) {
    const el = themeInputs[key];
    if (!el) return;
    const evt = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
    el.addEventListener(evt, function () {
      state.theme[key] = el.type === "checkbox" ? el.checked : el.value;
      if (themeHexInputs[key]) {
        themeHexInputs[key].value = String(el.value || "").toUpperCase();
      }
      state.theme.presetId = "custom";
      renderPresetGrid();
      commitChange(true);
    });
  });

  Object.keys(themeHexInputs).forEach(function (key) {
    const hexEl = themeHexInputs[key];
    if (!hexEl) return;
    hexEl.addEventListener("input", function () {
      const normalized = normalizeHex(hexEl.value);
      if (!normalized) return;
      state.theme[key] = normalized;
      if (themeInputs[key]) themeInputs[key].value = normalized;
      state.theme.presetId = "custom";
      renderPresetGrid();
      commitChange(true);
    });
    hexEl.addEventListener("blur", function () {
      if (themeInputs[key]) {
        hexEl.value = String(themeInputs[key].value || "").toUpperCase();
      }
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

  // ---- Supabase Auth & Cloud Sync ----
  const Cloud = window.ParamantaraCloud;
  const authGate = document.getElementById("ed-auth-gate");
  const authForm = document.getElementById("ed-auth-form");
  const authEmailInput = document.getElementById("auth-email");
  const authPassInput = document.getElementById("auth-password");
  const authErrEl = document.getElementById("ed-auth-error");
  const authSubmitBtn = document.getElementById("btn-auth-submit");
  const authOfflineBtn = document.getElementById("btn-auth-offline");
  const userPillEl = document.getElementById("ed-user-pill");
  const btnAuthOpen = document.getElementById("btn-auth-open");
  const btnAuthLogout = document.getElementById("btn-auth-logout");
  const btnCloudSaveTop = document.getElementById("btn-cloud-save-top");
  const btnCloudSave = document.getElementById("btn-cloud-save");
  const btnCloudPull = document.getElementById("btn-cloud-pull");
  const btnCopySql = document.getElementById("btn-copy-sql");
  const cloudStatusEl = document.getElementById("ed-cloud-status");

  let currentUser = null;
  let lastCloudMeta = null;

  function setCloudStatus(text, tone) {
    cloudStatusEl.textContent = text;
    cloudStatusEl.classList.remove("is-ok", "is-warn");
    if (tone === "ok") cloudStatusEl.classList.add("is-ok");
    if (tone === "warn") cloudStatusEl.classList.add("is-warn");
  }

  function updateAuthUI() {
    if (currentUser) {
      authGate.classList.add("is-hidden");
      userPillEl.style.display = "inline-flex";
      userPillEl.textContent = currentUser.email || "Tim Pengurus";
      btnAuthLogout.style.display = "inline-flex";
      btnAuthOpen.style.display = "none";
      btnCloudSaveTop.disabled = false;
      btnCloudSave.disabled = false;
      btnCloudPull.disabled = false;
    } else {
      userPillEl.style.display = "none";
      btnAuthLogout.style.display = "none";
      btnAuthOpen.style.display = "inline-flex";
      btnCloudSaveTop.disabled = false;
    }
  }

  function formatTimestamp(iso) {
    if (!iso) return "-";
    try {
      return new Date(iso).toLocaleString("id-ID");
    } catch (e) {
      return iso;
    }
  }

  async function pullFromCloud(showNotification) {
    if (!Cloud || !Cloud.isConfigured()) {
      setCloudStatus("Mode offline: SDK Supabase tidak terhubung (cek koneksi internet).", "warn");
      return;
    }
    const res = await Cloud.fetchPublicConfig();
    if (!res.ok) {
      if (res.code === "42P01" || (res.error && res.error.indexOf("linktree_config") !== -1)) {
        setCloudStatus(
          "Tabel 'linktree_config' belum dibuat di Supabase. Klik 'Salin SQL Setup Supabase' lalu jalankan di SQL Editor Supabase.",
          "warn"
        );
      } else {
        setCloudStatus("Gagal membaca cloud: " + (res.error || "Unknown error"), "warn");
      }
      if (showNotification) showToast("Gagal mengambil data cloud");
      return;
    }
    if (!res.data) {
      setCloudStatus(
        "Terhubung ke Supabase, tetapi belum ada data tersimpan di cloud. Klik 'Simpan & Publish ke Cloud' untuk menyimpan data awal.",
        "warn"
      );
      if (showNotification) showToast("Belum ada data di cloud");
      return;
    }
    state = Store.mergeWithDefaults(res.data);
    Store.saveState(state);
    lastCloudMeta = { updatedAt: res.updatedAt, updatedBy: res.updatedBy };
    hydrateAll();
    savePillText.textContent = "Tersinkron ke Cloud";
    setCloudStatus(
      "Tersinkron dengan Cloud • Terakhir dipublish: " +
        formatTimestamp(res.updatedAt) +
        (res.updatedBy ? " oleh " + res.updatedBy : ""),
      "ok"
    );
    if (showNotification) showToast("Data terbaru dari Cloud berhasil dimuat");
  }

  async function saveToCloud() {
    if (!Cloud || !Cloud.isConfigured()) {
      showToast("Koneksi Supabase belum tersedia");
      return;
    }
    if (!currentUser) {
      authGate.classList.remove("is-hidden");
      showToast("Silakan login akun tim terlebih dahulu");
      return;
    }

    btnCloudSaveTop.disabled = true;
    btnCloudSave.disabled = true;
    btnCloudSaveTop.textContent = "Menyimpan...";
    btnCloudSave.textContent = "Menyimpan...";

    const res = await Cloud.saveCloudConfig(state, currentUser.email);

    btnCloudSaveTop.disabled = false;
    btnCloudSave.disabled = false;
    btnCloudSaveTop.textContent = "Simpan ke Cloud";
    btnCloudSave.textContent = "Simpan & Publish ke Cloud";

    if (!res.ok) {
      if (res.code === "42P01" || (res.error && res.error.indexOf("linktree_config") !== -1)) {
        setCloudStatus(
          "Tabel 'linktree_config' belum dibuat di Supabase. Klik 'Salin SQL Setup Supabase' lalu jalankan di SQL Editor Supabase.",
          "warn"
        );
      } else {
        setCloudStatus("Gagal menyimpan ke cloud: " + (res.error || "Periksa RLS/Login"), "warn");
      }
      showToast("Gagal publish ke Cloud");
      return;
    }

    Store.saveState(state);
    savePillText.textContent = "Tersinkron ke Cloud";
    setCloudStatus(
      "Berhasil dipublish ke Cloud • Terakhir disimpan: " +
        formatTimestamp(res.updatedAt) +
        " oleh " +
        (res.updatedBy || currentUser.email),
      "ok"
    );
    showToast("Berhasil disimpan ke Cloud & Halaman View!");
  }

  authForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    authErrEl.classList.remove("is-visible");
    authSubmitBtn.disabled = true;
    authSubmitBtn.textContent = "Memverifikasi...";

    const email = authEmailInput.value.trim();
    const password = authPassInput.value;
    const res = await Cloud.signIn(email, password);

    authSubmitBtn.disabled = false;
    authSubmitBtn.textContent = "Masuk ke Studio";

    if (!res.ok) {
      authErrEl.textContent = "Login gagal: " + (res.error || "Periksa email & password");
      authErrEl.classList.add("is-visible");
      return;
    }

    currentUser = res.user;
    updateAuthUI();
    showToast("Berhasil login sebagai " + currentUser.email);
    await pullFromCloud(false);
  });

  authOfflineBtn.addEventListener("click", function () {
    authGate.classList.add("is-hidden");
    updateAuthUI();
    setCloudStatus("Mode Offline / Lokal: Perubahan hanya tersimpan di browser ini. Login untuk simpan ke Cloud.", "warn");
  });

  btnAuthOpen.addEventListener("click", function () {
    authErrEl.classList.remove("is-visible");
    authGate.classList.remove("is-hidden");
  });

  btnAuthLogout.addEventListener("click", async function () {
    await Cloud.signOut();
    currentUser = null;
    updateAuthUI();
    authGate.classList.remove("is-hidden");
    showToast("Anda telah keluar");
  });

  btnCloudSaveTop.addEventListener("click", saveToCloud);
  btnCloudSave.addEventListener("click", saveToCloud);
  btnCloudPull.addEventListener("click", function () {
    pullFromCloud(true);
  });

  btnCopySql.addEventListener("click", function () {
    if (!Cloud) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(Cloud.SQL_SETUP).then(function () {
        showToast("SQL setup disalin ke clipboard");
      });
    }
  });

  // ---- Cabinet Editor ----
  const cbUnitSelect = document.getElementById("cb-unit-select");
  const cbEditorEl = document.getElementById("ed-cabinet-editor");
  let activeCabinetIdx = 0;

  function renderCabinetEditor() {
    if (!cbUnitSelect || !cbEditorEl) return;
    if (!Array.isArray(state.cabinet)) state.cabinet = [];
    if (state.cabinet.length === 0) {
      cbUnitSelect.innerHTML = "";
      cbEditorEl.innerHTML =
        '<div class="ed-card" style="text-align:center;color:var(--ed-muted);font-size:13px;">Data struktur parlemen kosong. Klik <strong>Reset Default</strong> di tab Publish untuk memuat struktur awal.</div>';
      return;
    }
    if (activeCabinetIdx >= state.cabinet.length) activeCabinetIdx = 0;

    cbUnitSelect.innerHTML = state.cabinet
      .map(function (u, i) {
        return (
          '<option value="' +
          i +
          '"' +
          (i === activeCabinetIdx ? " selected" : "") +
          ">" +
          escapeAttr(u.name || u.shortName || "Struktur " + (i + 1)) +
          "</option>"
        );
      })
      .join("");

    const unit = state.cabinet[activeCabinetIdx];
    const members = Array.isArray(unit.members) ? unit.members : (unit.members = []);
    const programs = Array.isArray(unit.programs) ? unit.programs : (unit.programs = []);
    const missions = Array.isArray(unit.missions) ? unit.missions : (unit.missions = []);

    const membersHtml = members
      .map(function (m, mIdx) {
        return (
          '<div class="ed-subitem-card" data-midx="' +
          mIdx +
          '">' +
          '<div class="ed-subitem-head">' +
          '<span class="ed-subitem-badge">ANGGOTA #' +
          (mIdx + 1) +
          "</span>" +
          '<button type="button" class="ed-icon-btn is-danger" data-mdelete="1" title="Hapus Anggota">✕</button>' +
          "</div>" +
          '<div class="ed-grid-2">' +
          '<div class="ed-field"><label class="ed-label">Nama Lengkap</label><input class="ed-input" type="text" data-mfield="name" value="' +
          escapeAttr(m.name || "") +
          '"></div>' +
          '<div class="ed-field"><label class="ed-label">Jabatan</label><input class="ed-input" type="text" data-mfield="role" value="' +
          escapeAttr(m.role || "") +
          '"></div>' +
          "</div>" +
          '<div class="ed-grid-2">' +
          '<div class="ed-field"><label class="ed-label">NRP (Opsional)</label><input class="ed-input" type="text" data-mfield="nrp" value="' +
          escapeAttr(m.nrp || "") +
          '"></div>' +
          '<div class="ed-field"><label class="ed-label">Motto (Opsional)</label><input class="ed-input" type="text" data-mfield="motto" value="' +
          escapeAttr(m.motto || "") +
          '"></div>' +
          "</div>" +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px;">' +
          (m.photoUrl
            ? '<img src="' +
              escapeAttr(m.photoUrl) +
              '" alt="Foto" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1px solid var(--ed-border);">'
            : "") +
          '<label class="ed-btn ed-btn--sm" style="cursor:pointer;">' +
          (m.photoUrl ? "Ganti Foto" : "Unggah Foto") +
          '<input type="file" accept="image/*" data-mphoto="1" hidden>' +
          "</label>" +
          (m.photoUrl
            ? '<button type="button" class="ed-btn ed-btn--sm" data-mphoto-edit="1">Edit Posisi/Zoom</button>' +
              '<button type="button" class="ed-btn ed-btn--sm ed-btn--danger" data-mphoto-clear="1">Hapus Foto</button>'
            : "") +
          "</div></div>"
        );
      })
      .join("");

    const programsHtml = programs
      .map(function (p, pIdx) {
        return (
          '<div class="ed-subitem-card" data-pidx="' +
          pIdx +
          '">' +
          '<div class="ed-subitem-head">' +
          '<span class="ed-subitem-badge">PROKER / AGENDA #' +
          (pIdx + 1) +
          "</span>" +
          '<button type="button" class="ed-icon-btn is-danger" data-pdelete="1" title="Hapus Proker">✕</button>' +
          "</div>" +
          '<div class="ed-grid-2">' +
          '<div class="ed-field"><label class="ed-label">Kategori</label><select class="ed-select" data-pfield="kind">' +
          '<option value="Program Kerja"' +
          (p.kind !== "Agenda" ? " selected" : "") +
          ">Program Kerja</option>" +
          '<option value="Agenda"' +
          (p.kind === "Agenda" ? " selected" : "") +
          ">Agenda</option>" +
          "</select></div>" +
          '<div class="ed-field"><label class="ed-label">Waktu Pelaksanaan</label><input class="ed-input" type="text" data-pfield="time" value="' +
          escapeAttr(p.time || "") +
          '"></div>' +
          "</div>" +
          '<div class="ed-grid-2">' +
          '<div class="ed-field"><label class="ed-label">Nama Proker / Agenda</label><input class="ed-input" type="text" data-pfield="title" value="' +
          escapeAttr(p.title || "") +
          '"></div>' +
          '<div class="ed-field"><label class="ed-label">Penanggung Jawab (PIC)</label><input class="ed-input" type="text" data-pfield="pic" value="' +
          escapeAttr(p.pic || "") +
          '"></div>' +
          "</div>" +
          '<div class="ed-field"><label class="ed-label">Deskripsi Singkat</label><input class="ed-input" type="text" data-pfield="description" value="' +
          escapeAttr(p.description || "") +
          '"></div>' +
          "</div>"
        );
      })
      .join("");

    cbEditorEl.innerHTML =
      '<div class="ed-card">' +
      '<h3 class="ed-card-title">Informasi &amp; Visi Misi</h3>' +
      '<div class="ed-field"><label class="ed-label">Nama Struktur</label><input class="ed-input" type="text" data-ufield="name" value="' +
      escapeAttr(unit.name || "") +
      '"></div>' +
      '<div class="ed-field"><label class="ed-label">Deskripsi Singkat</label><input class="ed-input" type="text" data-ufield="description" value="' +
      escapeAttr(unit.description || "") +
      '"></div>' +
      '<div class="ed-field"><label class="ed-label">Visi</label><textarea class="ed-textarea" data-ufield="vision">' +
      escapeAttr(unit.vision || "") +
      "</textarea></div>" +
      '<div class="ed-field"><label class="ed-label">Misi (1 baris = 1 poin)</label><textarea class="ed-textarea" data-umissions="1">' +
      escapeAttr(missions.join("\n")) +
      "</textarea></div>" +
      "</div>" +
      '<div class="ed-card">' +
      '<div class="ed-toolbar" style="margin-bottom:12px;">' +
      '<h3 class="ed-card-title" style="margin:0;">Pengurus &amp; Anggota (' +
      members.length +
      ")</h3>" +
      '<button id="btn-cb-add-member" type="button" class="ed-btn ed-btn--primary ed-btn--sm">+ Tambah Anggota</button>' +
      "</div>" +
      '<div class="ed-subitems-list">' +
      (membersHtml || '<div style="font-size:12.5px;color:var(--ed-muted);">Belum ada anggota.</div>') +
      "</div></div>" +
      '<div class="ed-card">' +
      '<div class="ed-toolbar" style="margin-bottom:12px;">' +
      '<h3 class="ed-card-title" style="margin:0;">Program Kerja &amp; Agenda (' +
      programs.length +
      ")</h3>" +
      '<button id="btn-cb-add-proker" type="button" class="ed-btn ed-btn--primary ed-btn--sm">+ Tambah Proker</button>' +
      "</div>" +
      '<div class="ed-subitems-list">' +
      (programsHtml || '<div style="font-size:12.5px;color:var(--ed-muted);">Belum ada program kerja.</div>') +
      "</div></div>";

    cbEditorEl.querySelectorAll("[data-ufield]").forEach(function (el) {
      el.addEventListener("input", function () {
        unit[el.getAttribute("data-ufield")] = el.value;
        commitChange(true);
      });
    });

    const missionsEl = cbEditorEl.querySelector("[data-umissions]");
    if (missionsEl) {
      missionsEl.addEventListener("input", function () {
        unit.missions = missionsEl.value
          .split(/\r?\n/)
          .map(function (s) { return s.trim(); })
          .filter(Boolean);
        commitChange(true);
      });
    }

    const addMemBtn = document.getElementById("btn-cb-add-member");
    if (addMemBtn) {
      addMemBtn.addEventListener("click", function () {
        members.push({
          id: Store.generateId("mem"),
          name: "Nama Anggota Baru",
          role: "Anggota",
          nrp: "",
          motto: "",
          photoUrl: ""
        });
        renderCabinetEditor();
        commitChange(true);
      });
    }

    const addProkBtn = document.getElementById("btn-cb-add-proker");
    if (addProkBtn) {
      addProkBtn.addEventListener("click", function () {
        programs.push({
          kind: "Program Kerja",
          title: "Program Kerja Baru",
          time: "",
          pic: "",
          description: ""
        });
        renderCabinetEditor();
        commitChange(true);
      });
    }

    cbEditorEl.querySelectorAll("[data-midx]").forEach(function (card) {
      const mIdx = Number(card.getAttribute("data-midx"));
      card.querySelectorAll("[data-mfield]").forEach(function (inp) {
        inp.addEventListener("input", function () {
          members[mIdx][inp.getAttribute("data-mfield")] = inp.value;
          commitChange(true);
        });
      });
      const mDel = card.querySelector("[data-mdelete]");
      if (mDel) {
        mDel.addEventListener("click", function () {
          members.splice(mIdx, 1);
          renderCabinetEditor();
          commitChange(true);
        });
      }
      const mPhoto = card.querySelector("[data-mphoto]");
      if (mPhoto) {
        mPhoto.addEventListener("change", function (ev) {
          const file = ev.target.files && ev.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = function (rEv) {
            const rawUrl = rEv.target.result;
            const memberKey = members[mIdx].id || String(mIdx);
            rawPhotoCache[memberKey] = rawUrl;
            openPhotoCropper(rawUrl, function (croppedUrl) {
              members[mIdx].photoUrl = croppedUrl;
              renderCabinetEditor();
              commitChange(true);
              showToast("Foto anggota diperbarui");
            });
          };
          reader.readAsDataURL(file);
        });
      }
      const mEditPhoto = card.querySelector("[data-mphoto-edit]");
      if (mEditPhoto) {
        mEditPhoto.addEventListener("click", function () {
          const memberKey = members[mIdx].id || String(mIdx);
          const srcUrl = rawPhotoCache[memberKey] || members[mIdx].photoUrl;
          if (!srcUrl) return;
          openPhotoCropper(srcUrl, function (croppedUrl) {
            members[mIdx].photoUrl = croppedUrl;
            renderCabinetEditor();
            commitChange(true);
            showToast("Posisi & ukuran foto diperbarui");
          });
        });
      }
      const mClear = card.querySelector("[data-mphoto-clear]");
      if (mClear) {
        mClear.addEventListener("click", function () {
          const memberKey = members[mIdx].id || String(mIdx);
          delete rawPhotoCache[memberKey];
          members[mIdx].photoUrl = "";
          renderCabinetEditor();
          commitChange(true);
        });
      }
    });

    cbEditorEl.querySelectorAll("[data-pidx]").forEach(function (card) {
      const pIdx = Number(card.getAttribute("data-pidx"));
      card.querySelectorAll("[data-pfield]").forEach(function (inp) {
        const evt = inp.tagName === "SELECT" ? "change" : "input";
        inp.addEventListener(evt, function () {
          programs[pIdx][inp.getAttribute("data-pfield")] = inp.value;
          commitChange(true);
        });
      });
      const pDel = card.querySelector("[data-pdelete]");
      if (pDel) {
        pDel.addEventListener("click", function () {
          programs.splice(pIdx, 1);
          renderCabinetEditor();
          commitChange(true);
        });
      }
    });
  }

  if (cbUnitSelect) {
    cbUnitSelect.addEventListener("change", function () {
      activeCabinetIdx = Number(cbUnitSelect.value) || 0;
      renderCabinetEditor();
    });
  }

  function hydrateAll() {
    syncProfileForm();
    renderLinksEditor();
    renderCabinetEditor();
    renderSocialsEditor();
    renderPresetGrid();
    syncThemeForm();
    renderPreview();
  }

  const rawPhotoCache = {};
  const cropState = {
    img: null,
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
    baseScale: 1,
    onApply: null,
    initialized: false,
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  };

  function renderCropCanvas() {
    const canvas = document.getElementById("ed-crop-canvas");
    if (!canvas || !cropState.img) return;
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = "#0c121a";
    ctx.fillRect(0, 0, size, size);

    const scale = cropState.baseScale * cropState.zoom;
    const drawW = cropState.img.width * scale;
    const drawH = cropState.img.height * scale;
    const cx = size / 2 + cropState.offsetX;
    const cy = size / 2 + cropState.offsetY;
    ctx.drawImage(cropState.img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);

    const zoomLabel = document.getElementById("ed-crop-zoom-label");
    const zoomInput = document.getElementById("ed-crop-zoom");
    if (zoomLabel) zoomLabel.textContent = Math.round(cropState.zoom * 100) + "%";
    if (zoomInput) zoomInput.value = String(cropState.zoom);
  }

  function closePhotoCropper() {
    const modal = document.getElementById("ed-crop-modal");
    if (modal) modal.classList.add("is-hidden");
    cropState.img = null;
    cropState.onApply = null;
    cropState.dragging = false;
  }

  function initPhotoCropperControls() {
    if (cropState.initialized) return;
    cropState.initialized = true;

    const modal = document.getElementById("ed-crop-modal");
    const stage = document.getElementById("ed-crop-stage");
    const zoomInput = document.getElementById("ed-crop-zoom");
    const zoomInBtn = document.getElementById("ed-crop-zoom-in");
    const zoomOutBtn = document.getElementById("ed-crop-zoom-out");
    const resetBtn = document.getElementById("ed-crop-reset");
    const closeBtn = document.getElementById("ed-crop-close");
    const cancelBtn = document.getElementById("ed-crop-cancel");
    const applyBtn = document.getElementById("ed-crop-apply");

    function setZoom(nextZoom) {
      cropState.zoom = Math.max(1, Math.min(3, Number(nextZoom) || 1));
      renderCropCanvas();
    }

    if (zoomInput) {
      zoomInput.addEventListener("input", function () {
        setZoom(zoomInput.value);
      });
    }
    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", function () {
        setZoom(cropState.zoom + 0.12);
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", function () {
        setZoom(cropState.zoom - 0.12);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        cropState.zoom = 1;
        cropState.offsetX = 0;
        cropState.offsetY = 0;
        renderCropCanvas();
      });
    }

    if (modal) {
      modal.querySelectorAll("[data-crop-move]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const parts = String(btn.getAttribute("data-crop-move") || "0,0").split(",");
          cropState.offsetX += Number(parts[0]) || 0;
          cropState.offsetY += Number(parts[1]) || 0;
          renderCropCanvas();
        });
      });
    }

    if (stage) {
      stage.addEventListener("pointerdown", function (ev) {
        if (!cropState.img) return;
        cropState.dragging = true;
        cropState.startX = ev.clientX;
        cropState.startY = ev.clientY;
        cropState.origX = cropState.offsetX;
        cropState.origY = cropState.offsetY;
        if (stage.setPointerCapture) stage.setPointerCapture(ev.pointerId);
      });
      stage.addEventListener("pointermove", function (ev) {
        if (!cropState.dragging) return;
        cropState.offsetX = cropState.origX + (ev.clientX - cropState.startX);
        cropState.offsetY = cropState.origY + (ev.clientY - cropState.startY);
        renderCropCanvas();
      });
      function endDrag() {
        cropState.dragging = false;
      }
      stage.addEventListener("pointerup", endDrag);
      stage.addEventListener("pointercancel", endDrag);
    }

    if (closeBtn) closeBtn.addEventListener("click", closePhotoCropper);
    if (cancelBtn) cancelBtn.addEventListener("click", closePhotoCropper);
    if (applyBtn) {
      applyBtn.addEventListener("click", function () {
        if (!cropState.img || typeof cropState.onApply !== "function") return;
        // Crop tepat pada area lingkaran frame preview (.ed-crop-ring inset:12px -> 216x216)
        const stageSize = 240;
        const ringInset = 12;
        const ringSize = stageSize - ringInset * 2;
        const outSize = 240;
        const outRatio = outSize / ringSize;

        const outCanvas = document.createElement("canvas");
        outCanvas.width = outSize;
        outCanvas.height = outSize;
        const outCtx = outCanvas.getContext("2d");
        outCtx.fillStyle = "#0c121a";
        outCtx.fillRect(0, 0, outSize, outSize);

        const scale = cropState.baseScale * cropState.zoom * outRatio;
        const drawW = cropState.img.width * scale;
        const drawH = cropState.img.height * scale;
        const cx = (stageSize / 2 + cropState.offsetX - ringInset) * outRatio;
        const cy = (stageSize / 2 + cropState.offsetY - ringInset) * outRatio;
        outCtx.drawImage(cropState.img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);

        const cb = cropState.onApply;
        const resultUrl = outCanvas.toDataURL("image/jpeg", 0.85);
        closePhotoCropper();
        cb(resultUrl);
      });
    }
  }

  /**
   * Buka modal editor foto (zoom & geser posisi) dengan preview frame lingkaran.
   */
  function openPhotoCropper(srcDataUrl, onApply) {
    const modal = document.getElementById("ed-crop-modal");
    if (!modal || !srcDataUrl) return;
    initPhotoCropperControls();

    const img = new Image();
    img.onload = function () {
      const stageSize = 240;
      cropState.img = img;
      cropState.baseScale = Math.max(stageSize / img.width, stageSize / img.height);
      cropState.zoom = 1;
      cropState.offsetX = 0;
      cropState.offsetY = 0;
      cropState.onApply = onApply;
      modal.classList.remove("is-hidden");
      renderCropCanvas();
    };
    img.onerror = function () {
      showToast("Gagal memuat gambar untuk diedit");
    };
    img.src = srcDataUrl;
  }

  hydrateAll();

  // Cek sesi login Supabase saat halaman dibuka
  (async function initAuth() {
    if (!Cloud || !Cloud.isConfigured()) {
      authGate.classList.add("is-hidden");
      updateAuthUI();
      setCloudStatus("Koneksi internet / SDK Supabase tidak tersedia. Berjalan dalam mode lokal.", "warn");
      return;
    }
    const sessionRes = await Cloud.getSession();
    if (sessionRes && sessionRes.user) {
      currentUser = sessionRes.user;
      updateAuthUI();
      await pullFromCloud(false);
    } else {
      updateAuthUI();
      setCloudStatus("Belum login. Silakan login akun tim untuk sinkronisasi ke Cloud.", "warn");
    }
  })();
})();
