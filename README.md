# 香港六合彩量化分析系統 | HK Mark Six Analytics

第五代攪珠機基準嘅六合彩分析框架公開版：每期四組推介（均衡／遺漏／近熱／避熱門）
加一組七字複式，開獎後逐組覆盤、累計命中對理論值量度，方向變更要證據達門檻先提出。

**網站**：GitHub Pages（本 repo 發佈）

## 框架要點（v2）

- 統計基準：只用第五代攪珠機時代數據（2026-05-05 起）；1976 年至今全部期數只作參考（期數見網站總覽）
- 四組策略各有可量度門檻，跨組每對重疊 ≤1、四組合共 ≥22 個不同號碼
- 七字複式：多角度評分（頻率、熱度、遺漏、共現、結構、避熱門）揀 7 個號碼
- 推介可由種子重現；每期覆盤做結構合規檢查同累計對理論值（連標準誤）

## 誠實聲明

六合彩每期獨立隨機開獎，頭獎機率 1/13,983,816。任何統計分析都唔可以提高中獎機率；
回測顯示冇任何策略可靠地贏過隨機。系統價值係紀律、結構合規同量度覆盤，唔係預測優勢。
所有金額均為紙上假設（每期 HK$110），唔係投注建議。

## 結構

- `index.html` / `style.css` / `app.js` — 靜態網站（總覽／本期推介／統計／覆盤／框架說明）
- `data.js` — 由分析帳本產生嘅數據快照（每期覆盤後更新）
- `build_site.py` — 由帳本重新產生 `data.js` 嘅腳本

數據來源：香港賽馬會六合彩開獎紀錄。

## 授權

MIT License — 可以自由下載、使用、修改同再發佈，保留版權聲明即可。詳見 `LICENSE`。

---

*HK Mark Six Analytics — disciplined paper analysis on the fifth-generation-machine
baseline (from 2026-05-05). Four strategy sets plus a 7-number multiple per draw,
with post-draw structural reviews measured against theory. No analysis can raise
winning odds (jackpot 1/13,983,816).*
