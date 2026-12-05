import { APP_CONFIG } from './config';

export interface ReleaseInfo {
  tagName: string;
  exeUrl: string;
  apkUrl: string;
}

export interface StoreSummary {
  storeName: string;
  currency: string;
  updatedAt: string;
  productsCount: number;
  invoicesCount: number;
}

export async function fetchLatestRelease(): Promise<ReleaseInfo> {
  const fallback: ReleaseInfo = {
    tagName: APP_CONFIG.fallbackVersion,
    exeUrl: `https://github.com/${APP_CONFIG.githubOwner}/${APP_CONFIG.githubRepo}/releases/latest`,
    apkUrl: `https://github.com/${APP_CONFIG.githubOwner}/${APP_CONFIG.githubRepo}/releases/latest`,
  };

  try {
    const res = await fetch(
      `https://api.github.com/repos/${APP_CONFIG.githubOwner}/${APP_CONFIG.githubRepo}/releases/latest`,
      { headers: { Accept: 'application/vnd.github+json' } }
    );
    if (!res.ok) return fallback;

    const data = await res.json();
    const assets: Array<{ name?: string; browser_download_url?: string }> = Array.isArray(data.assets)
      ? data.assets
      : [];

    const exe = assets.find((a) => (a.name ?? '').toLowerCase().endsWith('.exe'));
    const apk = assets.find((a) => (a.name ?? '').toLowerCase().endsWith('.apk'));

    return {
      tagName: typeof data.tag_name === 'string' && data.tag_name ? data.tag_name : fallback.tagName,
      exeUrl: exe?.browser_download_url ?? fallback.exeUrl,
      apkUrl: apk?.browser_download_url ?? fallback.apkUrl,
    };
  } catch {
    return fallback;
  }
}

async function supabaseGet<T>(table: string, query: string): Promise<T[]> {
  const url = `${APP_CONFIG.supabaseUrl}/rest/v1/${table}?${query}`;
  const res = await fetch(url, {
    headers: {
      apikey: APP_CONFIG.supabaseAnonKey,
      Authorization: `Bearer ${APP_CONFIG.supabaseAnonKey}`,
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(`HTTP_${res.status}`);
  }
  const data = await res.json();
  return Array.isArray(data) ? (data as T[]) : [];
}

export async function verifyStoreInCloud(rawKey: string): Promise<StoreSummary> {
  const storeKey = rawKey.trim();
  if (!storeKey || storeKey.length > 120) {
    throw new Error('يرجى إدخال مفتاح متجر صالح.');
  }

  const encodedKey = encodeURIComponent(storeKey);

  const [settingsRows, productRows, invoiceRows] = await Promise.all([
    supabaseGet<{ store_name?: string; currency_symbol?: string; updated_at?: string }>(
      'sync_settings',
      `store_key=eq.${encodedKey}&select=store_name,currency_symbol,updated_at&limit=1`
    ),
    supabaseGet<{ id?: number }>(
      'sync_products',
      `store_key=eq.${encodedKey}&select=id&limit=1000`
    ),
    supabaseGet<{ id?: number }>(
      'sync_invoices',
      `store_key=eq.${encodedKey}&select=id&limit=1000`
    ),
  ]);

  if (settingsRows.length === 0) {
    throw new Error('لم يتم العثور على متجر مسجل بهذا المفتاح.');
  }

  const info = settingsRows[0];
  return {
    storeName: info.store_name?.trim() || 'متجر نبراس SofT',
    currency: info.currency_symbol?.trim() || 'ريال',
    updatedAt: info.updated_at?.replace('T', ' ').slice(0, 16) || 'متصل',
    productsCount: productRows.length,
    invoicesCount: invoiceRows.length,
  };
}
