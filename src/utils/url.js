/**
 * 結合 Astro 的 BASE_URL 產生正確的站內或靜態資源路徑，
 * 同時相容本機開發（/）、GitHub Pages（/fengwei-handmade/）與 Cloudflare Pages（/）。
 */
export function withBase(path = '') {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const cleanPath = String(path).replace(/^\/+/, '');
  if (!cleanPath) return base ? `${base}/` : '/';
  return `${base}/${cleanPath}`;
}
