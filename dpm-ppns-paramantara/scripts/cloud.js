/**
 * Supabase Cloud Client Wrapper untuk DPM PPNS — Parlemen Paramantara.
 * Menangani Auth tim pengurus serta baca/tulis konfigurasi ke tabel linktree_config.
 */
(function (global) {
  const SQL_SETUP =
    "create table if not exists public.linktree_config (\n" +
    "  id text primary key,\n" +
    "  data jsonb not null,\n" +
    "  updated_at timestamptz not null default now(),\n" +
    "  updated_by text\n" +
    ");\n\n" +
    "alter table public.linktree_config enable row level security;\n\n" +
    'create policy "Public can read linktree config"\n' +
    "  on public.linktree_config for select\n" +
    "  to anon, authenticated using (true);\n\n" +
    'create policy "Authenticated team can insert config"\n' +
    "  on public.linktree_config for insert\n" +
    "  to authenticated with check (true);\n\n" +
    'create policy "Authenticated team can update config"\n' +
    "  on public.linktree_config for update\n" +
    "  to authenticated using (true) with check (true);";

  let clientInstance = null;

  function getConfig() {
    return global.PARAMANTARA_SUPABASE_CONFIG || null;
  }

  function isConfigured() {
    const cfg = getConfig();
    return Boolean(cfg && cfg.url && cfg.publishableKey && global.supabase && global.supabase.createClient);
  }

  function getClient() {
    if (clientInstance) return clientInstance;
    if (!isConfigured()) return null;
    const cfg = getConfig();
    clientInstance = global.supabase.createClient(cfg.url, cfg.publishableKey);
    return clientInstance;
  }

  async function getSession() {
    const sb = getClient();
    if (!sb) return { session: null, user: null, error: "SDK Supabase belum termuat" };
    try {
      const res = await sb.auth.getSession();
      const session = res.data && res.data.session ? res.data.session : null;
      return { session: session, user: session ? session.user : null, error: res.error ? res.error.message : null };
    } catch (e) {
      return { session: null, user: null, error: e.message };
    }
  }

  async function signIn(email, password) {
    const sb = getClient();
    if (!sb) return { ok: false, error: "Koneksi Supabase tidak tersedia (periksa koneksi internet)." };
    try {
      const res = await sb.auth.signInWithPassword({ email: email, password: password });
      if (res.error) {
        return { ok: false, error: res.error.message };
      }
      return { ok: true, user: res.data.user, session: res.data.session };
    } catch (e) {
      return { ok: false, error: e.message || "Gagal login ke Supabase" };
    }
  }

  async function signOut() {
    const sb = getClient();
    if (!sb) return;
    try {
      await sb.auth.signOut();
    } catch (e) {}
  }

  function onAuthStateChange(callback) {
    const sb = getClient();
    if (!sb || typeof callback !== "function") return null;
    const sub = sb.auth.onAuthStateChange(function (_event, session) {
      callback(session ? session.user : null, session);
    });
    return sub && sub.data ? sub.data.subscription : null;
  }

  async function fetchPublicConfig() {
    const sb = getClient();
    const cfg = getConfig();
    if (!sb || !cfg) {
      return { ok: false, data: null, error: "Supabase belum terkonfigurasi" };
    }
    try {
      const res = await sb
        .from(cfg.table || "linktree_config")
        .select("data, updated_at, updated_by")
        .eq("id", cfg.rowId || "paramantara")
        .maybeSingle();

      if (res.error) {
        return { ok: false, data: null, error: res.error.message, code: res.error.code };
      }
      if (!res.data || !res.data.data) {
        return { ok: true, data: null, updatedAt: null, updatedBy: null };
      }
      return {
        ok: true,
        data: res.data.data,
        updatedAt: res.data.updated_at || null,
        updatedBy: res.data.updated_by || null
      };
    } catch (e) {
      return { ok: false, data: null, error: e.message || "Gagal mengambil data cloud" };
    }
  }

  async function saveCloudConfig(state, userEmail) {
    const sb = getClient();
    const cfg = getConfig();
    if (!sb || !cfg) {
      return { ok: false, error: "Supabase belum terkonfigurasi" };
    }
    try {
      const cleanState = global.ParamantaraStore
        ? global.ParamantaraStore.mergeWithDefaults(state)
        : state;

      const payload = {
        id: cfg.rowId || "paramantara",
        data: cleanState,
        updated_at: new Date().toISOString(),
        updated_by: userEmail || "tim-dpm"
      };

      const res = await sb
        .from(cfg.table || "linktree_config")
        .upsert(payload, { onConflict: "id" })
        .select("updated_at, updated_by")
        .single();

      if (res.error) {
        return { ok: false, error: res.error.message, code: res.error.code };
      }
      return {
        ok: true,
        updatedAt: res.data ? res.data.updated_at : payload.updated_at,
        updatedBy: res.data ? res.data.updated_by : payload.updated_by
      };
    } catch (e) {
      return { ok: false, error: e.message || "Gagal menyimpan ke Supabase" };
    }
  }

  global.ParamantaraCloud = {
    SQL_SETUP: SQL_SETUP,
    isConfigured: isConfigured,
    getSession: getSession,
    signIn: signIn,
    signOut: signOut,
    onAuthStateChange: onAuthStateChange,
    fetchPublicConfig: fetchPublicConfig,
    saveCloudConfig: saveCloudConfig
  };
})(window);
