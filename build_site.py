#!/usr/bin/env python3
"""Generate data.js for the public HK Mark Six Analytics site from the ledgers.

Sources of truth:
  ~/workspace/goals/goal/hidden_files/ledger.json   (four sets)
  ~/workspace/goals/goal-2/hidden_files/ledger7.json (seven-number)
  ~/workspace/marksix/draws_compact.json             (draw history)
Statistics use the fifth-generation-machine era only (from 2026-05-05).
"""
import json
from datetime import datetime, timezone, timedelta
from pathlib import Path

HKT = timezone(timedelta(hours=8))
HERE = Path(__file__).resolve().parent
HOME = Path.home()
LEDGER = HOME / "workspace/goals/goal/hidden_files/ledger.json"
LEDGER7 = HOME / "workspace/goals/goal-2/hidden_files/ledger7.json"
DRAWS_VERIFIED = HOME / "workspace/marksix/draw_results_verified.json"
DRAWS_EARLY = HOME / "workspace/marksix/draw_results_1976_2002.json"
GEN5_FROM = "2026-05-05"


def load_draws():
    """Merge the same sources engine.load_all() uses, so the public site
    follows the review cron's refresh of draw_results_verified.json.
    Returns (dated_rows, total_draws) where total includes pre-1993
    records that have no date."""
    seen = {}
    early = json.loads(DRAWS_EARLY.read_text(encoding="utf-8")).get("records", [])
    for r in early:
        seen[r["draw_no"]] = {"issue": str(r["draw_no"]),
                              "date": str(r.get("draw_date") or "")[:10],
                              "mains": [int(x) for x in r["main_numbers"]],
                              "extra": int(r["special_number"])}
    verified = json.loads(DRAWS_VERIFIED.read_text(encoding="utf-8")).get("draws", [])
    for r in verified:
        seen[r["draw_no"]] = {"issue": str(r["draw_no"]),
                              "date": str(r.get("date") or "")[:10],
                              "mains": [int(x) for x in r["main_numbers"]],
                              "extra": int(r["special_number"])}
    dated = sorted((d for d in seen.values() if d["date"]),
                   key=lambda x: (x["date"], x["issue"]))
    return dated, len(seen)


def stats(rows):
    n = len(rows)
    freq = {i: 0 for i in range(1, 50)}
    last_seen = {i: None for i in range(1, 50)}
    last50 = {i: 0 for i in range(1, 50)}
    for idx, r in enumerate(rows):
        for m in r["mains"]:
            freq[m] += 1
            last_seen[m] = idx
            if idx >= n - 50:
                last50[m] += 1
    omission = {i: (n - 1 - last_seen[i]) if last_seen[i] is not None else n for i in freq}
    expected = n * 6 / 49
    chi2 = sum((freq[i] - expected) ** 2 / expected for i in freq) if n else 0
    return {
        "draws": n,
        "expected_per_number": round(expected, 2),
        "chi_square_df48": round(chi2, 1),
        "freq": [{"n": i, "count": freq[i], "omission": omission[i], "last50": last50[i]}
                 for i in range(1, 50)],
        "hottest": sorted(freq.items(), key=lambda kv: -kv[1])[:8],
        "coldest": sorted(freq.items(), key=lambda kv: kv[1])[:8],
        "longest_omission": sorted(omission.items(), key=lambda kv: -kv[1])[:8],
    }


def main():
    ledger = json.loads(LEDGER.read_text(encoding="utf-8"))
    ledger7 = json.loads(LEDGER7.read_text(encoding="utf-8"))
    draws, total_draws = load_draws()
    gen5 = [d for d in draws if d["date"] >= GEN5_FROM]
    now = datetime.now(HKT).strftime("%Y-%m-%d %H:%M HKT")

    data = {
        "site_title": "香港六合彩量化分析系統",
        "site_subtitle": "HK Mark Six Analytics",
        "updated_at": now,
        "framework_version": "marksix v2（第五代攪珠機基準）",
        "honesty": "六合彩每期獨立隨機開獎，頭獎機率 1/13,983,816。任何統計分析都唔可以提高中獎機率；"
                   "本系統嘅價值係紀律、結構合規同量度覆盤，唔係預測優勢。所有金額均為紙上假設（每期 HK$110），唔係投注建議。",
        "pending": ledger.get("pending"),
        "pending7": ledger7.get("pending"),
        "history": ledger.get("history", []),
        "history7": ledger7.get("history", []),
        "cumulative": ledger.get("cumulative"),
        "cumulative7": ledger7.get("cumulative"),
        "backtest_baseline": ledger.get("backtest_baseline"),
        "backtest7": ledger7.get("backtest_baseline"),
        "version_history": ledger.get("version_history", []),
        "gen5_stats": stats(gen5),
        "gen5_from": GEN5_FROM,
        "latest_draws": draws[-12:][::-1],
        "total_draws": total_draws,  # full history 1976-2026, merged verified+early, deduped by draw_no
        "definitions": {
            "baseline": f"統計同推介只用第五代攪珠機時代數據（2026-05-05 起）；1976 年至今全部 {total_draws:,} 期只作參考。基準期樣本細，頻率偏差屬噪音，已如實披露。",
            "sets": "每期四組：A 均衡型（奇偶 3、總和適中、分區均衡）、B 遺漏型（平均遺漏達門檻、含遺漏首 8 號碼）、C 近熱型（近 50 期平均達門檻、含近熱首 10 號碼）、D 避熱門型（避開熱門組合特徵）；跨組每對重疊 ≤1、四組合共 ≥22 個不同號碼。",
            "seven": "七字複式：多角度評分（長期頻率、近期熱度、遺漏值、配對共現、結構、避熱門）揀 7 個號碼組成 7 注複式（紙上 HK$70）。",
            "review": "每期開獎後覆盤：逐組命中、累計命中對理論值（連標準誤同 z）、各組結構合規檢查、變體回測、數據完整性；方向變更要證據達門檻加用戶批准，唔自行改版。",
        },
    }
    out = HERE / "data.js"
    out.write_text("window.SITE_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n",
                   encoding="utf-8")
    print(f"data.js written at {now}; gen5 draws={len(gen5)}; pending={data['pending']['for_draw'] if data['pending'] else None}")


if __name__ == "__main__":
    main()
