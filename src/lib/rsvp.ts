export interface WishRecord {
  name: string;
  attendance: string;
  guests: number;
  message: string;
  createdAt: string;
}

interface SupabaseWishRow {
  guest_name: string;
  attendance: string;
  guest_count: number;
  message: string;
  created_at: string;
}

const SUPABASE_URL = (import.meta.env.PUBLIC_SUPABASE_URL || '').replace(/\/$/, '');
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 1000));
  if (Number.isNaN(diffSec) || diffSec < 60) return 'Baru saja';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} menit lalu`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} jam lalu`;
  return `${Math.floor(diffSec / 86400)} hari lalu`;
}

function localKey(slug: string): string {
  return `tautjanji_wishes_${slug}`;
}

function readLocal(slug: string): WishRecord[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(localKey(slug)) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocal(slug: string, record: WishRecord): void {
  try {
    const current = readLocal(slug);
    current.push(record);
    localStorage.setItem(localKey(slug), JSON.stringify(current));
  } catch {
    // ignore storage errors in private browsing
  }
}

export async function fetchWishes(slug: string): Promise<WishRecord[]> {
  if (!isSupabaseConfigured) {
    return readLocal(slug);
  }

  try {
    const url = `${SUPABASE_URL}/rest/v1/invitation_wishes?invitation_slug=eq.${encodeURIComponent(
      slug
    )}&select=guest_name,attendance,guest_count,message,created_at&order=created_at.asc&limit=80`;

    const res = await fetch(url, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = (await res.json()) as SupabaseWishRow[];
    return rows.map((row) => ({
      name: row.guest_name,
      attendance: row.attendance,
      guests: row.guest_count,
      message: row.message,
      createdAt: formatRelativeTime(row.created_at),
    }));
  } catch {
    return readLocal(slug);
  }
}

export async function submitWish(
  slug: string,
  payload: Omit<WishRecord, 'createdAt'>
): Promise<{ ok: boolean; mode: 'supabase' | 'local'; record: WishRecord }> {
  const record: WishRecord = { ...payload, createdAt: 'Baru saja' };

  if (!isSupabaseConfigured) {
    writeLocal(slug, record);
    return { ok: true, mode: 'local', record };
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/invitation_wishes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        invitation_slug: slug,
        guest_name: payload.name,
        attendance: payload.attendance,
        guest_count: payload.guests,
        message: payload.message,
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { ok: true, mode: 'supabase', record };
  } catch {
    writeLocal(slug, record);
    return { ok: true, mode: 'local', record };
  }
}
