/**
 * Store & Theme Presets untuk DPM PPNS — Parlemen Paramantara.
 * Berfungsi di protokol file:// maupun http(s):// tanpa build step.
 */
(function (global) {
  const STORAGE_KEY = "dpm_ppns_paramantara_state_v1";

  const THEME_PRESETS = {
    "paramantara-ivory": {
      name: "Paramantara Ivory",
      description: "Krem mutiara hangat dengan aksen biru baja & emas perunggu",
      bgMode: "gradient",
      bgPrimary: "#FAF7F2",
      bgSecondary: "#EDE7DC",
      surfaceColor: "#FFFFFF",
      textColor: "#233642",
      mutedTextColor: "#5E6B75",
      accentColor: "#C4893B",
      accentSecondary: "#355C70",
      buttonStyle: "pill",
      cardElevation: "soft",
      fontPair: "paramantara",
      showDecorOrbs: true
    },
    "paramantara-royal": {
      name: "Paramantara Royal Night",
      description: "Gelap elegan biru malam & plum dengan kilau emas kompas",
      bgMode: "gradient",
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
      bgPrimary: "#EEF5FA",
      bgSecondary: "#DCEAF5",
      surfaceColor: "#FFFFFF",
      textColor: "#0F2942",
      mutedTextColor: "#4D6982",
      accentColor: "#0074C2",
      accentSecondary: "#EB7C24",
      buttonStyle: "rounded",
      cardElevation: "soft",
      fontPair: "modern",
      showDecorOrbs: true
    },
    "minimalist-slate": {
      name: "Minimalist Slate",
      description: "Abu-abu sejuk minimalis terinspirasi laman sebelumnya",
      bgMode: "solid",
      bgPrimary: "#E4E9ED",
      bgSecondary: "#D4DCE2",
      surfaceColor: "#FFFFFF",
      textColor: "#0027D0",
      mutedTextColor: "#3D52A0",
      accentColor: "#0027D0",
      accentSecondary: "#355C70",
      buttonStyle: "pill",
      cardElevation: "flat",
      fontPair: "classic",
      showDecorOrbs: false
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeWithDefaults(parsed) {
    const defaults = deepClone(global.PARAMANTARA_DEFAULT_DATA);
    if (!parsed || typeof parsed !== "object") return defaults;

    return {
      version: defaults.version,
      profile: Object.assign({}, defaults.profile, parsed.profile || {}),
      theme: Object.assign({}, defaults.theme, parsed.theme || {}),
      links: Array.isArray(parsed.links) ? parsed.links : defaults.links,
      socials: Array.isArray(parsed.socials) ? parsed.socials : defaults.socials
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
