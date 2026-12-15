"""
鳳尾手作｜品牌形象網站圖片與 Logo 一鍵優化腳本

功能：
1. 讀取 photo/ 內所有作品與氛圍原圖（保留原檔不修改），自動修正手機照片 EXIF 轉向，
   等比壓縮至網頁最佳寬度（作品圖最長邊 1200px、主視覺 1600px、JPEG 品質 86%），
   輸出至 assets/images/works/ 與 assets/images/hero/。
2. 針對 photo/LOGO.jpg（IG 存下的名片吊牌圖）進行專屬優化：
   - 自動裁除頂端吊牌圓孔與多餘灰邊
   - 2 倍高清放大並柔化 JPEG 壓縮雜訊、強化線條對比
   - 產生透明去背 PNG（assets/brand/logo-transparent.png），無縫融入亞麻底色
   - 產生米白圓角名片頭像版（assets/brand/logo-card.png）與瀏覽器圖示（assets/brand/favicon.png）

使用方式：
  在 fengwei 資料夾執行：python scripts/optimize_assets.py
"""

from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path

PS_OPTIMIZE_SCRIPT = r"""
Add-Type -AssemblyName PresentationCore
Add-Type -AssemblyName System.Drawing

$photoDir   = $env:FW_PHOTO_DIR
$heroDir    = $env:FW_HERO_DIR
$worksDir   = $env:FW_WORKS_DIR
$fabricsDir = $env:FW_FABRICS_DIR
$brandDir   = $env:FW_BRAND_DIR
$forceAll   = ($env:FW_FORCE -eq '1')

New-Item -ItemType Directory -Force -Path $heroDir, $worksDir, $fabricsDir, $brandDir | Out-Null

function Test-NeedsUpdate {
    param([string]$SrcPath, [string]$DstPath)
    if ($forceAll) { return $true }
    if (-not (Test-Path -LiteralPath $DstPath)) { return $true }
    $srcTime = (Get-Item -LiteralPath $SrcPath).LastWriteTimeUtc
    $dstTime = (Get-Item -LiteralPath $DstPath).LastWriteTimeUtc
    return ($srcTime -gt $dstTime)
}

function Save-OptimizedJpeg {
    param([string]$SrcPath, [string]$DstPath, [int]$MaxDim, [int]$Quality)

    $uri = New-Object System.Uri($SrcPath)
    $decoder = [System.Windows.Media.Imaging.BitmapDecoder]::Create(
        $uri,
        [System.Windows.Media.Imaging.BitmapCreateOptions]::IgnoreColorProfile,
        [System.Windows.Media.Imaging.BitmapCacheOption]::OnLoad
    )
    $frame = $decoder.Frames[0]

    # 讀取 EXIF Orientation 並自動轉正
    $angle = 0
    try {
        $meta = $frame.Metadata
        if ($meta -is [System.Windows.Media.Imaging.BitmapMetadata]) {
            if ($meta.ContainsQuery('/app1/ifd/{ushort=274}')) {
                $orient = [int]$meta.GetQuery('/app1/ifd/{ushort=274}')
                switch ($orient) {
                    3 { $angle = 180 }
                    6 { $angle = 90 }
                    8 { $angle = 270 }
                }
            }
        }
    } catch {}

    [System.Windows.Media.Imaging.BitmapSource]$img = $frame
    if ($angle -ne 0) {
        $rot = New-Object System.Windows.Media.RotateTransform($angle)
        $img = New-Object System.Windows.Media.Imaging.TransformedBitmap($img, $rot)
    }

    $w = $img.PixelWidth
    $h = $img.PixelHeight
    $maxSide = [Math]::Max($w, $h)
    if ($maxSide -gt $MaxDim) {
        $scale = [double]$MaxDim / [double]$maxSide
        $st = New-Object System.Windows.Media.ScaleTransform($scale, $scale)
        $img = New-Object System.Windows.Media.Imaging.TransformedBitmap($img, $st)
    }

    $encoder = New-Object System.Windows.Media.Imaging.JpegBitmapEncoder
    $encoder.QualityLevel = $Quality
    $encoder.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($img))

    $fs = [System.IO.File]::Open($DstPath, [System.IO.FileMode]::Create)
    try {
        $encoder.Save($fs)
    } finally {
        $fs.Dispose()
    }

    $origKB = [Math]::Round((Get-Item -LiteralPath $SrcPath).Length / 1KB, 1)
    $newKB  = [Math]::Round((Get-Item -LiteralPath $DstPath).Length / 1KB, 1)
    Write-Output "IMG | $(Split-Path -Leaf $SrcPath) | ${w}x${h} -> $($img.PixelWidth)x$($img.PixelHeight) (rot=$angle) | ${origKB}KB -> ${newKB}KB"
}

function Optimize-BrandLogo {
    param([string]$SrcPath, [string]$BrandDir)

    $orig = New-Object System.Drawing.Bitmap($SrcPath)
    try {
        $w = $orig.Width
        $h = $orig.Height

        # 1. 裁除頂端約 11% 的吊牌圓孔與邊緣多餘空白，並做 2 倍高畫質雙三次放大
        $cropTop = [int]([Math]::Round($h * 0.115))
        $cropLeft = [int]([Math]::Round($w * 0.12))
        $cropRight = [int]([Math]::Round($w * 0.12))
        $cropBottom = [int]([Math]::Round($h * 0.05))
        $cropW = $w - $cropLeft - $cropRight
        $cropH = $h - $cropTop - $cropBottom

        $scale = 2
        $outW = $cropW * $scale
        $outH = $cropH * $scale

        $upscaled = New-Object System.Drawing.Bitmap($outW, $outH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $g = [System.Drawing.Graphics]::FromImage($upscaled)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $srcRect = New-Object System.Drawing.Rectangle($cropLeft, $cropTop, $cropW, $cropH)
        $dstRect = New-Object System.Drawing.Rectangle(0, 0, $outW, $outH)
        $g.DrawImage($orig, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
        $g.Dispose()

        # 2. 估算背景亮度並建立透明去背版本 + 強化暖棕墨線對比
        $trans = New-Object System.Drawing.Bitmap($outW, $outH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $minX = $outW; $minY = $outH; $maxX = 0; $maxY = 0

        for ($y = 0; $y -lt $outH; $y++) {
            for ($x = 0; $x -lt $outW; $x++) {
                $c = $upscaled.GetPixel($x, $y)
                # 亮度 (0..255) 與色彩飽和度差（背景為中性淺灰 ~236-248，筆畫為暖棕）
                $lum = 0.299 * $c.R + 0.587 * $c.G + 0.114 * $c.B
                $warmth = [Math]::Max(0, ($c.R - $c.B))

                # 計算前景不透明度：去除灰白底與輕微 JPEG 壓縮邊暈
                $bgThreshold = 224.0
                $fgFull = 178.0
                $effectiveLum = $lum - ($warmth * 0.65)

                if ($effectiveLum -ge $bgThreshold) {
                    $alpha = 0
                } elseif ($effectiveLum -le $fgFull) {
                    $alpha = 255
                } else {
                    $t = ($bgThreshold - $effectiveLum) / ($bgThreshold - $fgFull)
                    # 平滑 S 曲線讓邊緣俐落無毛邊
                    $smooth = $t * $t * (3.0 - 2.0 * $t)
                    $alpha = [int]([Math]::Round($smooth * 255.0))
                }

                if ($alpha -gt 0) {
                    # 輕微加深暖棕色調，讓線條在米白亞麻底色上更清晰有職人印章感
                    $r = [int]([Math]::Max(0, [Math]::Min(255, $c.R * 0.88)))
                    $gr = [int]([Math]::Max(0, [Math]::Min(255, $c.G * 0.84)))
                    $b = [int]([Math]::Max(0, [Math]::Min(255, $c.B * 0.80)))
                    $trans.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($alpha, $r, $gr, $b))
                    if ($alpha -gt 24) {
                        if ($x -lt $minX) { $minX = $x }
                        if ($y -lt $minY) { $minY = $y }
                        if ($x -gt $maxX) { $maxX = $x }
                        if ($y -gt $maxY) { $maxY = $y }
                    }
                } else {
                    $trans.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
                }
            }
        }

        # 3. 緊密裁切透明邊緣並加上均勻安全留白
        $pad = 24
        $bx = [Math]::Max(0, $minX - $pad)
        $by = [Math]::Max(0, $minY - $pad)
        $bw = [Math]::Min($outW - $bx, ($maxX - $minX + 1) + $pad * 2)
        $bh = [Math]::Min($outH - $by, ($maxY - $minY + 1) + $pad * 2)

        $trimmed = New-Object System.Drawing.Bitmap($bw, $bh, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $gt = [System.Drawing.Graphics]::FromImage($trimmed)
        $gt.DrawImage($trans, (New-Object System.Drawing.Rectangle(0, 0, $bw, $bh)), (New-Object System.Drawing.Rectangle($bx, $by, $bw, $bh)), [System.Drawing.GraphicsUnit]::Pixel)
        $gt.Dispose()

        $transPath = Join-Path $BrandDir 'logo-transparent.png'
        $trimmed.Save($transPath, [System.Drawing.Imaging.ImageFormat]::Png)

        # 4. 製作正方形亞麻底品牌頭像（600x600，用於社群 OG / 卡片）
        $cardSize = 600
        $card = New-Object System.Drawing.Bitmap($cardSize, $cardSize, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $gc = [System.Drawing.Graphics]::FromImage($card)
        $gc.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $gc.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $gc.Clear([System.Drawing.Color]::FromArgb(255, 250, 247, 242))
        $innerMax = 480.0
        $fitScale = [Math]::Min($innerMax / $bw, $innerMax / $bh)
        $fw = [int]([Math]::Round($bw * $fitScale))
        $fh = [int]([Math]::Round($bh * $fitScale))
        $fx = [int](($cardSize - $fw) / 2)
        $fy = [int](($cardSize - $fh) / 2)
        $gc.DrawImage($trimmed, $fx, $fy, $fw, $fh)
        $gc.Dispose()
        $cardPath = Join-Path $BrandDir 'logo-card.png'
        $card.Save($cardPath, [System.Drawing.Imaging.ImageFormat]::Png)

        # 5. 製作人像剪影透明檔（用於頂部導覽列）與 64x64 Favicon（完整保留下巴線條）
        $portraitH = [int]([Math]::Round($bh * 0.79))
        $portraitBmp = New-Object System.Drawing.Bitmap($bw, $portraitH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $gp = [System.Drawing.Graphics]::FromImage($portraitBmp)
        $gp.DrawImage($trimmed, (New-Object System.Drawing.Rectangle(0, 0, $bw, $portraitH)), (New-Object System.Drawing.Rectangle(0, 0, $bw, $portraitH)), [System.Drawing.GraphicsUnit]::Pixel)
        $gp.Dispose()
        $portraitBmp.Save((Join-Path $BrandDir 'logo-portrait.png'), [System.Drawing.Imaging.ImageFormat]::Png)

        $favSize = 64
        $fav = New-Object System.Drawing.Bitmap($favSize, $favSize, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $gf = [System.Drawing.Graphics]::FromImage($fav)
        $gf.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $gf.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $gf.Clear([System.Drawing.Color]::FromArgb(255, 250, 247, 242))
        $pScale = [Math]::Min(54.0 / $bw, 54.0 / $portraitH)
        $pfw = [int]([Math]::Round($bw * $pScale))
        $pfh = [int]([Math]::Round($portraitH * $pScale))
        $pfx = [int](($favSize - $pfw) / 2)
        $pfy = [int](($favSize - $pfh) / 2)
        $gf.DrawImage($portraitBmp, $pfx, $pfy, $pfw, $pfh)
        $gf.Dispose()
        $favPath = Join-Path $BrandDir 'favicon.png'
        $fav.Save($favPath, [System.Drawing.Imaging.ImageFormat]::Png)

        Write-Output "LOGO | ${w}x${h} -> transparent ${bw}x${bh}, portrait ${bw}x${portraitH}, card 600x600, favicon 64x64"

        $upscaled.Dispose()
        $trans.Dispose()
        $trimmed.Dispose()
        $portraitBmp.Dispose()
        $card.Dispose()
        $fav.Dispose()
    } finally {
        $orig.Dispose()
    }
}

$heroSet = @('outside.jpg', 'outside2.jpg', 'brow.jpg', 'photography-101.jpg')
$seenWorkNames = @{}
$conflicts = New-Object System.Collections.Generic.List[string]
$processed = 0
$skipped = 0
$files = Get-ChildItem -LiteralPath $photoDir -Recurse -File | Where-Object {
    $relPath = $_.FullName.Substring($photoDir.Length).TrimStart('\', '/')
    $topFolder = ($relPath -split '[\\/]')[0].ToLower()
    $topFolder -ne 'inbox' -and -not $topFolder.StartsWith('.')
} | Sort-Object FullName

# 先檢查不同分類子資料夾是否有壓平後同名衝突，避免靜默覆蓋
foreach ($f in $files) {
    if ($f.Name -ieq 'LOGO.jpg') { continue }
    if ($f.Extension -notmatch '^\.(jpg|jpeg|png|webp)$') { continue }
    $relPath = $f.FullName.Substring($photoDir.Length).TrimStart('\', '/')
    $topFolder = ($relPath -split '[\\/]')[0].ToLower()
    if (($topFolder -eq '_brand') -or ($topFolder -eq 'fabrics') -or ($heroSet -contains $f.Name.ToLower())) { continue }
    $cleanName = [System.IO.Path]::GetFileNameWithoutExtension($f.Name).ToLower() + '.jpg'
    if ($seenWorkNames.ContainsKey($cleanName)) {
        $conflicts.Add("同名衝突 [$cleanName]: $($seenWorkNames[$cleanName]) 與 $relPath")
    } else {
        $seenWorkNames[$cleanName] = $relPath
    }
}
if ($conflicts.Count -gt 0) {
    foreach ($msg in $conflicts) {
        [Console]::Error.WriteLine("[ERROR] $msg")
    }
    exit 1
}

foreach ($f in $files) {
    if ($f.Name -ieq 'LOGO.jpg') {
        $logoDst = Join-Path $brandDir 'logo-transparent.png'
        if (Test-NeedsUpdate -SrcPath $f.FullName -DstPath $logoDst) {
            Optimize-BrandLogo -SrcPath $f.FullName -BrandDir $brandDir
            $processed++
        } else {
            $skipped++
        }
    } elseif ($f.Extension -match '^\.(jpg|jpeg|png|webp)$') {
        $cleanName = [System.IO.Path]::GetFileNameWithoutExtension($f.Name).ToLower() + '.jpg'
        $relPath = $f.FullName.Substring($photoDir.Length).TrimStart('\', '/')
        $topFolder = ($relPath -split '[\\/]')[0].ToLower()
        if (($topFolder -eq '_brand') -or ($heroSet -contains $f.Name.ToLower())) {
            $dstPath = Join-Path $heroDir $cleanName
            if (Test-NeedsUpdate -SrcPath $f.FullName -DstPath $dstPath) {
                Save-OptimizedJpeg -SrcPath $f.FullName -DstPath $dstPath -MaxDim 1600 -Quality 86
                $processed++
            } else {
                $skipped++
            }
        } elseif ($topFolder -eq 'fabrics') {
            $dstPath = Join-Path $fabricsDir $cleanName
            if (Test-NeedsUpdate -SrcPath $f.FullName -DstPath $dstPath) {
                Save-OptimizedJpeg -SrcPath $f.FullName -DstPath $dstPath -MaxDim 1400 -Quality 86
                $processed++
            } else {
                $skipped++
            }
        } else {
            $dstPath = Join-Path $worksDir $cleanName
            if (Test-NeedsUpdate -SrcPath $f.FullName -DstPath $dstPath) {
                Save-OptimizedJpeg -SrcPath $f.FullName -DstPath $dstPath -MaxDim 1200 -Quality 86
                $processed++
            } else {
                $skipped++
            }
        }
    }
}
Write-Output "SUMMARY | processed=$processed, skipped=$skipped (incremental=$($forceAll -eq $false))"
"""


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    photo_dir = root / "photo"
    if not photo_dir.exists():
        print(f"找不到素材資料夾：{photo_dir}", file=sys.stderr)
        sys.exit(1)

    env = os.environ.copy()
    env["FW_PHOTO_DIR"] = str(photo_dir)
    env["FW_HERO_DIR"] = str(root / "public" / "assets" / "images" / "hero")
    env["FW_WORKS_DIR"] = str(root / "public" / "assets" / "images" / "works")
    env["FW_FABRICS_DIR"] = str(root / "public" / "assets" / "images" / "fabrics")
    env["FW_BRAND_DIR"] = str(root / "public" / "assets" / "brand")
    env["FW_FORCE"] = "1" if "--force" in sys.argv[1:] else "0"

    result = subprocess.run(
        ["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", PS_OPTIMIZE_SCRIPT],
        capture_output=True,
        text=True,
        encoding="utf-8",
        env=env,
    )
    if result.stdout:
        print(result.stdout.strip())
    if result.returncode != 0:
        if result.stderr:
            print(result.stderr.strip(), file=sys.stderr)
        sys.exit(result.returncode)


if __name__ == "__main__":
    main()
