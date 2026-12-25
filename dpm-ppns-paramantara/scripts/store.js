/**
 * Store & Theme Presets untuk DPM PPNS — Parlemen Paramantara.
 * Berfungsi di protokol file:// maupun http(s):// tanpa build step.
 */
(function (global) {
  const STORAGE_KEY = "dpm_ppns_paramantara_state_v1";

  const THEME_PRESETS = {
    "paramantara-ivory": {
      name: "Ivory Gold",
      description: "Krem mutiara hangat dengan aksen biru baja & emas perunggu",
      bgMode: "gradient",
      bgPattern: "none",
      bgPrimary: "#FAF7F2",
      bgSecondary: "#EDE7DC",
      surfaceColor: "#FFFFFF",
      textColor: "#233642",
      mutedTextColor: "#5E6B75",
      accentColor: "#C4893B",
      accentSecondary: "#355C70",
      buttonStyle: "pill",
      cardElevation: "shadow",
      fontPair: "paramantara",
      showDecorOrbs: true
    },
    "paramantara-royal": {
      name: "Royal Night",
      description: "Gelap elegan biru malam & plum dengan kilau emas",
      bgMode: "gradient",
      bgPattern: "none",
      bgPrimary: "#182733",
      bgSecondary: "#2B1E2B",
      surfaceColor: "#223342",
      textColor: "#F8F5EF",
      mutedTextColor: "#B7C4CE",
      accentColor: "#DFA652",
      accentSecondary: "#5A8CA6",
      buttonStyle: "pill",
      cardElevation: "glass",
      fontPair: "paramantara",
      showDecorOrbs: true
    },
    "maritime-cobalt": {
      name: "Maritime Cobalt",
      description: "Nuansa biru maritim PPNS yang cerah, tegas, dan modern",
      bgMode: "gradient",
      bgPattern: "none",
      bgPrimary: "#EEF5FA",
      bgSecondary: "#DCEAF5",
      surfaceColor: "#FFFFFF",
      textColor: "#0F2942",
      mutedTextColor: "#4D6982",
      accentColor: "#0074C2",
      accentSecondary: "#EB7C24",
      buttonStyle: "rounded",
      cardElevation: "shadow",
      fontPair: "modern",
      showDecorOrbs: true
    },
    "maritime-anchor": {
      name: "Samudra & Jangkar",
      description: "Latar laut biru maritim dengan siluet jangkar dan ombak",
      bgMode: "gradient",
      bgPattern: "ocean-anchor",
      bgPrimary: "#0A2342",
      bgSecondary: "#14487A",
      surfaceColor: "#10325A",
      textColor: "#F4F9FD",
      mutedTextColor: "#B8D3EB",
      accentColor: "#E5A93C",
      accentSecondary: "#63C7FF",
      buttonStyle: "rounded",
      cardElevation: "glass",
      fontPair: "paramantara",
      showDecorOrbs: true
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function normalizeLinkItem(item) {
    if (!item || typeof item !== "object") return item;
    if (item.type === "dropdown") {
      return Object.assign({}, item, {
        items: Array.isArray(item.items) ? item.items : []
      });
    }
    return item;
  }

  function mergeWithDefaults(parsed) {
    const defaults = deepClone(global.PARAMANTARA_DEFAULT_DATA);
    if (!parsed || typeof parsed !== "object") return defaults;

    const rawLinks = Array.isArray(parsed.links) ? parsed.links : defaults.links;

    return {
      version: defaults.version,
      profile: Object.assign({}, defaults.profile, parsed.profile || {}),
      theme: Object.assign({}, defaults.theme, parsed.theme || {}),
      links: rawLinks.map(normalizeLinkItem),
      socials: Array.isArray(parsed.socials) ? parsed.socials : defaults.socials,
      cabinet: Array.isArray(parsed.cabinet) ? parsed.cabinet : (defaults.cabinet || [])
    };
  }

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return mergeWithDefaults(JSON.parse(raw));
      }
    } catch (e) {
      // Fallback aman jika localStorage dibatasi
    }
    return deepClone(global.PARAMANTARA_DEFAULT_DATA);
  }

  function hasLocalEdits() {
    try {
      return Boolean(global.localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return false;
    }
  }

  function saveState(state) {
    const normalized = mergeWithDefaults(state);
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetState() {
    try {
      global.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // Abaikan
    }
    return deepClone(global.PARAMANTARA_DEFAULT_DATA);
  }

  function generateId(prefix) {
    return prefix + "-" + Math.random().toString(36).slice(2, 8);
  }

  function formatDataJsExport(state) {
    const clean = mergeWithDefaults(state);
    return (
      "/**\n" +
      " * Konfigurasi Publik Halaman Link-in-Bio DPM PPNS — Parlemen Paramantara.\n" +
      " * Dihasilkan dari Halaman Editing pada " +
      new Date().toLocaleString("id-ID") +
      "\n" +
      " */\n" +
      "window.PARAMANTARA_DEFAULT_DATA = " +
      JSON.stringify(clean, null, 2) +
      ";\n"
    );
  }

  global.ParamantaraStore = {
    STORAGE_KEY: STORAGE_KEY,
    THEME_PRESETS: THEME_PRESETS,
    deepClone: deepClone,
    mergeWithDefaults: mergeWithDefaults,
    loadState: loadState,
    saveState: saveState,
    resetState: resetState,
    hasLocalEdits: hasLocalEdits,
    generateId: generateId,
    formatDataJsExport: formatDataJsExport
  };
})(window);
