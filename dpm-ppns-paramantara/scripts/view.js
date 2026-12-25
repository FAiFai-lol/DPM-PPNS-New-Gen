/**
 * Shared View Renderer & SVG Icons untuk DPM PPNS — Parlemen Paramantara.
 * Digunakan oleh index.html (halaman View publik) dan editor.html (live preview).
 */
(function (global) {
  const ICONS = {
    megaphone:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
    book:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    instagram:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    tiktok:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
    youtube:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3v6z"/></svg>',
    whatsapp:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    mail:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    globe:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    file:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>',
    calendar:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>',
    users:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    compass:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    link:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    share:
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>',
    dots:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
    chevron:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    external:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>'
  };

  function getIconSvg(name) {
    return ICONS[name] || ICONS.link;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "#";
    if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
    return "https://" + trimmed;
  }

  function applyThemeVars(targetEl, theme) {
    if (!targetEl || !theme) return;
    const radiusMap = {
      pill: "999px",
      rounded: "16px",
      sharp: "6px"
    };
    const fontDisplayMap = {
      paramantara: '"Cinzel", "Cormorant Garamond", Georgia, serif',
      modern: '"Plus Jakarta Sans", -apple-system, sans-serif',
      classic: '"DM Sans", -apple-system, sans-serif'
    };
    const fontBodyMap = {
      paramantara: '"Plus Jakarta Sans", "DM Sans", -apple-system, sans-serif',
      modern: '"Plus Jakarta Sans", -apple-system, sans-serif',
      classic: '"DM Sans", -apple-system, sans-serif'
    };

    targetEl.style.setProperty("--pm-bg-primary", theme.bgPrimary || "#FAF7F2");
    targetEl.style.setProperty("--pm-bg-secondary", theme.bgSecondary || "#EDE7DC");
    targetEl.style.setProperty("--pm-surface", theme.surfaceColor || "#FFFFFF");
    targetEl.style.setProperty("--pm-text", theme.textColor || "#233642");
    targetEl.style.setProperty("--pm-muted", theme.mutedTextColor || "#5E6B75");
    targetEl.style.setProperty("--pm-accent", theme.accentColor || "#C4893B");
    targetEl.style.setProperty("--pm-accent-2", theme.accentSecondary || "#355C70");
    targetEl.style.setProperty("--pm-radius", radiusMap[theme.buttonStyle] || "999px");
    targetEl.style.setProperty("--pm-font-display", fontDisplayMap[theme.fontPair] || fontDisplayMap.paramantara);
    targetEl.style.setProperty("--pm-font-body", fontBodyMap[theme.fontPair] || fontBodyMap.paramantara);

    targetEl.classList.toggle("is-gradient", theme.bgMode !== "solid");
    targetEl.classList.toggle(
      "bg-ocean-anchor",
      theme.bgPattern === "ocean-anchor" || theme.presetId === "maritime-anchor"
    );
  }

  function render(container, state, options) {
    if (!container || !state) return;
    const opts = options || {};
    const profile = state.profile || {};
    const theme = state.theme || {};
    const links = Array.isArray(state.links) ? state.links : [];
    const socials = Array.isArray(state.socials) ? state.socials : [];

    applyThemeVars(container, theme);

    const activeLinks = links.filter(function (item) {
      return item && item.active !== false;
    });
    const activeSocials = socials.filter(function (item) {
      return item && item.active !== false && item.url;
    });

    const avatarShapeClass =
      profile.avatarShape === "rounded"
        ? "shape-rounded"
        : profile.avatarShape === "clean"
          ? "shape-clean"
          : "shape-circle";

    const btnShapeClass =
      theme.buttonStyle === "rounded"
        ? "shape-rounded"
        : theme.buttonStyle === "sharp"
          ? "shape-sharp"
          : "shape-pill";

    const elevationClass =
      theme.cardElevation === "flat"
        ? "elevation-flat"
        : theme.cardElevation === "glass"
          ? "elevation-glass"
          : "elevation-soft";

    const HIGHLIGHT_STYLES = {
      gold: "highlight-gold",
      filled: "highlight-filled",
      contrast: "highlight-contrast",
      glow: "highlight-glow",
      pulse: "highlight-pulse",
      stripe: "highlight-stripe"
    };

    function getFeaturedClass(item) {
      if (!item || !item.featured) return "";
      const styleClass = HIGHLIGHT_STYLES[item.highlightStyle] || "highlight-gold";
      return "is-featured " + styleClass;
    }

    const openIds = container._pmOpenDropdowns || new Set();
    container._pmOpenDropdowns = openIds;

    let html = "";

    if (theme.showDecorOrbs !== false) {
      html +=
        '<div class="pm-decor-layer" aria-hidden="true">' +
        '<div class="pm-decor-orb pm-decor-orb--1"></div>' +
        '<div class="pm-decor-orb pm-decor-orb--2"></div>' +
        '<div class="pm-decor-ring"></div>' +
        "</div>";
    }

    html += '<div class="pm-container">';

    // Top bar
    html += '<div class="pm-topbar">';
    if (profile.showInstitutionalBar !== false) {
      html += '<div class="pm-inst-pill">';
      if (profile.showPpnsLogo !== false || profile.showDpmLogo !== false) {
        html += '<div class="pm-inst-logos">';
        if (profile.showPpnsLogo !== false) {
          html += '<img class="pm-inst-logo" src="assets/logo-ppns.png" alt="Logo PPNS">';
        }
        if (profile.showDpmLogo !== false) {
          html += '<img class="pm-inst-logo" src="assets/logo-dpm-ppns.png" alt="Logo DPM PPNS">';
        }
        html += "</div>";
      }
      html += '<span class="pm-inst-text">DPM PPNS</span>';
      html += "</div>";
    }
    html +=
      '<button type="button" class="pm-share-btn" data-action="share-profile" aria-label="Bagikan Halaman">' +
      ICONS.share +
      "</button>";
    html += "</div>";

    // Hero
    html += '<header class="pm-hero">';
    html += '<div class="pm-avatar-wrap ' + avatarShapeClass + '">';
    html += '<div class="pm-avatar-inner">';
    html +=
      '<img class="pm-avatar-img" src="' +
      escapeHtml(profile.avatarUrl || "assets/logo-paramantara.png") +
      '" alt="' +
      escapeHtml(profile.title || "PARAMANTARA") +
      '">';
    html += "</div></div>";

    if (profile.period) {
      html +=
        '<div class="pm-period-chip"><span class="pm-period-dot"></span><span>' +
        escapeHtml(profile.period) +
        "</span></div>";
    }

    html += '<h1 class="pm-title">' + escapeHtml(profile.title || "PARAMANTARA") + "</h1>";
    if (profile.subtitle) {
      html += '<p class="pm-subtitle">' + escapeHtml(profile.subtitle) + "</p>";
    }
    if (profile.bio) {
      html += '<p class="pm-bio">' + escapeHtml(profile.bio) + "</p>";
    }

    if (activeSocials.length > 0) {
      html += '<div class="pm-social-row">';
      activeSocials.forEach(function (soc) {
        const href = sanitizeUrl(soc.url);
        html +=
          '<a class="pm-social-chip" href="' +
          escapeHtml(href) +
          '" target="_blank" rel="noopener noreferrer" aria-label="' +
          escapeHtml(soc.label || soc.platform) +
          '" title="' +
          escapeHtml(soc.label || soc.platform) +
          '">' +
          getIconSvg(soc.platform) +
          "</a>";
      });
      html += "</div>";
    }
    html += "</header>";

    // Links Stack
    html += '<main class="pm-links-stack">';
    if (activeLinks.length === 0) {
      html +=
        '<div style="text-align:center;padding:24px;border-radius:16px;border:1px dashed rgba(120,120,120,0.3);font-size:13px;opacity:0.75;">Belum ada tautan aktif.</div>';
    } else {
      activeLinks.forEach(function (item) {
        if (item.type === "header") {
          html += '<div class="pm-section-header">' + escapeHtml(item.title) + "</div>";
          return;
        }

        if (item.type === "dropdown") {
          const ddId = item.id || item.title || "dropdown";
          const isOpen = openIds.has(ddId);
          const subItems = (Array.isArray(item.items) ? item.items : []).filter(function (sub) {
            return sub && sub.active !== false;
          });
          html += '<div class="pm-dropdown' + (isOpen ? " is-open" : "") + '" data-dropdown-id="' + escapeHtml(ddId) + '">';
          html +=
            '<button type="button" class="pm-link-card pm-dropdown-trigger ' +
            btnShapeClass +
            " " +
            elevationClass +
            " " +
            getFeaturedClass(item) +
            '" data-action="toggle-dropdown" aria-expanded="' +
            (isOpen ? "true" : "false") +
            '">';
          html += '<span class="pm-link-icon">' + getIconSvg(item.icon || "link") + "</span>";
          html += '<span class="pm-link-body">';
          html += '<span class="pm-link-title-row">';
          html += '<span class="pm-link-title">' + escapeHtml(item.title || "Menu Tautan") + "</span>";
          if (item.badge) {
            html += '<span class="pm-link-badge">' + escapeHtml(item.badge) + "</span>";
          }
          html += "</span>";
          if (item.subtitle) {
            html += '<span class="pm-link-subtitle">' + escapeHtml(item.subtitle) + "</span>";
          }
          html += "</span>";
          html += '<span class="pm-dropdown-chevron" aria-hidden="true">' + ICONS.chevron + "</span>";
          html += "</button>";

          html += '<div class="pm-dropdown-panel"><div class="pm-dropdown-panel-inner"><div class="pm-dropdown-list">';
          if (subItems.length === 0) {
            html += '<div class="pm-dropdown-empty">Belum ada sub-tautan aktif.</div>';
          } else {
            subItems.forEach(function (sub) {
              // Nested sub-dropdown (Level 2: misalnya Komisi 1-6 di dalam KOMISI, atau Biro di dalam BIRO)
              if (Array.isArray(sub.items) && sub.items.length > 0) {
                const subId = sub.id || sub.title || "subdd";
                const subOpen = openIds.has(subId);
                const nestedItems = sub.items.filter(function (c) {
                  return c && c.active !== false;
                });
                html +=
                  '<div class="pm-subdropdown' +
                  (subOpen ? " is-open" : "") +
                  '" data-dropdown-id="' +
                  escapeHtml(subId) +
                  '">';
                html +=
                  '<button type="button" class="pm-sublink-card pm-subdropdown-trigger ' +
                  btnShapeClass +
                  " " +
                  elevationClass +
                  '" data-action="toggle-subdropdown" aria-expanded="' +
                  (subOpen ? "true" : "false") +
                  '">';
                html += '<span class="pm-sublink-body">';
                html += '<span class="pm-sublink-title">' + escapeHtml(sub.title || "Sub-menu") + "</span>";
                if (sub.subtitle) {
                  html += '<span class="pm-sublink-subtitle">' + escapeHtml(sub.subtitle) + "</span>";
                }
                html += "</span>";
                html += '<span class="pm-subdropdown-chevron" aria-hidden="true">' + ICONS.chevron + "</span>";
                html += "</button>";
                html += '<div class="pm-subdropdown-panel"><div class="pm-subdropdown-panel-inner"><div class="pm-subdropdown-list">';
                nestedItems.forEach(function (child) {
                  const rawChildUrl = String(child.url || "").trim();
                  const childHasUrl = Boolean(rawChildUrl && rawChildUrl !== "#");
                  const isInternalChild = childHasUrl && !/^(https?:|mailto:|tel:)/i.test(rawChildUrl);
                  const childUrl = childHasUrl ? (isInternalChild ? rawChildUrl : sanitizeUrl(rawChildUrl)) : "";
                  const childTag = childHasUrl ? "a" : "div";
                  const childAttrs = childHasUrl
                    ? ' href="' +
                      escapeHtml(childUrl) +
                      '"' +
                      (isInternalChild ? "" : ' target="_blank" rel="noopener noreferrer"')
                    : "";
                  html +=
                    "<" +
                    childTag +
                    ' class="pm-sublink-card ' +
                    btnShapeClass +
                    " " +
                    elevationClass +
                    (childHasUrl ? "" : " is-info") +
                    '"' +
                    childAttrs +
                    ">";
                  html += '<span class="pm-sublink-body">';
                  html += '<span class="pm-sublink-title">' + escapeHtml(child.title || "Detail") + "</span>";
                  if (child.subtitle) {
                    html += '<span class="pm-sublink-subtitle">' + escapeHtml(child.subtitle) + "</span>";
                  }
                  html += "</span>";
                  if (childHasUrl) {
                    html += '<span class="pm-sublink-actions">' + ICONS.external + "</span>";
                  }
                  html += "</" + childTag + ">";
                });
                html += "</div></div></div>";
                html += "</div>";
                return;
              }

              const rawUrl = String(sub.url || "").trim();
              const hasUrl = Boolean(rawUrl && rawUrl !== "#");
              const isInternal = hasUrl && !/^(https?:|mailto:|tel:)/i.test(rawUrl);
              const subUrl = hasUrl ? (isInternal ? rawUrl : sanitizeUrl(rawUrl)) : "";
              const tag = hasUrl ? "a" : "div";
              const attrs = hasUrl
                ? ' href="' +
                  escapeHtml(subUrl) +
                  '"' +
                  (isInternal ? "" : ' target="_blank" rel="noopener noreferrer"')
                : "";

              html +=
                "<" +
                tag +
                ' class="pm-sublink-card ' +
                btnShapeClass +
                " " +
                elevationClass +
                (hasUrl ? "" : " is-info") +
                '"' +
                attrs +
                ">";
              if (sub.photoUrl) {
                html +=
                  '<img class="pm-sublink-photo" src="' +
                  escapeHtml(sub.photoUrl) +
                  '" alt="' +
                  escapeHtml(sub.title || "Foto") +
                  '">';
              }
              html += '<span class="pm-sublink-body">';
              html += '<span class="pm-sublink-title">' + escapeHtml(sub.title || "Sub-tautan") + "</span>";
              if (sub.subtitle) {
                html += '<span class="pm-sublink-subtitle">' + escapeHtml(sub.subtitle) + "</span>";
              }
              html += "</span>";
              if (hasUrl) {
                html += '<span class="pm-sublink-actions">';
                if (!isInternal) {
                  html +=
                    '<button type="button" class="pm-link-more" data-action="share-link" data-url="' +
                    escapeHtml(subUrl) +
                    '" data-title="' +
                    escapeHtml(sub.title || "Sub-tautan") +
                    '" aria-label="Salin atau bagikan tautan">' +
                    ICONS.dots +
                    "</button>";
                }
                html += ICONS.external;
                html += "</span>";
              }
              html += "</" + tag + ">";
            });
          }
          html += "</div></div></div>";
          html += "</div>";
          return;
        }

        const safeUrl = sanitizeUrl(item.url);
        const featuredClass = getFeaturedClass(item);
        html +=
          '<a class="pm-link-card ' +
          btnShapeClass +
          " " +
          elevationClass +
          " " +
          featuredClass +
          '" href="' +
          escapeHtml(safeUrl) +
          '" target="_blank" rel="noopener noreferrer">';
        html += '<span class="pm-link-icon">' + getIconSvg(item.icon || "link") + "</span>";
        html += '<span class="pm-link-body">';
        html += '<span class="pm-link-title-row">';
        html += '<span class="pm-link-title">' + escapeHtml(item.title || "Tautan") + "</span>";
        if (item.badge) {
          html += '<span class="pm-link-badge">' + escapeHtml(item.badge) + "</span>";
        }
        html += "</span>";
        if (item.subtitle) {
          html += '<span class="pm-link-subtitle">' + escapeHtml(item.subtitle) + "</span>";
        }
        html += "</span>";
        html +=
          '<button type="button" class="pm-link-more" data-action="share-link" data-url="' +
          escapeHtml(safeUrl) +
          '" data-title="' +
          escapeHtml(item.title || "Tautan") +
          '" aria-label="Salin atau bagikan tautan">' +
          ICONS.dots +
          "</button>";
        html += "</a>";
      });
    }
    html += "</main>";

    // Footer
    html += '<footer class="pm-footer">';
    if (profile.showPpnsLogo !== false || profile.showDpmLogo !== false) {
      html += '<div class="pm-footer-logos">';
      if (profile.showPpnsLogo !== false) {
        html +=
          '<span class="pm-footer-logo-badge"><img src="assets/logo-ppns.png" alt="PPNS">PPNS</span>';
      }
      if (profile.showDpmLogo !== false) {
        html +=
          '<span class="pm-footer-logo-badge"><img src="assets/logo-dpm-ppns.png" alt="DPM PPNS">DPM PPNS</span>';
      }
      html += "</div>";
    }
    if (profile.footerText) {
      html += '<p class="pm-footer-text">' + escapeHtml(profile.footerText) + "</p>";
    }
    html += "</footer>";

    html += "</div>"; // end .pm-container

    container.innerHTML = html;

    // Bind dropdown accordion (aktif di View maupun Live Preview)
    container.querySelectorAll('[data-action="toggle-dropdown"]').forEach(function (triggerBtn) {
      triggerBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const ddEl = triggerBtn.closest(".pm-dropdown");
        if (!ddEl) return;
        const ddId = ddEl.getAttribute("data-dropdown-id");
        const willOpen = !ddEl.classList.contains("is-open");
        ddEl.classList.toggle("is-open", willOpen);
        triggerBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        if (ddId) {
          if (willOpen) openIds.add(ddId);
          else openIds.delete(ddId);
        }
      });
    });

    // Bind nested sub-dropdown (Level 2)
    container.querySelectorAll('[data-action="toggle-subdropdown"]').forEach(function (triggerBtn) {
      triggerBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const subEl = triggerBtn.closest(".pm-subdropdown");
        if (!subEl) return;
        const subId = subEl.getAttribute("data-dropdown-id");
        const willOpen = !subEl.classList.contains("is-open");
        subEl.classList.toggle("is-open", willOpen);
        triggerBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        if (subId) {
          if (willOpen) openIds.add(subId);
          else openIds.delete(subId);
        }
      });
    });

    // Bind share actions
    if (!opts.disableActions) {
      const shareProfileBtn = container.querySelector('[data-action="share-profile"]');
      if (shareProfileBtn && typeof opts.onShareProfile === "function") {
        shareProfileBtn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          opts.onShareProfile();
        });
      }

      container.querySelectorAll('[data-action="share-link"]').forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (typeof opts.onShareLink === "function") {
            opts.onShareLink(btn.getAttribute("data-title"), btn.getAttribute("data-url"));
          }
        });
      });
    } else {
      container.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
        });
      });
    }
  }

  global.ParamantaraView = {
    ICONS: ICONS,
    getIconSvg: getIconSvg,
    applyThemeVars: applyThemeVars,
    render: render
  };
})(window);
