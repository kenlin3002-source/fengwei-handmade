/* =========================================================
   鳳尾手作｜首頁作品集與燈箱初始化入口
   ========================================================= */

import { lightbox } from './lightbox.js';
import { gallery } from './gallery.js';

export function initHomeGallery() {
  lightbox.init({
    onTagClick: function (tag) {
      gallery.filterByTag(tag);
    },
  });
  gallery.init({ lightbox });

  // 保留除錯與未來外部資料注入介面
  window.Fengwei = window.Fengwei || {};
  window.Fengwei.gallery = gallery;
  window.Fengwei.lightbox = lightbox;
}
