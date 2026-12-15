"""
鳳尾手作｜作品集資料與圖片完整性健檢腳本（Zero-Dependency Python）

檢查項目：
1. js/data/works.js 中所有作品 id 唯一性與必填欄位
2. category 是否存在於 js/data/siteConfig.js 的分類定義
3. 圖片路徑是否存在且檔名「大小寫完全一致」（防止 GitHub Pages Linux 破圖）
4. 各分類卡片數量是否超過 siteConfig.js 的 categoryLimit（預設 18）
5. 標記 featured: true 的作品主圖解析度長邊是否 >= 900px
6. 統計 #標籤 使用次數，提示是否有單一標籤（count == 1）

執行方式：
  python scripts/validate_works.py
"""

from __future__ import annotations

import collections
import re
import struct
import sys
from pathlib import Path


def read_image_dimensions(path: Path) -> tuple[int, int] | None:
    """純 Python 讀取 JPEG / PNG 圖片寬高（不依賴 Pillow）。"""
    data = path.read_bytes()
    # PNG
    if data[:8] == b"\x89PNG\r\n\x1a\n" and len(data) >= 24:
        w, h = struct.unpack(">II", data[16:24])
        return w, h
    # JPEG
    if data[:2] == b"\xff\xd8":
        i = 2
        n = len(data)
        while i < n:
            if data[i] != 0xFF:
                i += 1
                continue
            while i < n and data[i] == 0xFF:
                i += 1
            if i >= n:
                break
            marker = data[i]
            i += 1
            if marker in (0xD8, 0xD9) or (0xD0 <= marker <= 0xD7):
                continue
            if i + 2 > n:
                break
            seg_len = struct.unpack(">H", data[i : i + 2])[0]
            if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                if i + 7 <= n:
                    h, w = struct.unpack(">HH", data[i + 3 : i + 7])
                    return w, h
                break
            i += seg_len
    return None


def parse_site_config(path: Path) -> tuple[set[str], int, int]:
    text = path.read_text(encoding="utf-8")
    cats = set(re.findall(r"\{\s*id:\s*'([^']+)'\s*,\s*label:", text))
    cats.discard("featured")
    m_feat = re.search(r"featuredLimit:\s*(\d+)", text)
    m_cat = re.search(r"categoryLimit:\s*(\d+)", text)
    featured_limit = int(m_feat.group(1)) if m_feat else 12
    category_limit = int(m_cat.group(1)) if m_cat else 18
    return cats, featured_limit, category_limit


def parse_works(path: Path) -> list[dict]:
    text = path.read_text(encoding="utf-8")
    # 擷取 export const works = [ ... ];（亦相容舊版 window.Fengwei.works）內每個物件區塊
    arr_match = re.search(r"(?:export\s+const\s+works|window\.Fengwei\.works)\s*=\s*\[(.*)\];", text, re.S)
    if not arr_match:
        raise ValueError("無法在 src/data/works.js 中解析 works 陣列")
    body = arr_match.group(1)

    blocks = re.findall(r"\{[^{}]*\}", body, re.S)
    works: list[dict] = []
    for block in blocks:
        m_id = re.search(r"id:\s*'([^']+)'", block)
        if not m_id:
            continue
        m_title = re.search(r"title:\s*'([^']+)'", block)
        m_cat = re.search(r"category:\s*'([^']+)'", block)
        m_img = re.search(r"image:\s*'([^']+)'", block)
        m_short = re.search(r"shortDesc:\s*'([^']*)'", block)
        m_detail = re.search(r"detailDesc:\s*'([^']*)'", block)
        m_feat = re.search(r"featured:\s*(true|false)", block)
        m_imgs = re.search(r"images:\s*\[([^\]]*)\]", block, re.S)
        m_tags = re.search(r"tags:\s*\[([^\]]*)\]", block, re.S)

        images = re.findall(r"'([^']+)'", m_imgs.group(1)) if m_imgs else []
        if not images and m_img:
            images = [m_img.group(1)]
        tags = re.findall(r"'([^']+)'", m_tags.group(1)) if m_tags else []

        works.append(
            {
                "id": m_id.group(1),
                "title": m_title.group(1) if m_title else "",
                "category": m_cat.group(1) if m_cat else "",
                "shortDesc": m_short.group(1).strip() if m_short else "",
                "detailDesc": m_detail.group(1).strip() if m_detail else "",
                "featured": bool(m_feat and m_feat.group(1) == "true"),
                "image": m_img.group(1) if m_img else "",
                "images": images,
                "tags": tags,
            }
        )
    return works


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    config_path = root / "src" / "data" / "siteConfig.js"
    works_path = root / "src" / "data" / "works.js"
    works_img_dir = root / "public" / "assets" / "images" / "works"

    errors: list[str] = []
    warnings: list[str] = []

    valid_cats, featured_limit, category_limit = parse_site_config(config_path)
    works = parse_works(works_path)

    if not works:
        errors.append("works.js 沒有解析到任何作品資料")

    # 建立磁碟上實際檔名集合（嚴格區分大小寫）
    disk_files = {p.name for p in works_img_dir.iterdir() if p.is_file()}

    seen_ids: set[str] = set()
    cat_counts: collections.Counter[str] = collections.Counter()
    tag_counts: collections.Counter[str] = collections.Counter()
    featured_count = 0

    for w in works:
        wid = w["id"]
        if wid in seen_ids:
            errors.append(f"重複的作品 id：{wid}")
        seen_ids.add(wid)

        if not w["title"]:
            errors.append(f"作品 {wid} 缺少 title")
        if not w["shortDesc"]:
            errors.append(f"作品 {wid} 缺少 shortDesc")
        if not w["detailDesc"]:
            errors.append(f"作品 {wid} 缺少 detailDesc")
        if w["category"] not in valid_cats:
            errors.append(f"作品 {wid} 使用了無效分類：{w['category']}")
        else:
            cat_counts[w["category"]] += 1

        if w["featured"]:
            featured_count += 1

        all_imgs = list(dict.fromkeys(([w["image"]] if w["image"] else []) + w["images"]))
        if not all_imgs:
            errors.append(f"作品 {wid} 缺少圖片路徑")

        for idx, rel in enumerate(all_imgs):
            if not rel.startswith("assets/images/works/"):
                warnings.append(f"作品 {wid} 圖片路徑不在 assets/images/works/：{rel}")
                continue
            fname = rel.split("/")[-1]
            if fname != fname.lower():
                errors.append(f"作品 {wid} 圖片檔名包含大寫字元（Linux 風險）：{fname}")
            if fname not in disk_files:
                errors.append(f"作品 {wid} 找不到對應圖檔（或大小寫不符）：{rel}")
                continue
            if w["featured"] and idx == 0:
                dims = read_image_dimensions(works_img_dir / fname)
                if dims and max(dims) < 900:
                    errors.append(f"精選作品 {wid} 主圖解析度低於 900px：{fname} ({dims[0]}x{dims[1]})")

        for t in w["tags"]:
            tag_counts[t] += 1

    for cat, cnt in cat_counts.items():
        if cnt > category_limit:
            errors.append(f"分類 {cat} 卡片數 ({cnt}) 超過上限 categoryLimit ({category_limit})")

    single_tags = sorted(t for t, c in tag_counts.items() if c == 1)
    if single_tags:
        warnings.append(f"偵測到 {len(single_tags)} 個單一標籤（僅出現 1 次）：" + ", ".join(f"#{t}" for t in single_tags))

    print(f"Works checked: {len(works)} | Featured pool: {featured_count} (limit {featured_limit})")
    print("Category counts: " + ", ".join(f"{c}={cat_counts[c]}/{category_limit}" for c in sorted(valid_cats)))
    print(f"Unique tags: {len(tag_counts)} | Single-use tags: {len(single_tags)}")

    for msg in warnings:
        print(f"[WARN] {msg}")
    for msg in errors:
        print(f"[ERROR] {msg}")

    if errors:
        print(f"\nValidation FAILED with {len(errors)} error(s).")
        return 1
    print("\nValidation PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
