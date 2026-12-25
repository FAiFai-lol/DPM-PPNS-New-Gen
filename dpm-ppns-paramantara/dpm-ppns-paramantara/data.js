/**
 * Konfigurasi Default Halaman Link-in-Bio DPM PPNS — Parlemen Paramantara.
 * File ini dipakai oleh halaman View (index.html) & Kabinet (kabinet.html) sebagai sumber data publik.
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
      title: "BPI",
      subtitle: "Badan Pengurus Inti — Koordinasi, Administrasi, & Keuangan",
      icon: "users",
      badge: "INTI",
      active: true,
      items: [
        {
          id: "bpi-kabinet",
          title: "Buka Profil, Pengurus & Proker BPI",
          subtitle: "Lihat susunan BPI, visi misi, dan 9 program kerja/agenda",
          url: "kabinet.html#bpi",
          active: true
        },
        {
          id: "bpi-ringkas",
          title: "Fokus Kerja: Musyawarah Awal, Raker, Musyawarah Tengah, & LPJ",
          subtitle: "Serta Sosialisasi Administrasi, Pengadaan Jaket, Merchandise, & Rapat Bulanan",
          url: "",
          active: true
        }
      ]
    },
    {
      id: "dd-komisi",
      type: "dropdown",
      title: "KOMISI",
      subtitle: "6 Komisi Legislasi, Aspirasi, dan Pengawasan (Controlling)",
      icon: "compass",
      badge: "6 KOMISI",
      active: true,
      items: [
        {
          id: "subdd-k1",
          title: "Komisi 1 — Komisi Legislasi",
          subtitle: "Tata kelola regulasi & produk hukum Ormawa PPNS",
          active: true,
          items: [
            {
              id: "k1-open",
              title: "Lihat Anggota & Proker Komisi 1",
              subtitle: "Forum Evaluasi Bersama, Kongres GBHK, Kongres PEMIRA, Amandemen KDKM",
              url: "kabinet.html#komisi-1",
              active: true
            }
          ]
        },
        {
          id: "subdd-k2",
          title: "Komisi 2 — Komisi Aspirasi",
          subtitle: "Penyerapan & penyaluran aspirasi mahasiswa PPNS",
          active: true,
          items: [
            {
              id: "k2-open",
              title: "Lihat Anggota & Proker Komisi 2",
              subtitle: "Jaras Umum, Jaras Kementerian, Lingkar Diskusi, Grup Komtang Komting",
              url: "kabinet.html#komisi-2",
              active: true
            }
          ]
        },
        {
          id: "subdd-k3",
          title: "Komisi 3 — Controlling Internal & Keuangan BEM",
          subtitle: "Pengawasan bidang Internal & Keuangan BEM PPNS",
          active: true,
          items: [
            {
              id: "k3-open",
              title: "Lihat Anggota & Proker Komisi 3",
              subtitle: "Raker BEM, Inspeksi & Rapat Controlling Internal/Keuangan, Rekapitulasi",
              url: "kabinet.html#komisi-3",
              active: true
            }
          ]
        },
        {
          id: "subdd-k4",
          title: "Komisi 4 — Controlling Pengetahuan & Pergerakan",
          subtitle: "Pengawasan BEM bidang Sospol, Sosmas, & Riskel",
          active: true,
          items: [
            {
              id: "k4-open",
              title: "Lihat Anggota & Proker Komisi 4",
              subtitle: "Sosialisasi UU Controlling BEM, Inspeksi, Rapat Controlling, Final Book",
              url: "kabinet.html#komisi-4",
              active: true
            }
          ]
        },
        {
          id: "subdd-k5",
          title: "Komisi 5 — Controlling Eksternal, Kominfo & Adkes",
          subtitle: "Pengawasan BEM bidang Eksternal, Kominfo, & Kesekretariatan",
          active: true,
          items: [
            {
              id: "k5-open",
              title: "Lihat Anggota & Proker Komisi 5",
              subtitle: "INSPEKTRA, RALEKSTRA, Sidang LPJ BEM PPNS, Rekapitulasi Komisi 5",
              url: "kabinet.html#komisi-5",
              active: true
            }
          ]
        },
        {
          id: "subdd-k6",
          title: "Komisi 6 — Kontroling Hima Prodi PPNS",
          subtitle: "Pengawasan program kerja & aspirasi 12 Hima Prodi PPNS",
          active: true,
          items: [
            {
              id: "k6-open",
              title: "Lihat Anggota & Proker Komisi 6",
              subtitle: "Inspeksi & Controlling Hima Prodi, Sosialisasi UU, Inspeksi ASPRO, Final Book",
              url: "kabinet.html#komisi-6",
              active: true
            }
          ]
        }
      ]
    },
    {
      id: "dd-biro",
      type: "dropdown",
      title: "BIRO",
      subtitle: "3 Biro Pendukung Kelembagaan, Pelatihan, & Media Informasi",
      icon: "globe",
      badge: "3 BIRO",
      active: true,
      items: [
        {
          id: "subdd-hk",
          title: "Biro HK — Humas dan Kelembagaan",
          subtitle: "Koordinasi internal/eksternal, kaderisasi, & suksesi PEMIRA",
          active: true,
          items: [
            {
              id: "hk-open",
              title: "Lihat Anggota & Proker Biro HK",
              subtitle: "Oprec Staf Ahli/Magang, PEMIRA, Study Banding, Welcome Party",
              url: "kabinet.html#biro-hk",
              active: true
            }
          ]
        },
        {
          id: "subdd-latbang",
          title: "Biro Latbang — Pelatihan dan Pengembangan",
          subtitle: "Peningkatan kapasitas SDM internal & eksternal DPM PPNS",
          active: true,
          items: [
            {
              id: "lb-open",
              title: "Lihat Anggota & Proker Biro Latbang",
              subtitle: "Bimtek 1–3, Pelatihan Inspeksi, Sosialisasi DPM, Sekolah Pimpinan Sidang",
              url: "kabinet.html#biro-latbang",
              active: true
            }
          ]
        },
        {
          id: "subdd-medinfo",
          title: "Biro Medinfo — Media dan Informasi",
          subtitle: "Publikasi kreatif, media sosial, & konten edukasi legislasi",
          active: true,
          items: [
            {
              id: "mi-open",
              title: "Lihat Anggota & Proker Biro Medinfo",
              subtitle: "Publikasi DPM, EKSIS, Video Profil DPM, Hari Besar, Video Lirik",
              url: "kabinet.html#biro-medinfo",
              active: true
            }
          ]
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
  ],
  cabinet: [
    {
      id: "bpi",
      group: "BADAN PENGURUS INTI",
      shortName: "BPI",
      name: "Badan Pengurus Inti (BPI)",
      description: "Pimpinan tertinggi koordinasi internal, kesekretariatan, dan kebendaharaan DPM PPNS.",
      vision: "Terealisasikannya DPM PPNS yang berfungsi sebagai lembaga representatif mahasiswa yang bersinergi, komunikatif, dan berintegritas dengan berperan aktif sebagai fungsi legislatif serta menjadi narahubung antar elemen kampus.",
      missions: [
        "Melakukan revitalisasi struktur komisi untuk menciptakan pengawasan yang lebih mendalam, spesifik, dan terukur terhadap setiap bidang di BEM dan Hima Prodi.",
        "Menjadikan DPM PPNS sebagai narahubung yang komunikatif dalam menyerap aspirasi serta mensosialisasikan kebijakan secara terbuka kepada seluruh mahasiswa.",
        "Menjamin terciptanya produk hukum yang relevan dan pengawasan eksekutif dengan kesesuaian landasan hukum yang ada.",
        "Membangun sinergi yang harmonis dengan seluruh organisasi mahasiswa dan stakeholder baik di dalam maupun di luar kampus."
      ],
      members: [
        { id: "bpi-1", name: "Aditya Ilham Saputra", role: "Ketua Umum / BPI", nrp: "", motto: "", photoUrl: "" },
        { id: "bpi-2", name: "Thalita Zahra Graitami", role: "BPI", nrp: "", motto: "", photoUrl: "" },
        { id: "bpi-3", name: "Nabila Amalia Ramadhani", role: "Sekretaris", nrp: "", motto: "", photoUrl: "" },
        { id: "bpi-4", name: "Fadhika Rizky Ramadhani", role: "Sekretaris", nrp: "", motto: "", photoUrl: "" },
        { id: "bpi-5", name: "Dwi Putri R. M.", role: "Bendahara", nrp: "", motto: "", photoUrl: "" },
        { id: "bpi-6", name: "Zayyan M.", role: "Bendahara", nrp: "", motto: "", photoUrl: "" },
        { id: "bpi-7", name: "Ratih Azizah Larasati", role: "BPI", nrp: "", motto: "", photoUrl: "" }
      ],
      programs: [
        { kind: "Program Kerja", title: "Musyawarah Awal Kepengurusan", time: "13 Februari 2026", pic: "Thalita Zahra Graitami", description: "Pengesahan AD/ART dan GBHK DPM PPNS Periode 2026/2027." },
        { kind: "Program Kerja", title: "Rapat Kerja DPM PPNS", time: "14–17 Februari 2026", pic: "Thalita Zahra Graitami", description: "Pembahasan dan pengesahan rancangan proker 10 struktur DPM PPNS." },
        { kind: "Program Kerja", title: "Sosialisasi Administrasi dan Kesekretariatan", time: "4 & 24 April 2026", pic: "Nabila Amalia R. & Fadhika Rizky R.", description: "Pembekalan standar administrasi & kesekretariatan pengurus DPM PPNS." },
        { kind: "Program Kerja", title: "Pengadaan Jaket DPM PPNS", time: "Feb–Apr & Sep–Okt 2026", pic: "Dwi Putri R. M. & Zayyan M.", description: "Pengadaan seragam jaket resmi pengurus, staf ahli, dan staf magang." },
        { kind: "Program Kerja", title: "Musyawarah Tengah Periode", time: "Juni 2026", pic: "Thalita Zahra G. & Aditya Ilham S.", description: "Evaluasi kinerja tengah periode seluruh struktur DPM PPNS." },
        { kind: "Program Kerja", title: "Musyawarah Pemilihan Ketua Umum", time: "November 2026", pic: "Aditya Ilham Saputra", description: "Pemilihan Ketua Umum DPM PPNS Periode 2027/2028." },
        { kind: "Program Kerja", title: "Laporan Pertanggungjawaban DPM PPNS", time: "Desember 2026", pic: "Aditya Ilham Saputra", description: "Sidang pengesahan LPJ DPM PPNS Periode 2026/2027." },
        { kind: "Agenda", title: "Merchandise DPM PPNS & Rapat Bulanan", time: "1 Periode", pic: "Ratih Azizah L., Zayyan, & BPI", description: "Rilis merchandise resmi (stiker, ganci, pin) serta rapat bulanan pengurus." }
      ]
    },
    {
      id: "komisi-1",
      group: "KOMISI",
      shortName: "Komisi 1",
      name: "Komisi 1 — Komisi Legislasi",
      description: "Membidangi penyusunan, pembahasan, kajian, dan pengesahan regulasi Ormawa PPNS.",
      vision: "Terwujudnya Komisi I DPM yang transparan dan responsif dalam tata kelola regulasi Ormawa PPNS yang sistematis.",
      missions: [
        "Memfasilitasi proses pembahasan dan pengesahan regulasi yang mengatur seluruh Organisasi Mahasiswa (Ormawa) PPNS secara sistematis.",
        "Melaksanakan kajian yang berkelanjutan terhadap produk hukum PPNS guna memastikan kesesuaian regulasi dengan kondisi kebutuhan aktual di lingkungan kampus."
      ],
      members: [
        { id: "k1-1", name: "Achmad Pratama Bhakti", role: "Ketua Komisi", nrp: "0324040064", motto: "Pengalaman adalah guru terbaik", photoUrl: "" },
        { id: "k1-2", name: "Renggar Bramanta Budi Nugroho", role: "Wakil Ketua", nrp: "0325040027", motto: "Lakukan hal yang baik meskipun itu tidak baik.", photoUrl: "" },
        { id: "k1-3", name: "Edhika Jalu Mayadi", role: "Anggota", nrp: "0525040158", motto: "Tuhan menciptakan Prokeran untuk dijajal semua", photoUrl: "" },
        { id: "k1-4", name: "Alif Aqila Zamzami", role: "Anggota", nrp: "0825040064", motto: "Kerja keras tidak pernah mengkhianati hasil", photoUrl: "" },
        { id: "k1-5", name: "Ferry Ariansyah P", role: "Anggota", nrp: "0425040041", motto: "Built from pressure, Not raise", photoUrl: "" },
        { id: "k1-6", name: "Ahmad Dzakiy Rahmatullah Harun", role: "Anggota", nrp: "0524040033", motto: "Fokus ke hal penting untuk hidup lebih berarti", photoUrl: "" },
        { id: "k1-7", name: "Achmad Rasul Wahidi", role: "Anggota", nrp: "0324030001", motto: "Kejar seadanya, tanganmu dua", photoUrl: "" },
        { id: "k1-8", name: "Amanda Dwi Prastya", role: "Anggota", nrp: "1025040002", motto: "Don't try to impress people. Do it because you wanna do it.", photoUrl: "" },
        { id: "k1-9", name: "Farra 'Izza Cahaya Ramadhani", role: "Pengurus", nrp: "", motto: "", photoUrl: "" },
        { id: "k1-10", name: "Abdul Fattah Muhammad", role: "Staf Magang", nrp: "1326040001", motto: "Yang Penting Hidup", photoUrl: "" }
      ],
      programs: [
        { kind: "Program Kerja", title: "Forum Evaluasi Bersama (FEB)", time: "Rutin (1 Periode)", pic: "Renggar Bramanta B. N. & Ferry Ariansyah P.", description: "Ruang koordinasi, evaluasi, dan penyusunan MoU permasalahan Ormawa PPNS." },
        { kind: "Program Kerja", title: "Kongres GBHK BEM PPNS", time: "26 Januari 2026", pic: "Edhika Jalu Mayadi", description: "Pembahasan dan pengesahan Garis-Garis Besar Haluan Kerja BEM PPNS." },
        { kind: "Program Kerja", title: "Kongres Pemilihan Umum Raya", time: "Agustus 2026", pic: "Amanda Dwi Prastya", description: "Pengesahan persyaratan, ketentuan, sanksi, dan timeline PEMIRA PPNS." },
        { kind: "Agenda", title: "Amandemen KDKM", time: "Feb–Jul 2026", pic: "Achmad Rasul W., Ahmad Dzakiy R. H., Farra 'Izza C. R.", description: "Forum Ad Hoc KDKM, publikasi koreksi kepada KM, hingga Mubes III." }
      ]
    },
    {
      id: "komisi-2",
      group: "KOMISI",
      shortName: "Komisi 2",
      name: "Komisi 2 — Komisi Aspirasi",
      description: "Membidangi penjaringan, pengkajian, dan penyaluran aspirasi Keluarga Mahasiswa PPNS.",
      vision: "Terwujudnya DPM PPNS sebagai wadah yang senantiasa menampung dan menyalurkan suara KM PPNS.",
      missions: [
        "Berperan aktif dalam mewadahi aspirasi Mahasiswa PPNS secara komunikatif dan responsif.",
        "Mengoptimalkan pelayanan terbaik dalam menyalurkan aspirasi Mahasiswa PPNS secara aktif dan berkelanjutan."
      ],
      members: [
        { id: "k2-1", name: "Azzarine Aqila Putri Baskoro", role: "Ketua Komisi", nrp: "0524040007", motto: "Jalani aja dulu", photoUrl: "" },
        { id: "k2-2", name: "Aldin Ramadhani Trisnanto", role: "Wakil Ketua Komisi", nrp: "1025040119", motto: "You Only Live Once", photoUrl: "" },
        { id: "k2-3", name: "Naili Kamelia Asma", role: "Anggota", nrp: "1025040082", motto: "Kegagalan adalah keberhasilan yang tertunda.", photoUrl: "" },
        { id: "k2-4", name: "Vito Nur Cahya Sutikno", role: "Anggota", nrp: "0724040095", motto: "Santai, diam dulu. Hasil nanti kelihatan", photoUrl: "" },
        { id: "k2-5", name: "Arifal Syamsu Hidayat", role: "Anggota", nrp: "0724040005", motto: "Diatas langit masih ada langit", photoUrl: "" },
        { id: "k2-6", name: "Daffa Nur Halim", role: "Anggota", nrp: "0625040063", motto: "Jadilah dirimu sendiri", photoUrl: "" },
        { id: "k2-7", name: "Lora Adelia Putri", role: "Staff Ahli", nrp: "1025040134", motto: "Bekerja keraslah sampai kamu tidak perlu mengenalkan dirimu", photoUrl: "" },
        { id: "k2-8", name: "Fatma Putri Dwi Ramandhini", role: "Staff Ahli", nrp: "1025040044", motto: "Kegagalan hanya terjadi bila kamu menyerah", photoUrl: "" },
        { id: "k2-9", name: "Carissa Azelia Zahra", role: "Staff Ahli", nrp: "1025040037", motto: "Berani Memulai Berani Bertanggung Jawab", photoUrl: "" },
        { id: "k2-10", name: "Aqilah Almaqfirah Ramadani", role: "Staff Magang", nrp: "1026040003", motto: "Grow at your own pace", photoUrl: "" },
        { id: "k2-11", name: "Muhammad Aditya As-Shiddiq", role: "Staff Magang", nrp: "1026040114", motto: "Terbentur, Terbentur, Terbentuk.", photoUrl: "" },
        { id: "k2-12", name: "Nur Hanif Kirana Talitha F. E.", role: "Staff Magang", nrp: "0326040022", motto: "Different is always attractive.", photoUrl: "" },
        { id: "k2-13", name: "Muhammad Apri Yahya", role: "Staff Magang", nrp: "0926040051", motto: "", photoUrl: "" }
      ],
      programs: [
        { kind: "Program Kerja", title: "Jaring Aspirasi dan Forum GBHK BEM", time: "16–23 Januari 2026", pic: "Lucky Airin Diva", description: "Penyebaran jaring aspirasi dan forum penyusunan GBHK BEM 2026." },
        { kind: "Program Kerja", title: "Jaring Aspirasi Umum", time: "1 Periode", pic: "Vito Nur Cahya S. & Fatma Putri D. R.", description: "Penampungan dan penyaluran aspirasi mahasiswa ke BEM, UKM, & direksi." },
        { kind: "Program Kerja", title: "Jaring Aspirasi Kementerian BEM PPNS", time: "1 Periode", pic: "Ganes Ulung Pambudi & Lora Adelia Putri", description: "Penjaringan kritik, saran, dan evaluasi terhadap kementerian BEM PPNS." },
        { kind: "Program Kerja", title: "Lingkar Diskusi Mahasiswa", time: "Mei, Jun, Sep, Okt 2026", pic: "Athirah Reva R., Daffa Nur H., Aldin R. T.", description: "Forum diskusi mahasiswa terkait sarpras, akademik, keuangan, dan kemahasiswaan." },
        { kind: "Program Kerja", title: "Forum Evaluasi Kinerja DPM", time: "Juni 2026", pic: "Arifal Syamsu Hidayat & Carissa Azelia Z.", description: "Forum terbuka evaluasi kinerja DPM PPNS bersama perwakilan prodi & ormawa." },
        { kind: "Agenda", title: "Grup Komtang Komting", time: "1 Periode", pic: "Naili Kamelia Asma", description: "Grup koordinasi WhatsApp Komtang dan Komting seluruh prodi PPNS." }
      ]
    },
    {
      id: "komisi-3",
      group: "KOMISI",
      shortName: "Komisi 3",
      name: "Komisi 3 — Controlling Internal & Keuangan BEM",
      description: "Mengontrol dan mengawasi pelaksanaan proker/agenda BEM PPNS Bidang Internal & Keuangan.",
      vision: "Menjadi tonggak dalam mengontrol serta mengawasi pelaksanaan program kerja dan agenda Badan Eksekutif Mahasiswa PPNS di Bidang Internal dan Keuangan sehingga dapat berjalan transparan serta bertanggung jawab.",
      missions: [
        "Melaksanakan pengawasan yang optimal dan transparan terhadap program kerja serta agenda untuk Bidang internal dan keuangan BEM PPNS.",
        "Menghadirkan controlling yang objektif dan solutif melalui evaluasi serta rekomendasi yang mendorong perbaikan berkelanjutan."
      ],
      members: [
        { id: "k3-1", name: "Alfredo Maulana Rizky", role: "Pengurus Komisi 3", nrp: "", motto: "", photoUrl: "" },
        { id: "k3-2", name: "Yosi Christian Hamonangan Manik", role: "Pengurus Komisi 3", nrp: "", motto: "", photoUrl: "" },
        { id: "k3-3", name: "Nadyn Kusuma Wardani", role: "Pengurus Komisi 3", nrp: "", motto: "", photoUrl: "" },
        { id: "k3-4", name: "Ika Astria Aprilia", role: "Pengurus Komisi 3", nrp: "", motto: "", photoUrl: "" },
        { id: "k3-5", name: "Andhika Sasongko", role: "Pengurus Komisi 3", nrp: "", motto: "", photoUrl: "" },
        { id: "k3-6", name: "Muhammad Atillah Rafi Putra W.", role: "Pengurus Komisi 3", nrp: "", motto: "", photoUrl: "" },
        { id: "k3-7", name: "Iqbal Rafsanjani", role: "Pengurus Komisi 3", nrp: "", motto: "", photoUrl: "" },
        { id: "k3-8", name: "Zelika Apriatul Fuaida", role: "Pengurus Komisi 3", nrp: "", motto: "", photoUrl: "" }
      ],
      programs: [
        { kind: "Program Kerja", title: "Rapat Kerja BEM PPNS 2026/2027", time: "28 Feb – 1 Mar 2026", pic: "Alfredo Maulana Rizky", description: "Forum pembahasan dan pengesahan rancangan proker & agenda BEM PPNS." },
        { kind: "Program Kerja", title: "Inspeksi BEM Bidang Internal & Keuangan", time: "1 Periode", pic: "Yosi Christian H. M., Nadyn K. W., Ika Astria A.", description: "Inspeksi proker Kemendagri, Kesma, PSDM, dan Kementerian Keuangan BEM." },
        { kind: "Program Kerja", title: "Rapat Controlling Bidang Internal & Keuangan", time: "1 Periode", pic: "Andhika S., M. Atillah R. P. W., Iqbal Rafsanjani", description: "Rapat evaluasi dan controlling berkala kementerian bidang internal & keuangan." },
        { kind: "Agenda", title: "Rekapitulasi Komisi 3", time: "1 Periode", pic: "Zelika Apriatul Fuaida", description: "Kompilasi notulensi rapat controlling tengah dan akhir periode." }
      ]
    },
    {
      id: "komisi-4",
      group: "KOMISI",
      shortName: "Komisi 4",
      name: "Komisi 4 — Controlling Pengetahuan & Pergerakan",
      description: "Mengawasi BEM PPNS bidang Sosial Politik, Sosial Masyarakat, serta Riset dan Keilmuan.",
      vision: "Terwujudnya Optimalisasi Fungsi Kontrol terhadap BEM PPNS di bidang Pengetahuan dan Pergerakan yang baik dan objektif serta selaras terhadap KDKM dan GBHK BEM PPNS Periode 2026/2027.",
      missions: [
        "Melaksanakan pengawasan secara optimal dan transparan terhadap BEM PPNS di bidang pengetahuan dan pergerakan.",
        "Melaksanakan kegiatan guna meningkatkan pemahaman BEM PPNS terhadap fungsi kontrol."
      ],
      members: [
        { id: "k4-1", name: "Syifa Atho Illah", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" },
        { id: "k4-2", name: "Sherlya Desi", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" },
        { id: "k4-3", name: "Raditya Dwi Pramana", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" },
        { id: "k4-4", name: "Raffadin Omar Isman", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" },
        { id: "k4-5", name: "Ahmad Faizal Hakim", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" },
        { id: "k4-6", name: "Norma Agustiningsih", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" },
        { id: "k4-7", name: "Nowa Dufasa", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" },
        { id: "k4-8", name: "M. Yahya Al Farabi", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" },
        { id: "k4-9", name: "Nailah Azizah", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" },
        { id: "k4-10", name: "Abiyapto Septian", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" },
        { id: "k4-11", name: "Nuhana Malka Caya", role: "Pengurus Komisi 4", nrp: "", motto: "", photoUrl: "" }
      ],
      programs: [
        { kind: "Program Kerja", title: "Sosialisasi UU Controlling BEM PPNS", time: "11 April 2026", pic: "Syifa Atho Illah, Sherlya Desi, Raditya Dwi P.", description: "Peningkatan pemahaman fungsi kontrol bagi BPH dan seluruh kementerian BEM." },
        { kind: "Program Kerja", title: "Inspeksi Bidang Pengetahuan & Pergerakan", time: "1 Periode", pic: "Raffadin Omar I., Ahmad Faizal H., Norma A.", description: "Inspeksi proker Kementerian Sospol, Sosmas, serta Riset dan Keilmuan." },
        { kind: "Program Kerja", title: "Rapat Controlling Pengetahuan & Pergerakan", time: "1 Periode", pic: "Nowa Dufasa, M. Yahya Al Farabi, Nailah Azizah", description: "Rapat controlling berkala bersama kementerian terkait dan Komisi 2." },
        { kind: "Agenda", title: "Rekapitulasi Kontrol (Final Book)", time: "1 Periode", pic: "Abiyapto Septian, Nuhana Malka C., Nailah Azizah", description: "Kompilasi notulensi & press release Instagram tengah dan akhir periode." }
      ]
    },
    {
      id: "komisi-5",
      group: "KOMISI",
      shortName: "Komisi 5",
      name: "Komisi 5 — Controlling Eksternal, Kominfo & Adkes",
      description: "Mengawasi kinerja BEM PPNS bidang Eksternal, KOMINFO, serta Administrasi & Kesekretariatan.",
      vision: "Terwujudnya komisi 5 dengan fungsi kontrol yang optimal dan objektif terhadap kinerja BEM PPNS pada bidang Eksternal, KOMINFO serta Administrasi dan Kesekretariatan.",
      missions: [
        "Melaksanakan pengawasan berkelanjutan dan evaluasi terhadap kinerja BEM PPNS pada bidang Eksternal, KOMINFO serta Administrasi dan Kesekretariatan.",
        "Memaksimalkan transparansi kinerja BEM PPNS pada bidang Eksternal, KOMINFO serta Administrasi dan Kesekretariatan."
      ],
      members: [
        { id: "k5-1", name: "Tri Hendika Bayu Samodra", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-2", name: "Moch. Royhan Hafidul Ahkam", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-3", name: "Natasya Aulia Rachma", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-4", name: "Ahmad Dziky Adzkiya'", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-5", name: "Laila Asyika Maulidia", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-6", name: "Andhyka Bayu Prasetyo", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-7", name: "Fikri Nur Fadhilah", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-8", name: "Arkadio Pratama", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-9", name: "Fawwaz Dwija Rizqiawan", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-10", name: "Anya Nova Yurika", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-11", name: "Alfi Amilush Sholih", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" },
        { id: "k5-12", name: "Tio Andra Alfian", role: "Pengurus Komisi 5", nrp: "", motto: "", photoUrl: "" }
      ],
      programs: [
        { kind: "Program Kerja", title: "INSPEKTRA", time: "1 Periode", pic: "Tri Hendika B. S., Moch. Royhan H. A., Natasya A. R.", description: "Inspeksi program kerja dan agenda bidang Eksternal, KOMINFO, & Adkes BEM." },
        { kind: "Program Kerja", title: "RALEKSTRA", time: "1 Periode", pic: "Ahmad Dziky A., Laila Asyika M., Andhyka Bayu P.", description: "Rapat controlling kementerian bidang Eksternal, KOMINFO, & Adkes BEM." },
        { kind: "Program Kerja", title: "LPJ BEM PPNS Periode 2026/2027", time: "7–11 Desember 2026", pic: "Fikri Nur F., Arkadio Pratama, Fawwaz Dwija R.", description: "Sidang Laporan Pertanggungjawaban BEM PPNS Periode 2026/2027." },
        { kind: "Agenda", title: "Rekapitulasi Komisi 5", time: "1 Periode", pic: "Anya Nova Y., Alfi Amilush S., Tio Andra Alfian", description: "Kompilasi notulensi rapat controlling di Google Drive." }
      ]
    },
    {
      id: "komisi-6",
      group: "KOMISI",
      shortName: "Komisi 6",
      name: "Komisi 6 — Kontroling Hima Prodi PPNS",
      description: "Melaksanakan fungsi pengawasan dan pengawalan aspirasi terhadap 12 Hima Prodi PPNS.",
      vision: "Terwujudnya fungsi kontrol dan pengawasan aspirasi terhadap kinerja Hima Prodi PPNS secara optimal.",
      missions: [
        "Menyelenggarakan Inspeksi Hima Prodi PPNS secara berkala sebagai instrumen evaluasi dan pengawasan kinerja eksekutif di tingkat prodi.",
        "Mengoptimalkan Rapat Controlling Hima Prodi PPNS sebagai sarana penyerapan, pengawalan, dan penyampaian aspirasi mahasiswa.",
        "Membangun mekanisme kontrol yang transparan dan objektif.",
        "Mengadakan kegiatan guna meningkatkan pemahaman Hima Prodi PPNS terhadap fungsi kontrol."
      ],
      members: [
        { id: "k6-1", name: "Ginaris Aaqilla F.", role: "Ketua Komisi", nrp: "0624040074", motto: "BERKEMBANG BAIK SEBELUM BERKEMBANG BIAK", photoUrl: "" },
        { id: "k6-2", name: "Zahro Nur Abida", role: "Wakil Ketua Komisi", nrp: "0525040266", motto: "Lebih baik gagal setelah mencoba daripada kalah karena tidak berani memulai", photoUrl: "" },
        { id: "k6-3", name: "Dona Selfiyana Andini", role: "Sekretaris Komisi", nrp: "0625040038", motto: "Jalani aja dulu", photoUrl: "" },
        { id: "k6-4", name: "Putri Kasih Aulia", role: "Bendahara Komisi", nrp: "0125030071", motto: "YOLO", photoUrl: "" },
        { id: "k6-5", name: "Rezky Ramdzan A. P.", role: "Anggota", nrp: "0925040087", motto: "", photoUrl: "" },
        { id: "k6-6", name: "M. Fajar Maulana", role: "Anggota", nrp: "1025040136", motto: "U can always Begin again", photoUrl: "" },
        { id: "k6-7", name: "Aisyah Assafaila Fitri Aszahra", role: "Anggota", nrp: "1125040059", motto: "Di atas langit masih ada langit", photoUrl: "" },
        { id: "k6-8", name: "Adika Marzuki I. N.", role: "Anggota", nrp: "0425040001", motto: "Senyumin aja", photoUrl: "" },
        { id: "k6-9", name: "M. Afif Rajab", role: "Anggota", nrp: "0525040223", motto: "Keep moving", photoUrl: "" },
        { id: "k6-10", name: "Ghazy Bayu Ahmaddien", role: "Staf Ahli", nrp: "0525040218", motto: "Do What You Want, Prove What You've Done", photoUrl: "" },
        { id: "k6-11", name: "Dzakira Candra Alya N. L.", role: "Staf Ahli", nrp: "0525040187", motto: "", photoUrl: "" },
        { id: "k6-12", name: "Adi Putra Kurniawan", role: "Staf Ahli", nrp: "0825040090", motto: "Passion before action", photoUrl: "" },
        { id: "k6-13", name: "Laila Nurul Hidayah", role: "Staf Ahli", nrp: "1025040046", motto: "Kesuksesan besar dimulai dari langkah kecil", photoUrl: "" },
        { id: "k6-14", name: "Dhita Amelia R.", role: "Staf Ahli", nrp: "0225030063", motto: "Semangat 45, stamina 25", photoUrl: "" },
        { id: "k6-15", name: "Mochamad Akbar Oktaviano", role: "Staf Magang", nrp: "0326040077", motto: "Satya Wira Dharma", photoUrl: "" },
        { id: "k6-16", name: "Putri Aurellia Febrianti", role: "Staf Magang", nrp: "0526040118", motto: "let whoever think whatever", photoUrl: "" },
        { id: "k6-17", name: "Nur Ahmad Zaki", role: "Staf Magang", nrp: "0126040053", motto: "When you want it the most, there's no easy way out", photoUrl: "" },
        { id: "k6-18", name: "El-Khira Yamato Kurniawan", role: "Staf Magang", nrp: "0926040041", motto: "golekono dewe", photoUrl: "" },
        { id: "k6-19", name: "Azaria Davita Hanna", role: "Staf Magang", nrp: "0226030066", motto: "tetap tenang", photoUrl: "" },
        { id: "k6-20", name: "Mochammad Bayu Andika P.", role: "Staf Magang", nrp: "1226040028", motto: "", photoUrl: "" }
      ],
      programs: [
        { kind: "Program Kerja", title: "Inspeksi Hima Prodi PPNS", time: "Mar–Des 2026", pic: "Zahro Nur Abida & Ghazy Bayu Ahmaddien", description: "Inspeksi rutin proker/agenda pada 12 Hima Prodi PPNS." },
        { kind: "Program Kerja", title: "Rapat Controlling Hima Prodi PPNS", time: "Mar–Des 2026", pic: "Muhammad Afif Rajab", description: "Rapat controlling berkala 2x per periode untuk tiap Hima Prodi." },
        { kind: "Program Kerja", title: "Sosialisasi UU Controlling Hima Prodi", time: "April 2026", pic: "Adika Marzuki Ilham Nitya", description: "Peningkatan pemahaman sistem controlling bagi seluruh Hima Prodi." },
        { kind: "Program Kerja", title: "Inspeksi ASPRO (Aspirasi Hima Prodi)", time: "Mar–Des 2026", pic: "Rezky Ramdzan A. P. & Adi Putra Kurniawan", description: "Kajian dan penyusunan laporan aspirasi tingkat program studi." },
        { kind: "Agenda", title: "Final Book Hima Prodi PPNS", time: "Mar–Des 2026", pic: "Aisyah Assafaila Fitri Aszahra", description: "Kompilasi Final Book notulensi Rapat Controlling Hima Prodi." }
      ]
    },
    {
      id: "biro-hk",
      group: "BIRO",
      shortName: "Biro HK",
      name: "Biro Humas dan Kelembagaan (HK)",
      description: "Pusat koordinasi, komunikasi kelembagaan internal/eksternal, rekrutmen, dan suksesi PEMIRA.",
      vision: "Menjadikan Biro Humas dan Kelembagaan sebagai pusat koordinasi dan komunikasi strategis yang mampu membangun citra positif serta sinergi kolaboratif DPM PPNS di lingkup internal maupun eksternal.",
      missions: [
        "Meningkatkan eksistensi dan citra positif lembaga melalui koordinasi dan komunikasi.",
        "Membangun sistem koordinasi yang integratif untuk memfasilitasi pelaksanaan suksesi kepemimpinan kampus yang independen.",
        "Memperluas jaringan kerja sama dengan lembaga legislatif eksternal."
      ],
      members: [
        { id: "hk-1", name: "Diki Wijaya", role: "Ketua Biro", nrp: "0824040006", motto: "Jadilah emas dimanapun kamu berada.", photoUrl: "" },
        { id: "hk-2", name: "Kerubin Nalevan Satria B.", role: "Wakil Ketua Biro", nrp: "0524040016", motto: "", photoUrl: "" },
        { id: "hk-3", name: "Aisyah Sintia Bella", role: "Bendahara", nrp: "0525040239", motto: "", photoUrl: "" },
        { id: "hk-4", name: "Putra Syahin Amalan Aliy", role: "Anggota", nrp: "1025040114", motto: "", photoUrl: "" },
        { id: "hk-5", name: "Fahmi Jauhari", role: "Anggota", nrp: "0824040103", motto: "", photoUrl: "" },
        { id: "hk-6", name: "Ranggapanuntun El-Ayyubi R K", role: "Anggota", nrp: "0925040085", motto: "", photoUrl: "" },
        { id: "hk-7", name: "Gali Al Ayyubi", role: "Anggota", nrp: "0925040131", motto: "", photoUrl: "" },
        { id: "hk-8", name: "Wafiq Azizah", role: "Staff Ahli", nrp: "0525040207", motto: "Take the risk or lose the chance.", photoUrl: "" },
        { id: "hk-9", name: "Anggita Ananda Askar", role: "Staff Magang", nrp: "0326030035", motto: "Keep Going", photoUrl: "" },
        { id: "hk-10", name: "Naura Zavanah", role: "Staff Magang", nrp: "1026040055", motto: "You can always begin again", photoUrl: "" },
        { id: "hk-11", name: "Melga Auriel Wandira", role: "Staff Magang", nrp: "1326040013", motto: "One step at a time.", photoUrl: "" },
        { id: "hk-12", name: "Hisyam Nur Wakhid", role: "Staff Magang", nrp: "1326040009", motto: "Perbanyak relasi untuk mendapatkan ilmu baru", photoUrl: "" }
      ],
      programs: [
        { kind: "Program Kerja", title: "Open Recruitment Staff Ahli & Staff Magang", time: "Jan & Sep 2026", pic: "Aisyah Sintia Bella, Putra Syahin A. A., Dewi I.", description: "Rekrutmen dan screening SDM Staff Ahli & Staff Magang DPM PPNS." },
        { kind: "Program Kerja", title: "Pemilihan Umum Raya (PEMIRA)", time: "Apr–Nov 2026", pic: "Fahmi Jauhari, Genza A., Ranggapanuntun, Wafiq A.", description: "Pembekalan delegasi prodi, uji kelayakan, hingga pelantikan KPU Pusat." },
        { kind: "Program Kerja", title: "Study Banding DPM PPNS 2026", time: "27 September 2026", pic: "Aisyah Sintia Bella & Genza Arkhadian", description: "Pertukaran wawasan & penandatanganan MoU dengan legislatif eksternal." },
        { kind: "Agenda", title: "Welcome Party & Penerimaan Studi Banding", time: "Feb, Jun, & Sep 2026", pic: "Gali Al Ayyubi, Putra Syahin, Kerubin N. S. B.", description: "Penyambutan Staf Ahli, Staf Magang, serta tuan rumah Penerimaan Stuban." }
      ]
    },
    {
      id: "biro-latbang",
      group: "BIRO",
      shortName: "Biro Latbang",
      name: "Biro Pelatihan dan Pengembangan (Latbang)",
      description: "Mengembangkan kompetensi sumber daya manusia internal maupun eksternal DPM PPNS.",
      vision: "Menjadikan Biro Pelatihan dan Pengembangan sebagai tempat mengembangkan sumber daya mahasiswa baik dalam lingkup internal maupun eksternal DPM PPNS.",
      missions: [
        "Meningkatkan sumber daya DPM PPNS melalui pelatihan dan pengembangan.",
        "Membuat wadah pelatihan dan pengembangan bagi Mahasiswa Aktif PPNS."
      ],
      members: [
        { id: "lb-1", name: "Karisma Ayu Sri Pamungkas", role: "Ketua Biro", nrp: "1124040077", motto: "If you can't say something nice, don't say nothing at all", photoUrl: "" },
        { id: "lb-2", name: "M. Rijal Fi Aunillah", role: "Wakil Ketua Biro", nrp: "0425040103", motto: "Harta, Tahta, Mie Ayam", photoUrl: "" },
        { id: "lb-3", name: "Inton Tazakka", role: "Sekretaris", nrp: "0625040070", motto: "", photoUrl: "" },
        { id: "lb-4", name: "Syafiyyah Amirah Fitri", role: "Bendahara", nrp: "0225030026", motto: "", photoUrl: "" },
        { id: "lb-5", name: "Fauzan Sandy Kurnia", role: "Anggota", nrp: "0925040130", motto: "", photoUrl: "" },
        { id: "lb-6", name: "Davila Zaki Firmansah", role: "Anggota", nrp: "0724040078", motto: "", photoUrl: "" },
        { id: "lb-7", name: "Akhmad Zulfi Sulaiman", role: "Anggota", nrp: "0425040093", motto: "", photoUrl: "" },
        { id: "lb-8", name: "Samsu Duha", role: "Anggota", nrp: "0425040087", motto: "", photoUrl: "" },
        { id: "lb-9", name: "Nailah Anindhyta Putri", role: "Anggota", nrp: "0525040258", motto: "", photoUrl: "" },
        { id: "lb-10", name: "Daffa Dwifebri Aryatedja", role: "Staff Ahli", nrp: "1025040008", motto: "", photoUrl: "" },
        { id: "lb-11", name: "Sevira Yolandhasari", role: "Staff Ahli", nrp: "1124040090", motto: "", photoUrl: "" },
        { id: "lb-12", name: "Achmad Abdillah Dhiyaulmiqdad", role: "Staff Ahli", nrp: "0225030001", motto: "selagi gak salah gak perlu ngalah", photoUrl: "" },
        { id: "lb-13", name: "Isabella Revalina Putri", role: "Staff Magang", nrp: "1026040081", motto: "Pelan-pelan, asal tetap berjalan", photoUrl: "" },
        { id: "lb-14", name: "Julian Didhan Kurnia", role: "Staff Magang", nrp: "0926040112", motto: "Muda kaya raya meninggal masuk surga", photoUrl: "" },
        { id: "lb-15", name: "Mochammad Rasya Hafidz F.", role: "Staff Magang", nrp: "1326040014", motto: "Mulai saja dulu", photoUrl: "" },
        { id: "lb-16", name: "Ahmad Syaifudin Aly Pranata", role: "Staff Magang", nrp: "0226030034", motto: "Ganti kata GAGAL dengan MENCOBA LAGI!", photoUrl: "" }
      ],
      programs: [
        { kind: "Program Kerja", title: "Bimbingan Teknis 1, 2, & 3", time: "Feb & Apr 2026", pic: "Davila Zaki F., Fauzan Sandy K., Akhmad Zulfi S.", description: "Pembekalan tupoksi DPM, penyusunan proposal/RAB, serta simulasi LPJ." },
        { kind: "Program Kerja", title: "Pelatihan Inspeksi 2026", time: "17 April 2026", pic: "Nailah Anindhyta & Sevira Yolandhasari", description: "Pelatihan teknis menginspeksi program kerja BEM & Hima Prodi." },
        { kind: "Program Kerja", title: "Sosialisasi DPM Periode 2026/2027", time: "2 September 2026", pic: "Samsu Duha & Inton Tazakka", description: "Pengenalan peran, fungsi, dan struktur DPM kepada mahasiswa PPNS." },
        { kind: "Program Kerja", title: "Sekolah Pimpinan Sidang DPM PPNS", time: "Mei–Nov 2026", pic: "M. Rijal Fi A., Achmad Abdillah D., Sevira Y.", description: "Kajian kurikulum dan pelatihan memimpin sidang sesuai KDKM PPNS." },
        { kind: "Agenda", title: "Pembekalan CA-DPM 2026/2027", time: "Januari 2027", pic: "Syafiyyah Amirah Fitri & Daffa Dwifebri A.", description: "Pembekalan awal Calon Anggota DPM PPNS periode selanjutnya." }
      ]
    },
    {
      id: "biro-medinfo",
      group: "BIRO",
      shortName: "Biro Medinfo",
      name: "Biro Media dan Informasi (Medinfo)",
      description: "Pusat informasi, publikasi kreatif, dan konten edukasi legislatif DPM PPNS.",
      vision: "Menjadikan Biro Media dan Informasi sebagai pusat informasi yang akurat dan transparan melalui penyaluran konten yang kreatif dan inovatif dari Dewan Perwakilan Mahasiswa untuk Keluarga Mahasiswa PPNS & Pihak Eksternal.",
      missions: [
        "Mengembangkan konten informasi yang kreatif dan inovatif terhadap perkembangan tren media sosial guna meningkatkan daya tarik KM PPNS & pihak eksternal.",
        "Menyelenggarakan program penyaluran konten yang bersifat edukatif bagi Keluarga Mahasiswa PPNS & pihak eksternal."
      ],
      members: [
        { id: "mi-1", name: "Alypasha Fadillah Ilham", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" },
        { id: "mi-2", name: "Muhammad Rafly Nurdiansyah", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" },
        { id: "mi-3", name: "Muhammad Amar Fuad", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" },
        { id: "mi-4", name: "Wildan Aeng Fandia", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" },
        { id: "mi-5", name: "Azmi Ramadhan", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" },
        { id: "mi-6", name: "Dzul Hilmi Abyansyah", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" },
        { id: "mi-7", name: "Aldia Syifaa Dabarath", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" },
        { id: "mi-8", name: "Mahardika Rahardhi", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" },
        { id: "mi-9", name: "Daniswara Jagadditha Firjatullah", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" },
        { id: "mi-10", name: "Salsabilah Wardhani", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" },
        { id: "mi-11", name: "Muhammad Rizal Aprilianto", role: "Pengurus Biro Medinfo", nrp: "", motto: "", photoUrl: "" }
      ],
      programs: [
        { kind: "Program Kerja", title: "Publikasi DPM", time: "1 Periode", pic: "Tim Biro Medinfo & PIC Komisi/Biro", description: "Publikasi seluruh kegiatan BPI, Komisi 1–6, dan Biro di Instagram & TikTok." },
        { kind: "Program Kerja", title: "Eksplorasi Legislasi (EKSIS)", time: "Mar–Nov 2026", pic: "Muhammad Amar Fuad & Aldia Syifaa Dabarath", description: "Konten edukasi legislasi berkala di Instagram, TikTok, dan YouTube." },
        { kind: "Agenda", title: "Pembuatan Video Profil DPM", time: "31 Juli 2026", pic: "Muhammad Rafly N. & Salsabilah Wardhani", description: "Produksi dan publikasi video profil resmi DPM PPNS." },
        { kind: "Agenda", title: "Publikasi Hari Besar & Video Lirik Lagu Wajib", time: "1 Periode", pic: "Dzul Hilmi A., M. Rizal A., Mahardika R., Wildan A. F.", description: "Peringatan hari besar serta video lirik Hymne PPNS, Indonesia Raya, & Darah Juang." }
      ]
    }
  ]
};
