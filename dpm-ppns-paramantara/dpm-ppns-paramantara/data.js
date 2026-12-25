/**
 * Konfigurasi Default Halaman Link-in-Bio DPM PPNS — Parlemen Paramantara.
 * File ini dipakai oleh halaman View (index.html) sebagai sumber data publik.
 * Saat mengedit, perubahan dapat disimpan ke Cloud (Supabase) lewat editor.html.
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
    avatarShape: "circle",
    showInstitutionalBar: true,
    showPpnsLogo: true,
    showDpmLogo: true,
    footerText: "Dewan Perwakilan Mahasiswa • Politeknik Perkapalan Negeri Surabaya"
  },
  theme: {
    presetId: "paramantara-ivory",
    bgMode: "gradient",
    bgPrimary: "#F8F5EF",
    bgSecondary: "#EAE4D8",
    surfaceColor: "#FFFFFF",
    textColor: "#243440",
    mutedTextColor: "#5C6B77",
    accentColor: "#C4893B",
    accentSecondary: "#355C70",
    buttonStyle: "pill",
    cardElevation: "shadow",
    fontPair: "paramantara",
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
      highlightStyle: "gold",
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
      id: "sec-struktur",
      type: "header",
      title: "Struktur, Anggota & Program Kerja",
      active: true
    },
    {
      id: "dd-bpi",
      type: "dropdown",
      title: "BPI — Badan Pengurus Inti",
      subtitle: "Koordinasi umum, kesekretariatan, & keuangan DPM PPNS",
      icon: "users",
      badge: "BPI",
      active: true,
      items: [
        {
          id: "bpi-canva",
          title: "Lihat Profil & Foto Pengurus BPI (Canva)",
          subtitle: "Buka profil lengkap dan foto seluruh anggota BPI",
          url: "https://canva.link/fo8cc1pxtg6wxo7",
          active: true
        },
        {
          id: "bpi-anggota",
          title: "Pengurus & Penanggung Jawab BPI",
          subtitle: "Aditya Ilham Saputra, Thalita Zahra Graitami, Nabila Amalia Ramadhani, Fadhika Rizky Ramadhani, Dwi Putri R. M., Zayyan M., Ratih Azizah Larasati",
          url: "",
          active: true
        },
        {
          id: "bpi-proker-1",
          title: "Proker: Musyawarah Awal & Rapat Kerja DPM PPNS",
          subtitle: "Pengesahan AD/ART, GBHK, & rancangan proker 10 struktur (13–17 Feb 2026)",
          url: "",
          active: true
        },
        {
          id: "bpi-proker-2",
          title: "Proker: Sosialisasi Administrasi & Pengadaan Jaket DPM",
          subtitle: "Pembekalan kesekretariatan (Apr 2026) & pengadaan jaket pengurus",
          url: "",
          active: true
        },
        {
          id: "bpi-proker-3",
          title: "Proker: Musyawarah Tengah Periode, Pemilihan Ketum & LPJ",
          subtitle: "Evaluasi tengah periode (Jun), suksesi Ketum (Nov), & LPJ (Des 2026)",
          url: "",
          active: true
        },
        {
          id: "bpi-agenda",
          title: "Agenda: Merchandise DPM PPNS & Rapat Bulanan",
          subtitle: "Rilis merchandise resmi DPM & rapat koordinasi bulanan pengurus",
          url: "",
          active: true
        }
      ]
    },
    {
      id: "dd-komisi-1",
      type: "dropdown",
      title: "Komisi 1 — Komisi Legislasi",
      subtitle: "Tata kelola regulasi & produk hukum Ormawa PPNS",
      icon: "book",
      badge: "KOMISI 1",
      active: true,
      items: [
        {
          id: "k1-canva",
          title: "Lihat Profil & Foto Anggota Komisi 1 (Canva)",
          subtitle: "Buka profil lengkap, biodata, dan foto anggota Komisi 1",
          url: "https://canva.link/3bhcajuw3xwsj39",
          active: true
        },
        {
          id: "k1-anggota",
          title: "Anggota Komisi 1",
          subtitle: "Ketua: Achmad Pratama Bhakti • Wakil: Renggar Bramanta Budi Nugroho • Anggota/Staf: Edhika Jalu Mayadi, Alif Aqila Zamzami, Ferry Ariansyah P, Ahmad Dzakiy R. H., Achmad Rasul Wahidi, Amanda Dwi Prastya, Farra 'Izza C. R., Abdul Fattah Muhammad",
          url: "",
          active: true
        },
        {
          id: "k1-proker-1",
          title: "Proker: Forum Evaluasi Bersama (FEB)",
          subtitle: "Ruang koordinasi, evaluasi, & MoU permasalahan Ormawa PPNS (Rutin)",
          url: "",
          active: true
        },
        {
          id: "k1-proker-2",
          title: "Proker: Kongres GBHK BEM PPNS",
          subtitle: "Pembahasan dan pengesahan GBHK BEM PPNS Periode 2026/2027 (26 Jan 2026)",
          url: "",
          active: true
        },
        {
          id: "k1-proker-3",
          title: "Proker: Kongres Pemilihan Umum Raya (PEMIRA)",
          subtitle: "Pengesahan regulasi, ketentuan, sanksi, & timeline PEMIRA (Agu 2026)",
          url: "",
          active: true
        },
        {
          id: "k1-agenda",
          title: "Agenda: Amandemen KDKM PPNS",
          subtitle: "Forum Ad Hoc KDKM, publikasi koreksi KM, hingga Mubes III (Feb–Jul 2026)",
          url: "",
          active: true
        }
      ]
    },
    {
      id: "dd-komisi-2",
      type: "dropdown",
      title: "Komisi 2 — Komisi Aspirasi",
      subtitle: "Penyerapan & penyaluran aspirasi mahasiswa PPNS",
      icon: "megaphone",
      badge: "KOMISI 2",
      active: true,
      items: [
        {
          id: "k2-canva",
          title: "Lihat Profil & Foto Anggota Komisi 2 (Canva)",
          subtitle: "Buka profil lengkap, biodata, dan foto anggota Komisi 2",
          url: "https://canva.link/6z9x81ta4ni7v3n",
          active: true
        },
        {
          id: "k2-anggota",
          title: "Anggota Komisi 2",
          subtitle: "Ketua: Azzarine Aqila Putri Baskoro • Wakil: Aldin Ramadhani Trisnanto • Anggota/Staf: Naili Kamelia Asma, Vito Nur Cahya S., Arifal Syamsu Hidayat, Daffa Nur Halim, Lora Adelia Putri, Fatma Putri Dwi R., Carissa Azelia Zahra, Lucky Airin Diva, Ganes Ulung P., Athirah Reva R., Aqilah Almaqfirah R., M. Aditya As-Shiddiq, Nur Hanif Kirana, M. Apri Yahya",
          url: "",
          active: true
        },
        {
          id: "k2-proker-1",
          title: "Proker: Jaring Aspirasi & Forum GBHK BEM",
          subtitle: "Penjaringan aspirasi mahasiswa untuk penyusunan GBHK BEM (Jan 2026)",
          url: "",
          active: true
        },
        {
          id: "k2-proker-2",
          title: "Proker: Jaring Aspirasi Umum & Kementerian BEM",
          subtitle: "Media aspirasi mahasiswa kepada kampus, BEM, & UKM (1 periode)",
          url: "",
          active: true
        },
        {
          id: "k2-proker-3",
          title: "Proker: Lingkar Diskusi Mahasiswa & Forum Evaluasi DPM",
          subtitle: "Forum diskusi sarpras, akademik, keuangan, & evaluasi kinerja DPM",
          url: "",
          active: true
        },
        {
          id: "k2-agenda",
          title: "Agenda: Grup Komtang Komting",
          subtitle: "Kanal koordinasi langsung Komtang & Komting seluruh prodi via WhatsApp",
          url: "",
          active: true
        }
      ]
    },
    {
      id: "dd-komisi-3",
      type: "dropdown",
      title: "Komisi 3 — Controlling Internal & Keuangan BEM",
      subtitle: "Pengawasan bidang Internal dan Keuangan BEM PPNS",
      icon: "compass",
      badge: "KOMISI 3",
      active: true,
      items: [
        {
          id: "k3-canva",
          title: "Lihat Profil & Foto Anggota Komisi 3 (Canva)",
          subtitle: "Buka profil lengkap, biodata, dan foto anggota Komisi 3",
          url: "https://canva.link/4rrbgya0dt4n3r4",
          active: true
        },
        {
          id: "k3-anggota",
          title: "Pengurus & Penanggung Jawab Komisi 3",
          subtitle: "Alfredo Maulana Rizky, Yosi Christian Hamonangan Manik, Nadyn Kusuma Wardani, Ika Astria Aprilia, Andhika Sasongko, Muhammad Atillah Rafi Putra Wijayanto, Iqbal Rafsanjani, Zelika Apriatul Fuaida",
          url: "",
          active: true
        },
        {
          id: "k3-proker-1",
          title: "Proker: Rapat Kerja BEM PPNS 2026/2027",
          subtitle: "Pembahasan & pengesahan rancangan proker/agenda BEM (28 Feb–1 Mar 2026)",
          url: "",
          active: true
        },
        {
          id: "k3-proker-2",
          title: "Proker: Inspeksi & Rapat Controlling Internal & Keuangan",
          subtitle: "Pengawasan Kemendagri, Kesma, PSDM, & Keuangan BEM (16 inspeksi & 8 rapat)",
          url: "",
          active: true
        },
        {
          id: "k3-agenda",
          title: "Agenda: Rekapitulasi Komisi 3",
          subtitle: "Kompilasi notulensi rapat controlling tengah & akhir periode",
          url: "",
          active: true
        }
      ]
    },
    {
      id: "dd-komisi-4",
      type: "dropdown",
      title: "Komisi 4 — Controlling Pengetahuan & Pergerakan",
      subtitle: "Pengawasan BEM bidang Sospol, Sosmas, & Riset Keilmuan",
      icon: "compass",
      badge: "KOMISI 4",
      active: true,
      items: [
        {
          id: "k4-canva",
          title: "Lihat Profil & Foto Anggota Komisi 4 (Canva)",
          subtitle: "Buka profil lengkap, biodata, dan foto anggota Komisi 4",
          url: "https://canva.link/08g8finl6mb2k4g",
          active: true
        },
        {
          id: "k4-anggota",
          title: "Pengurus & Penanggung Jawab Komisi 4",
          subtitle: "Syifa Atho Illah, Sherlya Desi, Raditya Dwi Pramana, Raffadin Omar Isman, Ahmad Faizal Hakim, Norma Agustiningsih, Nowa Dufasa, M. Yahya Al Farabi, Nailah Azizah, Abiyapto Septian, Nuhana Malka Caya",
          url: "",
          active: true
        },
        {
          id: "k4-proker-1",
          title: "Proker: Sosialisasi UU Controlling BEM PPNS",
          subtitle: "Peningkatan pemahaman fungsi kontrol bagi BPH & Kementerian BEM (11 Apr 2026)",
          url: "",
          active: true
        },
        {
          id: "k4-proker-2",
          title: "Proker: Inspeksi & Rapat Controlling Pengetahuan & Pergerakan",
          subtitle: "Pengawasan Kementerian Sospol, Sosmas, & Riskel BEM PPNS (15+ inspeksi)",
          url: "",
          active: true
        },
        {
          id: "k4-agenda",
          title: "Agenda: Rekapitulasi Kontrol (Final Book)",
          subtitle: "Kompilasi notulensi controlling & press release Instagram (Google Drive)",
          url: "",
          active: true
        }
      ]
    },
    {
      id: "dd-komisi-5",
      type: "dropdown",
      title: "Komisi 5 — Controlling Eksternal, Kominfo & Kesekretariatan",
      subtitle: "Pengawasan bidang Eksternal, KOMINFO, & Adkes BEM PPNS",
      icon: "compass",
      badge: "KOMISI 5",
      active: true,
      items: [
        {
          id: "k5-canva",
          title: "Lihat Profil & Foto Anggota Komisi 5 (Canva)",
          subtitle: "Buka profil lengkap, biodata, dan foto anggota Komisi 5",
          url: "https://canva.link/n6cc7vr5o9zqxf6",
          active: true
        },
        {
          id: "k5-anggota",
          title: "Pengurus & Penanggung Jawab Komisi 5",
          subtitle: "Tri Hendika Bayu Samodra, Moch. Royhan Hafidul Ahkam, Natasya Aulia Rachma, Ahmad Dziky Adzkiya', Laila Asyika Maulidia, Andhyka Bayu Prasetyo, Fikri Nur Fadhilah, Arkadio Pratama, Fawwaz Dwija Rizqiawan, Anya Nova Yurika, Alfi Amilush Sholih, Tio Andra Alfian",
          url: "",
          active: true
        },
        {
          id: "k5-proker-1",
          title: "Proker: INSPEKTRA & RALEKSTRA",
          subtitle: "Inspeksi dan Rapat Controlling Eksternal, KOMINFO, & Kesekretariatan BEM",
          url: "",
          active: true
        },
        {
          id: "k5-proker-2",
          title: "Proker: Sidang LPJ BEM PPNS Periode 2026/2027",
          subtitle: "Forum Laporan Pertanggungjawaban BEM PPNS (7–11 Des 2026)",
          url: "",
          active: true
        },
        {
          id: "k5-agenda",
          title: "Agenda: Rekapitulasi Komisi 5",
          subtitle: "Kompilasi notulensi rapat controlling tengah & akhir periode di G-Drive",
          url: "",
          active: true
        }
      ]
    },
    {
      id: "dd-komisi-6",
      type: "dropdown",
      title: "Komisi 6 — Kontroling Hima Prodi PPNS",
      subtitle: "Fungsi kontrol & pengawasan aspirasi 12 Hima Prodi PPNS",
      icon: "compass",
      badge: "KOMISI 6",
      active: true,
      items: [
        {
          id: "k6-canva",
          title: "Lihat Profil & Foto Anggota Komisi 6 (Canva)",
          subtitle: "Buka profil lengkap, biodata, dan foto anggota Komisi 6",
          url: "https://canva.link/yrpp64hbxh58yxv",
          active: true
        },
        {
          id: "k6-anggota",
          title: "Anggota Komisi 6",
          subtitle: "Ketua: Ginaris Aaqilla F. • Wakil: Zahro Nur Abida • Sekretaris: Dona Selfiyana Andini • Bendahara: Putri Kasih Aulia • Anggota/Staf: Rezky Ramdzan A. P., M. Fajar Maulana, Aisyah Assafaila F. A., Adika Marzuki I. N., M. Afif Rajab, Ghazy Bayu A., Dzakira Candra A., Adi Putra K., Laila Nurul H., Dhita Amelia R., M. Akbar O., Putri Aurellia F., Nur Ahmad Zaki, El-Khira Yamato K., Azaria Davita H., M. Bayu Andika P.",
          url: "",
          active: true
        },
        {
          id: "k6-proker-1",
          title: "Proker: Inspeksi & Rapat Controlling Hima Prodi PPNS",
          subtitle: "Pengawasan berkala program kerja 12 Hima Prodi PPNS (Mar–Des 2026)",
          url: "",
          active: true
        },
        {
          id: "k6-proker-2",
          title: "Proker: Sosialisasi UU Controlling & Inspeksi ASPRO",
          subtitle: "Sosialisasi aturan controlling & pengawalan aspirasi Hima Prodi",
          url: "",
          active: true
        },
        {
          id: "k6-agenda",
          title: "Agenda: Final Book Hima Prodi PPNS",
          subtitle: "Kompilasi akhir notulensi Rapat Controlling Hima Prodi di Google Drive",
          url: "",
          active: true
        }
      ]
    },
    {
      id: "dd-biro-hk",
      type: "dropdown",
      title: "Biro HK — Humas dan Kelembagaan",
      subtitle: "Koordinasi, relasi eksternal, kaderisasi, & suksesi PEMIRA",
      icon: "users",
      badge: "BIRO HK",
      active: true,
      items: [
        {
          id: "hk-canva",
          title: "Lihat Profil & Foto Anggota Biro HK (Canva)",
          subtitle: "Buka profil lengkap, biodata, dan foto anggota Biro HK",
          url: "https://canva.link/jb18zqsu0wkjtd2",
          active: true
        },
        {
          id: "hk-anggota",
          title: "Anggota Biro HK",
          subtitle: "Ketua: Diki Wijaya • Wakil: Kerubin Nalevan Satria B. • Bendahara: Aisyah Sintia Bella • Anggota/Staf: Putra Syahin Amalan Aliy, Fahmi Jauhari, Ranggapanuntun El-Ayyubi R. K., Gali Al Ayyubi, Wafiq Azizah, Anggita Ananda Askar, Naura Zavanah, Melga Auriel Wandira, Hisyam Nur Wakhid",
          url: "",
          active: true
        },
        {
          id: "hk-proker-1",
          title: "Proker: Open Recruitment Staff Ahli & Staff Magang",
          subtitle: "Penjaringan dan screening SDM DPM PPNS Periode 2026/2027",
          url: "",
          active: true
        },
        {
          id: "hk-proker-2",
          title: "Proker: Pemilihan Umum Raya (PEMIRA) PPNS",
          subtitle: "Pembekalan delegasi prodi, uji kelayakan, & pelantikan KPU Pusat (Apr–Nov 2026)",
          url: "",
          active: true
        },
        {
          id: "hk-proker-3",
          title: "Proker: Study Banding DPM PPNS 2026",
          subtitle: "Kerja sama dan pertukaran wawasan dengan legislatif eksternal (27 Sep 2026)",
          url: "",
          active: true
        },
        {
          id: "hk-agenda",
          title: "Agenda: Welcome Party & Penerimaan Studi Banding",
          subtitle: "Welcome Party Staf Ahli (Feb), Penerimaan Stuban (Jun), & Staf Magang (Sep 2026)",
          url: "",
          active: true
        }
      ]
    },
    {
      id: "dd-biro-latbang",
      type: "dropdown",
      title: "Biro Latbang — Pelatihan dan Pengembangan",
      subtitle: "Pengembangan kapasitas SDM internal & eksternal DPM PPNS",
      icon: "calendar",
      badge: "LATBANG",
      active: true,
      items: [
        {
          id: "lb-canva",
          title: "Lihat Profil & Foto Anggota Biro Latbang (Canva)",
          subtitle: "Buka profil lengkap, biodata, dan foto anggota Biro Latbang",
          url: "https://canva.link/zy314q7jo1p9on8",
          active: true
        },
        {
          id: "lb-anggota",
          title: "Anggota Biro Latbang",
          subtitle: "Ketua: Karisma Ayu Sri Pamungkas • Wakil: M. Rijal Fi Aunillah • Sekretaris: Inton Tazakka • Bendahara: Syafiyyah Amirah Fitri • Anggota/Staf: Fauzan Sandy K., Davila Zaki F., Akhmad Zulfi S., Samsu Duha, Nailah Anindhyta P., Daffa Dwifebri A., Sevira Yolandhasari, Achmad Abdillah D., Isabella Revalina P., Julian Didhan K., M. Rasya Hafidz F., Ahmad Syaifudin Aly P.",
          url: "",
          active: true
        },
        {
          id: "lb-proker-1",
          title: "Proker: Bimbingan Teknis 1, 2, & 3",
          subtitle: "Pembekalan tupoksi, tata kelola administrasi, proposal/RAB, & LPJ pengurus",
          url: "",
          active: true
        },
        {
          id: "lb-proker-2",
          title: "Proker: Pelatihan Inspeksi & Sosialisasi DPM 2026/2027",
          subtitle: "Pelatihan teknis inspeksi ormawa (Apr) & pengenalan DPM ke mahasiswa (Agu 2026)",
          url: "",
          active: true
        },
        {
          id: "lb-proker-3",
          title: "Proker: Sekolah Pimpinan Sidang DPM PPNS 2026",
          subtitle: "Kajian kurikulum & pelatihan tata cara persidangan KDKM (Mei–Nov 2026)",
          url: "",
          active: true
        },
        {
          id: "lb-agenda",
          title: "Agenda: Pembekalan CA-DPM 2026/2027",
          subtitle: "Pembekalan Calon Anggota DPM PPNS periode mendatang (Zoom Meeting)",
          url: "",
          active: true
        }
      ]
    },
    {
      id: "dd-biro-medinfo",
      type: "dropdown",
      title: "Biro Medinfo — Media dan Informasi",
      subtitle: "Pusat informasi, publikasi kreatif, & edukasi legislasi",
      icon: "globe",
      badge: "MEDINFO",
      active: true,
      items: [
        {
          id: "mi-canva",
          title: "Lihat Profil & Foto Anggota Biro Medinfo (Canva)",
          subtitle: "Buka profil lengkap, biodata, dan foto anggota Biro Medinfo",
          url: "https://canva.link/viy6hca3bakwuwf",
          active: true
        },
        {
          id: "mi-anggota",
          title: "Pengurus & Penanggung Jawab Biro Medinfo",
          subtitle: "Alypasha Fadillah Ilham, Muhammad Rafly Nurdiansyah, Muhammad Amar Fuad, Wildan Aeng Fandia, Azmi Ramadhan, Dzul Hilmi Abyansyah, Aldia Syifaa Dabarath, Mahardika Rahardhi, Daniswara Jagadditha Firjatullah, Salsabilah Wardhani, Muhammad Rizal Aprilianto",
          url: "",
          active: true
        },
        {
          id: "mi-proker-1",
          title: "Proker: Publikasi DPM & Eksplorasi Legislasi (EKSIS)",
          subtitle: "Publikasi seluruh kegiatan BPI, Komisi, Biro & konten edukasi legislasi",
          url: "",
          active: true
        },
        {
          id: "mi-agenda",
          title: "Agenda: Video Profil DPM, Hari Besar & Video Lirik",
          subtitle: "Video profil resmi, peringatan hari besar, & video lirik lagu wajib di YouTube/IG/TikTok",
          url: "",
          active: true
        }
      ]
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
