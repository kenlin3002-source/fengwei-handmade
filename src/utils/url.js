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

/**
 * 解析作品與素材圖片路徑（保留絕對網址、data URI 與已帶前導斜線的路徑）。
 */
export function resolveImageUrl(path) {
  if (!path) return '';
  if (/^(https?:|data:|\/)/i.test(path)) return path;
  return withBase(path);
}

/**
 * 取得作品完整圖片陣列（優先採用多圖陣列 images，其次退回單圖 image）。
 */
export function getWorkImages(item) {
  const raw =
    item && Array.isArray(item.images) && item.images.length > 0
      ? item.images
      : item && item.image
        ? [item.image]
        : [];
  return raw.map(resolveImageUrl);
}
