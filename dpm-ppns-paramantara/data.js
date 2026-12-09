/**
 * Konfigurasi Default Halaman Link-in-Bio DPM PPNS — Parlemen Paramantara.
 * File ini dipakai oleh halaman View (index.html) sebagai sumber data publik.
 * Saat mengedit secara perorangan di editor.html, perubahan otomatis tersimpan di browser Anda.
 * Untuk mempublikasikan perubahan ke semua orang, klik "Download data.js" di Editor lalu ganti file ini.
 */
window.PARAMANTARA_DEFAULT_DATA = {
  version: 1,
  profile: {
    title: "PARAMANTARA",
    subtitle: "Dewan Perwakilan Mahasiswa PPNS",
    period: "Parlemen Paramantara • Periode 2026/2027",
    bio: "Wadah aspirasi, legislasi, dan pengawasan mahasiswa Politeknik Perkapalan Negeri Surabaya.",
    handle: "@dpm_ppns",
    avatarUrl: "assets/logo-paramantara.png",
    avatarShape: "circle", // "circle" | "rounded" | "clean"
    showInstitutionalBar: true,
    showPpnsLogo: true,
    showDpmLogo: true,
    footerText: "Dewan Perwakilan Mahasiswa • Politeknik Perkapalan Negeri Surabaya"
  },
  theme: {
    presetId: "paramantara-ivory",
    bgMode: "gradient", // "gradient" | "solid"
    bgPrimary: "#F8F5EF",
    bgSecondary: "#EAE4D8",
    surfaceColor: "#FFFFFF",
    textColor: "#243440",
    mutedTextColor: "#5C6B77",
    accentColor: "#C4893B",
    accentSecondary: "#355C70",
    buttonStyle: "pill", // "pill" | "rounded" | "sharp"
    cardElevation: "soft", // "soft" | "flat" | "glass"
    fontPair: "paramantara", // "paramantara" | "modern" | "classic"
    showDecorOrbs: true
  },
  links: [
    {
      id: "sec-utama",
      type: "header",
      title: "Aspirasi & Produk Hukum",
      active: true
    },
    {
      id: "link-jaras",
      type: "link",
      title: "Jaras Umum PPNS",
      subtitle: "Kanal Penjaringan Aspirasi Mahasiswa PPNS",
      url: "https://bit.ly/JARASUMUMPPNS2025",
      icon: "megaphone",
      badge: "ASPIRASI",
      featured: true,
      active: true
    },
    {
      id: "link-produk-hukum",
      type: "link",
      title: "Produk Hukum PPNS",
      subtitle: "Arsip Ketetapan, Peraturan, dan Dokumen Legislasi",
      url: "https://drive.google.com/drive/u/2/mobile/folders/1vglMKobUtTslI8EHDw0GNjRVFh45OTcu?usp=sharing",
      icon: "book",
      badge: "ARSIP",
      featured: false,
      active: true
    },
    {
      id: "sec-kanal",
      type: "header",
      title: "Kanal Informasi Resmi",
      active: true
    },
    {
      id: "link-instagram",
      type: "link",
      title: "Instagram DPM PPNS",
      subtitle: "@dpm_ppns — Kabar parlemen, agenda, dan publikasi",
      url: "https://www.instagram.com/dpm_ppns?igsh=dmMwdmh6MWcwNXV5",
      icon: "instagram",
      badge: "",
      featured: false,
      active: true
    },
    {
      id: "link-tiktok",
      type: "link",
      title: "TikTok DPM PPNS",
      subtitle: "@dpm.ppns — Edukasi legislatif & konten interaktif",
      url: "https://www.tiktok.com/@dpm.ppns?_t=zs-8uubiq1sxka&_r=1",
      icon: "tiktok",
      badge: "",
      featured: false,
      active: true
    }
  ],
  socials: [
    {
      id: "soc-ig",
      platform: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/dpm_ppns?igsh=dmMwdmh6MWcwNXV5",
      active: true
    },
    {
      id: "soc-tt",
      platform: "tiktok",
      label: "TikTok",
      url: "https://www.tiktok.com/@dpm.ppns?_t=zs-8uubiq1sxka&_r=1",
      active: true
    }
  ]
};
