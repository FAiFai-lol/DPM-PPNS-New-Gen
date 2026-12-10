/**
 * Konfigurasi koneksi Supabase untuk DPM PPNS — Parlemen Paramantara.
 * Publishable key aman digunakan di sisi frontend karena akses tulis
 * dilindungi oleh Row Level Security (RLS) dan Supabase Auth.
 */
window.PARAMANTARA_SUPABASE_CONFIG = {
  url: "https://uzjwenrvmjdafpqwwqhs.supabase.co",
  publishableKey: "sb_publishable_rqz65HK6KmZ1M2_IRdpZSw_a-56AXZS",
  table: "linktree_config",
  rowId: "paramantara"
};
