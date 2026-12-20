/* =========================================================
   鳳尾手作｜網站設定與品牌資訊 (Site Configuration)
   未來若要新增 LINE 連結、修改標語或調整課程項目，改這裡即可！
   ========================================================= */

export const siteConfig = {
  brandName: '鳳尾手作',
  brandEn: 'Fengwei Handmade',
  founder: '婉碧老師',
  slogan: '因為喜歡而開始～ 因為開始而喜歡～',
  links: {
    instagram: 'https://www.instagram.com/fengwei36/',
    instagramHandle: '@fengwei36',
    pinkoi: 'https://www.pinkoi.com/store/joe68823',
    pinkoiStore: 'pinkoi.com/store/joe68823',
  },
  // 季節檔期微通知帶（預設關閉不顯示；日後改由管理後台動態控管）
  announcement: {
    enabled: false,
    text: '',
    ctaLabel: '',
    href: '',
    external: false,
  },
  featuredLimit: 12,
  categoryLimit: 18,
  categories: [
    { id: 'featured', label: '精選作品' },
    { id: 'bags', label: '包袋提袋' },
    { id: 'tissue', label: '面紙套系列' },
    { id: 'pouches', label: '日常布小物' },
    { id: 'seasonal', label: '季節特色' },
  ],
  getCategoryLabel: function (categoryId) {
    if (!this._categoryMap) {
      this._categoryMap = new Map(
        (this.categories || []).map(function (c) {
          return [c.id, c.label];
        })
      );
    }
    return this._categoryMap.get(categoryId) || '';
  },
};
