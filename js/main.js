/* =========================================================
   鳳尾手作｜網站主程式入口 (Main Entrypoint)
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  if (window.Fengwei && window.Fengwei.navigation) {
    window.Fengwei.navigation.init();
  }
  if (window.Fengwei && window.Fengwei.lightbox) {
    window.Fengwei.lightbox.init();
  }
  if (window.Fengwei && window.Fengwei.gallery) {
    window.Fengwei.gallery.init();
  }

  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = String(Math.max(2027, new Date().getFullYear()));
  }
});
