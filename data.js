window.SITE_DATA = {
 "site_title": "香港六合彩量化分析系統",
 "site_subtitle": "HK Mark Six Analytics",
 "updated_at": "2026-12-18 11:52 HKT",
 "framework_version": "marksix v3（第五代攪珠機基準，26/134 起純評分生成）",
 "framework_note": "框架 v3（2026-12-16 批准）：26/134 起四組以純框架評分推算（全域枚舉計分，A 組接近中位計分，公式 v3-a-median-1，冇隨機抽籤）；26/133 推介由 v2 生成並按 v2 覆盤。七字複式生成方法不變。",
 "honesty": "六合彩每期獨立隨機開獎，頭獎機率 1/13,983,816。任何統計分析都唔可以提高中獎機率；本系統嘅價值係紀律、結構合規同量度覆盤，唔係預測優勢。所有金額均為紙上假設（每期 HK$110），唔係投注建議。",
 "pending": {
  "for_draw": "26/134",
  "draw_date": "2026-12-19",
  "sets": {
   "A_均衡型": [
    8,
    15,
    23,
    30,
    32,
    43
   ],
   "B_遺漏型": [
    7,
    16,
    19,
    27,
    29,
    48
   ],
   "C_近熱型": [
    9,
    11,
    18,
    28,
    31,
    47
   ],
   "D_避熱門型": [
    1,
    32,
    34,
    36,
    39,
    41
   ]
  },
  "note": "v3 純框架評分生成（公式 v3-a-median-1），26/133 覆盤後生成（基準87期至26/133）。冇隨機成分、冇種子；重跑驗證 deterministic 一致，verify_sets 全通過，verify_top_scoring 四組全 True。",
  "seed_key": null,
  "generation": "engine_scored.make_sets_scored(engine.gen5_rows(engine.load_all()))  # v3-a-median-1; 87 gen5 draws to 26/133",
  "framework_version": "v3",
  "scores": {
   "A_均衡型": {
    "score": -1.54,
    "avg_omission": 4.333,
    "omission_top8_count": 0,
    "avg_recent50": 5.667,
    "recent_top10_count": 0,
    "popular_score": 10,
    "median_distance_sum": 4.0,
    "structure": {
     "odd": 3,
     "even": 3,
     "sum": 151,
     "zones": 5,
     "consecutive_pairs": 0,
     "over31": 2,
     "span": 35
    }
   },
   "B_遺漏型": {
    "score": 12.42,
    "avg_omission": 16.667,
    "omission_top8_count": 5,
    "avg_recent50": 5.833,
    "recent_top10_count": 2,
    "popular_score": 12,
    "median_distance_sum": 20.166666666666664,
    "structure": {
     "odd": 4,
     "even": 2,
     "sum": 146,
     "zones": 4,
     "consecutive_pairs": 0,
     "over31": 1,
     "span": 41
    }
   },
   "C_近熱型": {
    "score": 15.153809524,
    "avg_omission": 2.167,
    "omission_top8_count": 0,
    "avg_recent50": 10.333,
    "recent_top10_count": 6,
    "popular_score": 14,
    "median_distance_sum": 16.583333333333332,
    "structure": {
     "odd": 4,
     "even": 2,
     "sum": 144,
     "zones": 5,
     "consecutive_pairs": 0,
     "over31": 1,
     "span": 38
    }
   },
   "D_避熱門型": {
    "score": -15.0,
    "avg_omission": 4.333,
    "omission_top8_count": 0,
    "avg_recent50": 4.5,
    "recent_top10_count": 0,
    "popular_score": 2,
    "median_distance_sum": 8.75,
    "structure": {
     "odd": 3,
     "even": 3,
     "sum": 183,
     "zones": 3,
     "consecutive_pairs": 0,
     "over31": 5,
     "span": 40
    }
   },
   "_meta": {
    "formula_version": "v3-a-median-1",
    "a_mode": "median",
    "rows_used": 87,
    "top_omission8": [
     16,
     48,
     19,
     27,
     14,
     21,
     29,
     24
    ],
    "top_recent10": [
     9,
     11,
     31,
     4,
     18,
     28,
     29,
     35,
     47,
     7
    ],
    "recent_overall_avg": 6.122448979591836,
    "overall_avg_omission": 5.8979591836734695,
    "medians": {
     "freq": 10,
     "omission": 4,
     "recent50": 6
    },
    "scales": {
     "freq": 4,
     "omission": 6,
     "recent50": 4
    },
    "distinct_total": 23,
    "max_pairwise_overlap": 1
   },
   "verify_sets": {
    "A": true,
    "B": true,
    "C": true,
    "D": true,
    "pairwise_overlap_le1": true,
    "distinct_ge22": true
   },
   "verify_top_scoring": {
    "A_均衡型": true,
    "B_遺漏型": true,
    "C_近熱型": true,
    "D_避熱門型": true
   },
   "deterministic_reproducible": true
  }
 },
 "pending7": {
  "for_draw": "26/134",
  "draw_date": "2026-12-19",
  "numbers": [
   4,
   7,
   11,
   28,
   35,
   42,
   47
  ],
  "stake_hkd": 70,
  "note": "v2 第五代攪珠機基準推算（七字方法不變），26/133 覆盤後生成（基準87期至26/133）。同26/133七字相同：多角度評分最優組合喺加入一期新數據後未變，種子重跑已驗證可重現。",
  "seed_key": "26/134",
  "generation": "engine7.pick7(engine.gen5_rows(engine.load_all()), '26/134')  # 87 gen5 draws to 26/133; verified reproducible 2026-12-17"
 },
 "history": [
  {
   "draw": "26/132",
   "for_draw": "26/132",
   "date": "2026-12-15",
   "draw_date": "2026-12-15",
   "winning": {
    "mains": [
     5,
     12,
     23,
     26,
     45,
     46
    ],
    "extra": 13,
    "special": 13
   },
   "sets": {
    "A_均衡型": {
     "numbers": [
      6,
      7,
      27,
      36,
      39,
      46
     ],
     "hits": 1,
     "hit_numbers": [
      46
     ],
     "special_hit": false,
     "prize_tier": null,
     "paper_return_hkd": 0
    },
    "B_遺漏型": {
     "numbers": [
      7,
      14,
      16,
      23,
      37,
      41
     ],
     "hits": 1,
     "hit_numbers": [
      23
     ],
     "special_hit": false,
     "prize_tier": null,
     "paper_return_hkd": 0
    },
    "C_近熱型": {
     "numbers": [
      4,
      9,
      23,
      28,
      32,
      42
     ],
     "hits": 1,
     "hit_numbers": [
      23
     ],
     "special_hit": false,
     "prize_tier": null,
     "paper_return_hkd": 0
    },
    "D_避熱門型": {
     "numbers": [
      3,
      12,
      33,
      35,
      40,
      43
     ],
     "hits": 1,
     "hit_numbers": [
      12
     ],
     "special_hit": false,
     "prize_tier": null,
     "paper_return_hkd": 0
    }
   },
   "total_hits": 4,
   "expected_hits": 2.939,
   "prizes_official": {
    "頭獎": {
     "amount": 0,
     "winners": 0
    },
    "二獎": {
     "amount": 472810,
     "winners": 4.0
    },
    "三獎": {
     "amount": 53360,
     "winners": 94.5
    },
    "四獎": {
     "amount": 9600,
     "winners": 239.0
    },
    "五獎": {
     "amount": 640,
     "winners": 4873.0
    },
    "六獎": {
     "amount": 320,
     "winners": 6543.0
    },
    "七獎": {
     "amount": 40,
     "winners": 89520.3
    }
   },
   "total_investment_hkd": 52086055,
   "paper_staked_hkd": 40,
   "paper_returned_hkd": 0,
   "prizes_won": 0,
   "framework_version": "v2",
   "summary": "四組各中1個正選（A中46、B中23、C中23、D中12），特別號碼13四組都冇，全部無獎。紙上假設投注HK$40、回報HK$0。累計總命中4，理論期望2.94。",
   "structural": "結構檢視：無需改方向。定義合規全部通過（B平均遺漏10.17、C近50平均7.67窄幅過門檻7.65、D熱門度4、跨組distinct 22）；累計四組z=+0.79、七字z=-1.06，喺噪音範圍；56期變體回測差異細過標準誤。26/133繼續用v2。",
   "structural_detail": {
    "compliance": {
     "A_均衡型": {
      "odd": 3,
      "sum": 161,
      "zones": 4,
      "consecutive_pairs": 1,
      "over31": 3,
      "pass": true
     },
     "B_遺漏型": {
      "avg_omission": 10.167,
      "omission_top8_count": 2,
      "odd": 4,
      "sum": 138,
      "zones": 5,
      "pass": true
     },
     "C_近熱型": {
      "avg_recent50": 7.667,
      "threshold_1.25x": 7.653,
      "margin": 0.014,
      "recent_top10_count": 3,
      "odd": 2,
      "sum": 138,
      "consecutive_pairs": 0,
      "pass": true,
      "note": "窄幅通過：近50總和46，門檻45.92"
     },
     "D_避熱門型": {
      "popular_score": 4,
      "over31": 4,
      "max_run": 1,
      "odd": 4,
      "sum": 166,
      "pass": true
     },
     "cross_set": {
      "max_pairwise_overlap": 1,
      "distinct_numbers": 22,
      "pass": true,
      "note": "distinct 22 係最低要求，啱啱達標"
     },
     "seven": {
      "odd": 4,
      "sum": 174,
      "zones": 5,
      "over31": 3,
      "span": 43,
      "max_run": 1,
      "constraints_ok": true,
      "pair_bonus": 1.064
     }
    },
    "cumulative": {
     "four_total_hits": 4,
     "four_expected": 2.939,
     "four_sd_total": 1.335,
     "four_z": 0.795,
     "per_strategy": {
      "hits_each": 1,
      "expected_each": 0.735,
      "se_each_n1": 0.76,
      "z_each": 0.349
     },
     "seven_mains_contained": 0,
     "seven_expected": 0.857,
     "seven_sd": 0.811,
     "seven_z": -1.057,
     "seven_p_k0": 0.375
    },
    "backtest_variants": {
     "four_sets_56draws": {
      "current_v2": {
       "avgs": {
        "A_均衡型": 0.857,
        "B_遺漏型": 0.839,
        "C_近熱型": 0.732,
        "D_避熱門型": 0.625
       },
       "overall": 0.763,
       "se_per_draw_mean": 0.042,
       "n": 56,
       "fails": 0,
       "secs": 11.6
      },
      "B_strict12": {
       "avgs": {
        "A_均衡型": 0.911,
        "B_遺漏型": 0.857,
        "C_近熱型": 0.768,
        "D_避熱門型": 0.5
       },
       "overall": 0.759,
       "se_per_draw_mean": 0.044,
       "n": 56,
       "fails": 0,
       "secs": 11.2
      },
      "C_loose1.0": {
       "avgs": {
        "A_均衡型": 0.857,
        "B_遺漏型": 0.857,
        "C_近熱型": 0.786,
        "D_避熱門型": 0.5
       },
       "overall": 0.75,
       "se_per_draw_mean": 0.041,
       "n": 56,
       "fails": 0,
       "secs": 11.9
      },
      "C_strict1.5": {
       "avgs": {
        "A_均衡型": 0.875,
        "B_遺漏型": 0.804,
        "C_近熱型": 0.804,
        "D_避熱門型": 0.625
       },
       "overall": 0.777,
       "se_per_draw_mean": 0.042,
       "n": 56,
       "fails": 0,
       "secs": 11.6
      },
      "D_no_run_penalty": {
       "avgs": {
        "A_均衡型": 0.857,
        "B_遺漏型": 0.839,
        "C_近熱型": 0.732,
        "D_避熱門型": 0.643
       },
       "overall": 0.768,
       "se_per_draw_mean": 0.041,
       "n": 56,
       "fails": 0,
       "secs": 11.4
      },
      "random": {
       "overall": 0.728,
       "se_per_draw_mean": 0.055,
       "n": 56
      }
     },
     "seven_46draws": {
      "current": {
       "avg_k": 0.935,
       "se": 0.118,
       "n": 46,
       "ge3": 1,
       "secs": 13.4
      },
      "no_pair": {
       "avg_k": 0.957,
       "se": 0.116,
       "n": 46,
       "ge3": 0,
       "secs": 11.2
      },
      "no_anti_popular": {
       "avg_k": 0.913,
       "se": 0.124,
       "n": 46,
       "ge3": 1,
       "secs": 10.4
      },
      "recent_heavy": {
       "avg_k": 0.826,
       "se": 0.113,
       "n": 46,
       "ge3": 0,
       "secs": 13.9
      },
      "omission_heavy": {
       "avg_k": 1.043,
       "se": 0.112,
       "n": 46,
       "ge3": 1,
       "secs": 15.1
      },
      "random": {
       "avg_k": 0.957,
       "se": 0.12,
       "n": 46,
       "ge3": 1
      }
     },
     "conclusion": "變體同現行版本差異全部細過標準誤（四組整體差 ≤0.014，七字差 ≤0.11，標準誤約0.04–0.12），冇實質可重複改善"
    },
    "data_integrity": {
     "gen5_draws": 86,
     "chi2_df48": 56.0,
     "chi2_pre_draw_85": 56.7,
     "note": "卡方同隨機一致；數據驗證無異常；鏡像覆盤時仍停留26/131，已按官方寫入26/132"
    },
    "direction_decision": "無需改方向：定義合規全部通過；累計偏離喺噪音範圍（四組總命中z=+0.79、每組z=+0.35、七字z=-1.06，均未超出±2）；變體回測冇超出噪音嘅改善；D組今期無獎，派彩注數校準樣本不足；基準無變化（第五代時代86期，χ²=56.0，df=48）。未達證據門檻，唔提出方向變更建議，26/133繼續用v2。"
   },
   "sources": {
    "primary": "HKJC official results page https://bet.hkjc.com/ch/marksix/results (live check 2026-12-15 night)",
    "second": "marksixinfo 26/132 page (numbers and all prize amounts/winners matched official)",
    "mirror": "hklamsir mirror still at 26/131 at review time; 26/132 written locally from official verified result"
   },
   "reviewed_at": "2026-12-15 night HKT"
  },
  {
   "draw": "26/133",
   "for_draw": "26/133",
   "date": "2026-12-17",
   "draw_date": "2026-12-17",
   "winning": {
    "mains": [
     9,
     35,
     37,
     42,
     44,
     46
    ],
    "extra": 43,
    "special": 43
   },
   "sets": {
    "A_均衡型": {
     "numbers": [
      12,
      18,
      21,
      34,
      35,
      43
     ],
     "hits": 1,
     "hit_numbers": [
      35
     ],
     "special_hit": true,
     "prize_tier": null,
     "paper_return_hkd": 0
    },
    "B_遺漏型": {
     "numbers": [
      13,
      14,
      19,
      21,
      37,
      48
     ],
     "hits": 1,
     "hit_numbers": [
      37
     ],
     "special_hit": false,
     "prize_tier": null,
     "paper_return_hkd": 0
    },
    "C_近熱型": {
     "numbers": [
      4,
      18,
      23,
      27,
      28,
      47
     ],
     "hits": 0,
     "hit_numbers": [],
     "special_hit": false,
     "prize_tier": null,
     "paper_return_hkd": 0
    },
    "D_避熱門型": {
     "numbers": [
      2,
      6,
      32,
      36,
      39,
      45
     ],
     "hits": 0,
     "hit_numbers": [],
     "special_hit": false,
     "prize_tier": null,
     "paper_return_hkd": 0
    }
   },
   "total_hits": 2,
   "expected_hits": 2.939,
   "prizes_official": {
    "頭獎": {
     "amount": 20322060,
     "winners": 1.0
    },
    "二獎": {
     "amount": 2216110,
     "winners": 0.5
    },
    "三獎": {
     "amount": 73410,
     "winners": 80.5
    },
    "四獎": {
     "amount": 9600,
     "winners": 146.5
    },
    "五獎": {
     "amount": 640,
     "winners": 3566.5
    },
    "六獎": {
     "amount": 320,
     "winners": 4997.0
    },
    "七獎": {
     "amount": 40,
     "winners": 68788.9
    }
   },
   "total_investment_hkd": 54872970,
   "paper_staked_hkd": 40,
   "paper_returned_hkd": 0,
   "prizes_won": 0,
   "framework_version": "v2",
   "summary": "A中1個正選（35）兼中特別號碼43（1+特別不入獎級）、B中1個正選（37）、C同D中0個，全部無獎。紙上假設投注HK$40、回報HK$0。本期總命中2，理論期望2.94；累計（2期，v2）總命中6，期望5.88。",
   "structural": "結構檢視：無需改方向。定義合規全部通過（B平均遺漏12.67、首8入選4個；C近50平均7.67窄幅過門檻7.65、首10入選4個；D熱門度4；跨組distinct 22）；累計四組z=+0.06、七字z=+0.25，喺噪音範圍；57期變體回測差異細過標準誤。26/134按已批准v3生成。",
   "structural_detail": {
    "compliance": {
     "A_均衡型": {
      "odd": 3,
      "sum": 163,
      "zones": 4,
      "consecutive_pairs": 1,
      "over31": 3,
      "pass": true
     },
     "B_遺漏型": {
      "avg_omission": 12.667,
      "omission_top8_count": 4,
      "odd": 4,
      "sum": 152,
      "zones": 4,
      "pass": true
     },
     "C_近熱型": {
      "avg_recent50": 7.667,
      "threshold_1.25x": 7.653,
      "margin": 0.014,
      "recent_top10_count": 4,
      "odd": 3,
      "sum": 147,
      "consecutive_pairs": 1,
      "pass": true,
      "note": "窄幅通過：近50總和46，門檻45.92"
     },
     "D_避熱門型": {
      "popular_score": 4,
      "over31": 4,
      "max_run": 1,
      "odd": 2,
      "sum": 160,
      "pass": true
     },
     "cross_set": {
      "max_pairwise_overlap": 1,
      "distinct_numbers": 22,
      "pass": true,
      "note": "distinct 22 係最低要求，啱啱達標"
     },
     "seven": {
      "odd": 4,
      "sum": 174,
      "zones": 5,
      "over31": 3,
      "span": 43,
      "max_run": 1,
      "constraints_ok": true,
      "pair_bonus": 1.04
     }
    },
    "cumulative": {
     "four_total_hits": 6,
     "four_expected": 5.878,
     "four_sd_total": 1.888,
     "four_z": 0.065,
     "per_strategy": {
      "A_均衡型": {
       "hits": 2,
       "expected": 1.469,
       "se": 1.075,
       "z": 0.494
      },
      "B_遺漏型": {
       "hits": 2,
       "expected": 1.469,
       "se": 1.075,
       "z": 0.494
      },
      "C_近熱型": {
       "hits": 1,
       "expected": 1.469,
       "se": 1.075,
       "z": -0.437
      },
      "D_避熱門型": {
       "hits": 1,
       "expected": 1.469,
       "se": 1.075,
       "z": -0.437
      }
     },
     "seven_mains_contained": 2,
     "seven_expected": 1.714,
     "seven_sd": 1.147,
     "seven_z": 0.249
    },
    "backtest_variants": {
     "four_sets_57draws": {
      "current_v2": {
       "avg_total_hits": 3.018,
       "se_per_draw_mean_total": 0.165,
       "n": 57,
       "avgs": {
        "A_均衡型": 0.842,
        "B_遺漏型": 0.825,
        "C_近熱型": 0.702,
        "D_避熱門型": 0.649
       },
       "fails": 0
      },
      "B_strict12": {
       "avg_total_hits": 3.018,
       "se_per_draw_mean_total": 0.171,
       "n": 57,
       "avgs": {
        "A_均衡型": 0.895,
        "B_遺漏型": 0.86,
        "C_近熱型": 0.737,
        "D_避熱門型": 0.526
       },
       "fails": 0
      },
      "C_loose1.0": {
       "avg_total_hits": 3.035,
       "se_per_draw_mean_total": 0.164,
       "n": 57,
       "avgs": {
        "A_均衡型": 0.877,
        "B_遺漏型": 0.825,
        "C_近熱型": 0.702,
        "D_避熱門型": 0.632
       },
       "fails": 0
      },
      "C_strict1.5": {
       "avg_total_hits": 3.123,
       "se_per_draw_mean_total": 0.164,
       "n": 57,
       "avgs": {
        "A_均衡型": 0.86,
        "B_遺漏型": 0.789,
        "C_近熱型": 0.807,
        "D_避熱門型": 0.667
       },
       "fails": 0
      },
      "D_no_run_penalty": {
       "avg_total_hits": 3.018,
       "se_per_draw_mean_total": 0.157,
       "n": 57,
       "avgs": {
        "A_均衡型": 0.842,
        "B_遺漏型": 0.825,
        "C_近熱型": 0.702,
        "D_避熱門型": 0.649
       },
       "fails": 0
      },
      "v3_scored": {
       "avg_total_hits": 3.053,
       "se_per_draw_mean_total": 0.151,
       "n": 57,
       "avgs": {
        "A_均衡型": 0.807,
        "B_遺漏型": 0.912,
        "C_近熱型": 0.772,
        "D_避熱門型": 0.561
       }
      },
      "random": {
       "avg_total_hits": 2.912,
       "se_per_draw_mean_total": 0.214,
       "n": 57
      },
      "paired_vs_current_v2": {
       "B_strict12": {
        "diff": 0.0,
        "se": 0.106,
        "z": 0.0,
        "n": 57
       },
       "C_loose1.0": {
        "diff": 0.018,
        "se": 0.113,
        "z": 0.15,
        "n": 57
       },
       "C_strict1.5": {
        "diff": 0.105,
        "se": 0.165,
        "z": 0.64,
        "n": 57
       },
       "D_no_run_penalty": {
        "diff": 0.0,
        "se": 0.079,
        "z": 0.0,
        "n": 57
       },
       "v3_scored": {
        "diff": 0.035,
        "se": 0.205,
        "z": 0.17,
        "n": 57
       },
       "random": {
        "diff": -0.105,
        "se": 0.251,
        "z": -0.42,
        "n": 57
       }
      },
      "window": "gen5 expanding, draws 31-87 (26/077-26/133)"
     },
     "seven_47draws": {
      "current": {
       "avg_k": 0.957,
       "se": 0.118,
       "n": 47,
       "ge3": 1
      },
      "no_pair": {
       "avg_k": 0.979,
       "se": 0.116,
       "n": 47,
       "ge3": 0
      },
      "no_anti_popular": {
       "avg_k": 0.936,
       "se": 0.123,
       "n": 47,
       "ge3": 1
      },
      "recent_heavy": {
       "avg_k": 0.83,
       "se": 0.111,
       "n": 47,
       "ge3": 0
      },
      "omission_heavy": {
       "avg_k": 1.021,
       "se": 0.112,
       "n": 47,
       "ge3": 1
      },
      "random": {
       "avg_k": 0.957,
       "se": 0.118,
       "n": 47,
       "ge3": 1
      }
     },
     "conclusion": "變體同現行版本差異全部喺噪音範圍：四組配對差最大 C_strict1.5 +0.105/期（標準誤0.165，z+0.64），v3-v2 +0.035（標準誤0.205，z+0.17）；七字 omission_heavy 1.021 對現行0.957，差0.064細過標準誤約0.11。冇實質可重複改善。"
    },
    "data_integrity": {
     "gen5_draws": 87,
     "chi2_df48": 54.7,
     "chi2_pre_draw_86": 56.0,
     "note": "卡方同隨機一致；數據驗證無異常；鏡像覆盤時仍停留26/132，已按官方寫入26/133"
    },
    "v3_scoring_verification": "26/133 係 v2 生成，跳過 v3 評分驗證，按 v2 檢視（定義合規以 engine_scored.verify_sets 對生成時86期基準量度，六項全 True）",
    "direction_decision": "無需改方向：定義合規全部通過；累計偏離喺噪音範圍（四組總命中6對期望5.88，z=+0.06；每組 z 介乎 -0.44 至 +0.49；七字 z=+0.25，均未超出±2）；57期變體回測同47期七字變體回測差異全部細過標準誤；D組今期無獎，派彩注數校準樣本仍不足；基準無變化（第五代時代87期，χ²=54.7，df=48）。未達證據門檻，唔提出方向變更建議，26/134 按已批准 v3 生成。"
   },
   "sources": {
    "primary": "HKJC official results page https://bet.hkjc.com/ch/marksix/results (live check 2026-12-17 night)",
    "second": "marksixinfo 26/133 page (numbers, all prize amounts/winners and total investment matched official)",
    "mirror": "hklamsir mirror still at 26/132 at review time; 26/133 written locally from official verified result"
   },
   "reviewed_at": "2026-12-17 night HKT"
  }
 ],
 "history7": [
  {
   "draw": "26/132",
   "for_draw": "26/132",
   "date": "2026-12-15",
   "draw_date": "2026-12-15",
   "winning": {
    "mains": [
     5,
     12,
     23,
     26,
     45,
     46
    ],
    "extra": 13,
    "special": 13
   },
   "numbers": [
    4,
    7,
    11,
    28,
    35,
    42,
    47
   ],
   "mains_contained": 0,
   "special_contained": false,
   "tiers": {},
   "paper_staked_hkd": 70,
   "paper_returned_hkd": 0,
   "prizes_won": 0,
   "expected_mains": 0.857,
   "z": -1.057,
   "sd": 0.811,
   "framework_version": "v2",
   "summary": "七字複式包含0個正選、冇特別號碼，7注全部無獎（包含0個嘅理論機率37.5%，屬常見結果）。紙上假設投注HK$70、回報HK$0。累計包含正選0，期望0.857。",
   "structural": "結構檢視：七字約束全部通過（奇偶4:3、五區全覆蓋、和值174、>31有3個、跨度43、無三連）；累計z=-1.06喺噪音範圍；46期權重變體回測差異細過標準誤（現行0.935±0.118，隨機0.957±0.120）。無需改方向，26/133繼續用v2。",
   "structural_detail": {
    "compliance": {
     "odd": 4,
     "sum": 174,
     "zones": 5,
     "over31": 3,
     "span": 43,
     "max_run": 1,
     "constraints_ok": true,
     "pair_bonus": 1.064
    },
    "angle_scores_pre_draw": {
     "4": 0.174,
     "7": 0.514,
     "11": 1.012,
     "28": 0.306,
     "35": 0.227,
     "42": 0.05,
     "47": 0.625
    },
    "backtest_variants_46draws": {
     "current": {
      "avg_k": 0.935,
      "se": 0.118,
      "n": 46,
      "ge3": 1,
      "secs": 13.4
     },
     "no_pair": {
      "avg_k": 0.957,
      "se": 0.116,
      "n": 46,
      "ge3": 0,
      "secs": 11.2
     },
     "no_anti_popular": {
      "avg_k": 0.913,
      "se": 0.124,
      "n": 46,
      "ge3": 1,
      "secs": 10.4
     },
     "recent_heavy": {
      "avg_k": 0.826,
      "se": 0.113,
      "n": 46,
      "ge3": 0,
      "secs": 13.9
     },
     "omission_heavy": {
      "avg_k": 1.043,
      "se": 0.112,
      "n": 46,
      "ge3": 1,
      "secs": 15.1
     },
     "random": {
      "avg_k": 0.957,
      "se": 0.12,
      "n": 46,
      "ge3": 1
     }
    },
    "direction_decision": "無需改方向，未達證據門檻"
   },
   "sources": {
    "primary": "HKJC official results page https://bet.hkjc.com/ch/marksix/results (live check 2026-12-15 night)",
    "second": "marksixinfo 26/132 page (numbers and all prize amounts/winners matched official)",
    "mirror": "hklamsir mirror still at 26/131 at review time; 26/132 written locally from official verified result"
   },
   "reviewed_at": "2026-12-15 night HKT"
  },
  {
   "draw": "26/133",
   "for_draw": "26/133",
   "date": "2026-12-17",
   "draw_date": "2026-12-17",
   "winning": {
    "mains": [
     9,
     35,
     37,
     42,
     44,
     46
    ],
    "extra": 43,
    "special": 43
   },
   "numbers": [
    4,
    7,
    11,
    28,
    35,
    42,
    47
   ],
   "mains_contained": 2,
   "special_contained": false,
   "tiers": {},
   "paper_staked_hkd": 70,
   "paper_returned_hkd": 0,
   "prizes_won": 0,
   "expected_mains": 0.857,
   "z": 1.409,
   "sd": 0.811,
   "framework_version": "v2",
   "summary": "七字複式包含2個正選（35、42）、冇特別號碼，7注全部無獎（包含2個嘅理論機率16.8%）。紙上假設投注HK$70、回報HK$0。累計包含正選2，期望1.714。",
   "structural": "結構檢視：七字約束全部通過（奇偶4:3、五區全覆蓋、和值174、>31有3個、跨度43、無三連）；累計z=+0.25喺噪音範圍；47期權重變體回測差異細過標準誤（現行0.957±0.118，隨機0.957±0.118）。無需改方向，26/134繼續用現行七字方法。",
   "structural_detail": {
    "compliance": {
     "odd": 4,
     "sum": 174,
     "zones": 5,
     "over31": 3,
     "span": 43,
     "max_run": 1,
     "constraints_ok": true,
     "pair_bonus": 1.04
    },
    "angle_scores_pre_draw": {
     "4": 0.199,
     "7": 0.406,
     "11": 1.05,
     "28": 0.332,
     "35": 0.221,
     "42": 0.071,
     "47": 0.654
    },
    "backtest_variants_47draws": {
     "current": {
      "avg_k": 0.957,
      "se": 0.118,
      "n": 47,
      "ge3": 1
     },
     "no_pair": {
      "avg_k": 0.979,
      "se": 0.116,
      "n": 47,
      "ge3": 0
     },
     "no_anti_popular": {
      "avg_k": 0.936,
      "se": 0.123,
      "n": 47,
      "ge3": 1
     },
     "recent_heavy": {
      "avg_k": 0.83,
      "se": 0.111,
      "n": 47,
      "ge3": 0
     },
     "omission_heavy": {
      "avg_k": 1.021,
      "se": 0.112,
      "n": 47,
      "ge3": 1
     },
     "random": {
      "avg_k": 0.957,
      "se": 0.118,
      "n": 47,
      "ge3": 1
     }
    },
    "direction_decision": "無需改方向，未達證據門檻"
   },
   "sources": {
    "primary": "HKJC official results page https://bet.hkjc.com/ch/marksix/results (live check 2026-12-17 night)",
    "second": "marksixinfo 26/133 page (numbers, all prize amounts/winners and total investment matched official)",
    "mirror": "hklamsir mirror still at 26/132 at review time; 26/133 written locally from official verified result"
   },
   "reviewed_at": "2026-12-17 night HKT"
  }
 ],
 "cumulative": {
  "draws_reviewed": 2,
  "sets_played": 8,
  "total_hits": 6,
  "expected_hits_per_set": 0.735,
  "expected_total_hits": 5.878,
  "total_hits_sd": 1.888,
  "total_hits_z": 0.065,
  "by_strategy": {
   "A_均衡型": {
    "draws": 2,
    "hits": 2,
    "expected": 1.469,
    "se": 1.075,
    "z": 0.494,
    "prizes_won": 0,
    "paper_returned_hkd": 0
   },
   "B_遺漏型": {
    "draws": 2,
    "hits": 2,
    "expected": 1.469,
    "se": 1.075,
    "z": 0.494,
    "prizes_won": 0,
    "paper_returned_hkd": 0
   },
   "C_近熱型": {
    "draws": 2,
    "hits": 1,
    "expected": 1.469,
    "se": 1.075,
    "z": -0.437,
    "prizes_won": 0,
    "paper_returned_hkd": 0
   },
   "D_避熱門型": {
    "draws": 2,
    "hits": 1,
    "expected": 1.469,
    "se": 1.075,
    "z": -0.437,
    "prizes_won": 0,
    "paper_returned_hkd": 0
   }
  },
  "prizes_won": 0,
  "assumed_stake_per_set_hkd": 10,
  "total_staked_hkd": 80,
  "total_returned_hkd": 0,
  "amounts_note": "紙上假設（每組HK$10），唔代表用戶實際已買",
  "by_version": {
   "v2": {
    "draws_reviewed": 2,
    "sets_played": 8,
    "total_hits": 6,
    "expected_total_hits": 5.878,
    "total_hits_sd": 1.888,
    "total_hits_z": 0.065,
    "prizes_won": 0,
    "total_staked_hkd": 80,
    "total_returned_hkd": 0,
    "draws": "26/132-26/133"
   },
   "v3": {
    "draws_reviewed": 0,
    "sets_played": 0,
    "total_hits": 0,
    "expected_total_hits": 0,
    "prizes_won": 0,
    "total_staked_hkd": 0,
    "total_returned_hkd": 0,
    "draws": "26/134 起"
   }
  },
  "by_version_note": "累計按生成版本分開（框架 v3 覆盤規則）：v2 至 26/133（已完成2期），v3 由 26/134 起另計；總累計欄位保留全版本合計。"
 },
 "cumulative7": {
  "draws_reviewed": 2,
  "total_mains_contained": 2,
  "expected_per_draw": 0.857,
  "expected_total": 1.714,
  "sd_per_draw": 0.811,
  "sd_total": 1.147,
  "z": 0.249,
  "total_staked_hkd": 140,
  "total_returned_hkd": 0,
  "prizes_won": 0,
  "amounts_note": "紙上假設（每期HK$70），唔代表用戶實際已買"
 },
 "backtest_baseline": {
  "strategies": {
   "A_均衡型": 0.821,
   "B_遺漏型": 0.911,
   "C_近熱型": 0.768,
   "D_避熱門型": 0.571
  },
  "theory": 0.735,
  "window": "gen5 era expanding, draws 31-86 (56 draws), v3 scored (A median) vs v2 vs scored-max",
  "v3_avg_total_hits": 3.071,
  "v2_avg_total_hits": 2.75,
  "paired_v3_minus_v2": {
   "diff": 0.321,
   "se": 0.202,
   "z": 1.59
  },
  "a_avg_omission": {
   "v3": 4.1,
   "scored_max": 15.03,
   "overall": 6.74
  },
  "source": "scored_backtest_v3_2026-12-16.json",
  "note": "56 期三版差異全部喺噪音範圍（|z|<2），唔聲稱任何版本提高中獎機率"
 },
 "backtest7": {
  "avg_k": 1.0,
  "theory": 0.857,
  "window": "gen5 era expanding, draws 31-85 (55 draws)"
 },
 "version_history": [
  {
   "version": "v1.1",
   "date": "2026-12-13",
   "type": "implementation fix",
   "change": "策略加可量度門檻（B 平均遺漏≥9.5 且≥2 個屬遺漏首8；C 近50期平均≥7.5 且≥2 個屬近熱首10；D 熱門度加罰連號/三連）＋跨組重疊上限（每對≤1、四組≥22 個不同號碼）。非策略改版，中獎機率不變。"
  },
  {
   "version": "v2",
   "date": "2026-12-13",
   "type": "statistical baseline change",
   "change": "統計基準改為第五代攪珠機時代（2026-05-05 起，85 期）。用戶確認未買，26/132 pending 已即時更換為新基準四組（seed_key: 26/132-gen5）。"
  },
  {
   "version": "v3",
   "date": "2026-12-16",
   "type": "generation method change (user approved)",
   "change": "四組生成改為純框架評分（全域枚舉 13,983,816 組合逐一計分，A 組接近中位計分，公式版本 v3-a-median-1），26/134 起生效；26/133 推介維持 v2 生成並按 v2 覆盤。用戶 2026-12-16 批准（「換評分版，A 組改『接近中位』計分」）。56 期三版回測：評分版同 v2 命中差異喺噪音範圍，換版理由係可追溯性同兩邊引擎一致，唔係中獎機率。七字複式生成方法不變。"
  }
 ],
 "gen5_stats": {
  "draws": 87,
  "expected_per_number": 10.65,
  "chi_square_df48": 54.7,
  "freq": [
   {
    "n": 1,
    "count": 10,
    "omission": 6,
    "last50": 4,
    "last30": 2,
    "special": 1
   },
   {
    "n": 2,
    "count": 12,
    "omission": 6,
    "last50": 6,
    "last30": 4,
    "special": 0
   },
   {
    "n": 3,
    "count": 8,
    "omission": 6,
    "last50": 6,
    "last30": 5,
    "special": 1
   },
   {
    "n": 4,
    "count": 14,
    "omission": 2,
    "last50": 9,
    "last30": 5,
    "special": 1
   },
   {
    "n": 5,
    "count": 14,
    "omission": 1,
    "last50": 6,
    "last30": 4,
    "special": 2
   },
   {
    "n": 6,
    "count": 6,
    "omission": 6,
    "last50": 2,
    "last30": 1,
    "special": 0
   },
   {
    "n": 7,
    "count": 21,
    "omission": 11,
    "last50": 8,
    "last30": 3,
    "special": 1
   },
   {
    "n": 8,
    "count": 10,
    "omission": 4,
    "last50": 8,
    "last30": 5,
    "special": 5
   },
   {
    "n": 9,
    "count": 15,
    "omission": 0,
    "last50": 12,
    "last30": 5,
    "special": 1
   },
   {
    "n": 10,
    "count": 10,
    "omission": 6,
    "last50": 4,
    "last30": 3,
    "special": 1
   },
   {
    "n": 11,
    "count": 16,
    "omission": 3,
    "last50": 12,
    "last30": 8,
    "special": 4
   },
   {
    "n": 12,
    "count": 12,
    "omission": 1,
    "last50": 6,
    "last30": 4,
    "special": 0
   },
   {
    "n": 13,
    "count": 7,
    "omission": 2,
    "last50": 5,
    "last30": 3,
    "special": 5
   },
   {
    "n": 14,
    "count": 11,
    "omission": 15,
    "last50": 4,
    "last30": 2,
    "special": 1
   },
   {
    "n": 15,
    "count": 9,
    "omission": 3,
    "last50": 4,
    "last30": 3,
    "special": 0
   },
   {
    "n": 16,
    "count": 9,
    "omission": 20,
    "last50": 3,
    "last30": 1,
    "special": 1
   },
   {
    "n": 17,
    "count": 12,
    "omission": 6,
    "last50": 7,
    "last30": 5,
    "special": 1
   },
   {
    "n": 18,
    "count": 14,
    "omission": 2,
    "last50": 9,
    "last30": 6,
    "special": 0
   },
   {
    "n": 19,
    "count": 10,
    "omission": 17,
    "last50": 5,
    "last30": 2,
    "special": 4
   },
   {
    "n": 20,
    "count": 12,
    "omission": 9,
    "last50": 4,
    "last30": 4,
    "special": 3
   },
   {
    "n": 21,
    "count": 10,
    "omission": 15,
    "last50": 5,
    "last30": 4,
    "special": 2
   },
   {
    "n": 22,
    "count": 6,
    "omission": 8,
    "last50": 3,
    "last30": 2,
    "special": 1
   },
   {
    "n": 23,
    "count": 9,
    "omission": 1,
    "last50": 6,
    "last30": 4,
    "special": 3
   },
   {
    "n": 24,
    "count": 7,
    "omission": 13,
    "last50": 7,
    "last30": 4,
    "special": 1
   },
   {
    "n": 25,
    "count": 12,
    "omission": 3,
    "last50": 8,
    "last30": 4,
    "special": 0
   },
   {
    "n": 26,
    "count": 13,
    "omission": 1,
    "last50": 6,
    "last30": 4,
    "special": 0
   },
   {
    "n": 27,
    "count": 8,
    "omission": 17,
    "last50": 4,
    "last30": 2,
    "special": 3
   },
   {
    "n": 28,
    "count": 13,
    "omission": 3,
    "last50": 9,
    "last30": 6,
    "special": 4
   },
   {
    "n": 29,
    "count": 12,
    "omission": 15,
    "last50": 9,
    "last30": 6,
    "special": 3
   },
   {
    "n": 30,
    "count": 10,
    "omission": 11,
    "last50": 6,
    "last30": 2,
    "special": 1
   },
   {
    "n": 31,
    "count": 17,
    "omission": 3,
    "last50": 11,
    "last30": 5,
    "special": 3
   },
   {
    "n": 32,
    "count": 10,
    "omission": 3,
    "last50": 4,
    "last30": 2,
    "special": 0
   },
   {
    "n": 33,
    "count": 9,
    "omission": 7,
    "last50": 7,
    "last30": 3,
    "special": 1
   },
   {
    "n": 34,
    "count": 15,
    "omission": 4,
    "last50": 7,
    "last30": 4,
    "special": 3
   },
   {
    "n": 35,
    "count": 13,
    "omission": 0,
    "last50": 9,
    "last30": 5,
    "special": 2
   },
   {
    "n": 36,
    "count": 6,
    "omission": 2,
    "last50": 4,
    "last30": 3,
    "special": 2
   },
   {
    "n": 37,
    "count": 10,
    "omission": 0,
    "last50": 4,
    "last30": 4,
    "special": 0
   },
   {
    "n": 38,
    "count": 5,
    "omission": 7,
    "last50": 3,
    "last30": 2,
    "special": 3
   },
   {
    "n": 39,
    "count": 5,
    "omission": 2,
    "last50": 3,
    "last30": 2,
    "special": 0
   },
   {
    "n": 40,
    "count": 12,
    "omission": 5,
    "last50": 7,
    "last30": 4,
    "special": 2
   },
   {
    "n": 41,
    "count": 12,
    "omission": 9,
    "last50": 5,
    "last30": 2,
    "special": 2
   },
   {
    "n": 42,
    "count": 10,
    "omission": 0,
    "last50": 7,
    "last30": 6,
    "special": 2
   },
   {
    "n": 43,
    "count": 10,
    "omission": 4,
    "last50": 6,
    "last30": 4,
    "special": 3
   },
   {
    "n": 44,
    "count": 7,
    "omission": 0,
    "last50": 5,
    "last30": 4,
    "special": 3
   },
   {
    "n": 45,
    "count": 11,
    "omission": 1,
    "last50": 8,
    "last30": 4,
    "special": 0
   },
   {
    "n": 46,
    "count": 8,
    "omission": 0,
    "last50": 5,
    "last30": 3,
    "special": 4
   },
   {
    "n": 47,
    "count": 18,
    "omission": 2,
    "last50": 9,
    "last30": 6,
    "special": 2
   },
   {
    "n": 48,
    "count": 7,
    "omission": 20,
    "last50": 6,
    "last30": 2,
    "special": 3
   },
   {
    "n": 49,
    "count": 5,
    "omission": 7,
    "last50": 3,
    "last30": 2,
    "special": 2
   }
  ],
  "special_top": [
   [
    8,
    5
   ],
   [
    13,
    5
   ],
   [
    11,
    4
   ],
   [
    19,
    4
   ],
   [
    28,
    4
   ],
   [
    46,
    4
   ],
   [
    20,
    3
   ],
   [
    23,
    3
   ]
  ],
  "hottest": [
   [
    7,
    21
   ],
   [
    47,
    18
   ],
   [
    31,
    17
   ],
   [
    11,
    16
   ],
   [
    9,
    15
   ],
   [
    34,
    15
   ],
   [
    4,
    14
   ],
   [
    5,
    14
   ]
  ],
  "coldest": [
   [
    38,
    5
   ],
   [
    39,
    5
   ],
   [
    49,
    5
   ],
   [
    6,
    6
   ],
   [
    22,
    6
   ],
   [
    36,
    6
   ],
   [
    13,
    7
   ],
   [
    24,
    7
   ]
  ],
  "longest_omission": [
   [
    16,
    20
   ],
   [
    48,
    20
   ],
   [
    19,
    17
   ],
   [
    27,
    17
   ],
   [
    14,
    15
   ],
   [
    21,
    15
   ],
   [
    29,
    15
   ],
   [
    24,
    13
   ]
  ]
 },
 "gen5_from": "2026-05-05",
 "stats49": {
  "draws": 3410,
  "expected_per_number": 417.55,
  "chi_square_df48": 43.1,
  "freq": [
   {
    "n": 1,
    "count": 434,
    "omission": 6,
    "last50": 4,
    "last30": 2,
    "special": 66
   },
   {
    "n": 2,
    "count": 422,
    "omission": 6,
    "last50": 6,
    "last30": 4,
    "special": 78
   },
   {
    "n": 3,
    "count": 404,
    "omission": 6,
    "last50": 6,
    "last30": 5,
    "special": 64
   },
   {
    "n": 4,
    "count": 429,
    "omission": 2,
    "last50": 9,
    "last30": 5,
    "special": 74
   },
   {
    "n": 5,
    "count": 394,
    "omission": 1,
    "last50": 6,
    "last30": 4,
    "special": 72
   },
   {
    "n": 6,
    "count": 418,
    "omission": 6,
    "last50": 2,
    "last30": 1,
    "special": 78
   },
   {
    "n": 7,
    "count": 428,
    "omission": 11,
    "last50": 8,
    "last30": 3,
    "special": 84
   },
   {
    "n": 8,
    "count": 404,
    "omission": 4,
    "last50": 8,
    "last30": 5,
    "special": 85
   },
   {
    "n": 9,
    "count": 448,
    "omission": 0,
    "last50": 12,
    "last30": 5,
    "special": 51
   },
   {
    "n": 10,
    "count": 415,
    "omission": 6,
    "last50": 4,
    "last30": 3,
    "special": 84
   },
   {
    "n": 11,
    "count": 427,
    "omission": 3,
    "last50": 12,
    "last30": 8,
    "special": 69
   },
   {
    "n": 12,
    "count": 430,
    "omission": 1,
    "last50": 6,
    "last30": 4,
    "special": 70
   },
   {
    "n": 13,
    "count": 422,
    "omission": 2,
    "last50": 5,
    "last30": 3,
    "special": 90
   },
   {
    "n": 14,
    "count": 418,
    "omission": 15,
    "last50": 4,
    "last30": 2,
    "special": 79
   },
   {
    "n": 15,
    "count": 405,
    "omission": 3,
    "last50": 4,
    "last30": 3,
    "special": 70
   },
   {
    "n": 16,
    "count": 422,
    "omission": 20,
    "last50": 3,
    "last30": 1,
    "special": 48
   },
   {
    "n": 17,
    "count": 412,
    "omission": 6,
    "last50": 7,
    "last30": 5,
    "special": 69
   },
   {
    "n": 18,
    "count": 436,
    "omission": 2,
    "last50": 9,
    "last30": 6,
    "special": 61
   },
   {
    "n": 19,
    "count": 379,
    "omission": 17,
    "last50": 5,
    "last30": 2,
    "special": 72
   },
   {
    "n": 20,
    "count": 428,
    "omission": 9,
    "last50": 4,
    "last30": 4,
    "special": 72
   },
   {
    "n": 21,
    "count": 434,
    "omission": 15,
    "last50": 5,
    "last30": 4,
    "special": 61
   },
   {
    "n": 22,
    "count": 450,
    "omission": 8,
    "last50": 3,
    "last30": 2,
    "special": 60
   },
   {
    "n": 23,
    "count": 395,
    "omission": 1,
    "last50": 6,
    "last30": 4,
    "special": 65
   },
   {
    "n": 24,
    "count": 441,
    "omission": 13,
    "last50": 7,
    "last30": 4,
    "special": 78
   },
   {
    "n": 25,
    "count": 402,
    "omission": 3,
    "last50": 8,
    "last30": 4,
    "special": 57
   },
   {
    "n": 26,
    "count": 405,
    "omission": 1,
    "last50": 6,
    "last30": 4,
    "special": 64
   },
   {
    "n": 27,
    "count": 394,
    "omission": 17,
    "last50": 4,
    "last30": 2,
    "special": 78
   },
   {
    "n": 28,
    "count": 458,
    "omission": 3,
    "last50": 9,
    "last30": 6,
    "special": 53
   },
   {
    "n": 29,
    "count": 414,
    "omission": 15,
    "last50": 9,
    "last30": 6,
    "special": 70
   },
   {
    "n": 30,
    "count": 457,
    "omission": 11,
    "last50": 6,
    "last30": 2,
    "special": 70
   },
   {
    "n": 31,
    "count": 412,
    "omission": 3,
    "last50": 11,
    "last30": 5,
    "special": 62
   },
   {
    "n": 32,
    "count": 436,
    "omission": 3,
    "last50": 4,
    "last30": 2,
    "special": 56
   },
   {
    "n": 33,
    "count": 429,
    "omission": 7,
    "last50": 7,
    "last30": 3,
    "special": 67
   },
   {
    "n": 34,
    "count": 433,
    "omission": 4,
    "last50": 7,
    "last30": 4,
    "special": 75
   },
   {
    "n": 35,
    "count": 434,
    "omission": 0,
    "last50": 9,
    "last30": 5,
    "special": 72
   },
   {
    "n": 36,
    "count": 402,
    "omission": 2,
    "last50": 4,
    "last30": 3,
    "special": 72
   },
   {
    "n": 37,
    "count": 404,
    "omission": 0,
    "last50": 4,
    "last30": 4,
    "special": 71
   },
   {
    "n": 38,
    "count": 403,
    "omission": 7,
    "last50": 3,
    "last30": 2,
    "special": 79
   },
   {
    "n": 39,
    "count": 402,
    "omission": 2,
    "last50": 3,
    "last30": 2,
    "special": 63
   },
   {
    "n": 40,
    "count": 404,
    "omission": 5,
    "last50": 7,
    "last30": 4,
    "special": 74
   },
   {
    "n": 41,
    "count": 379,
    "omission": 9,
    "last50": 5,
    "last30": 2,
    "special": 74
   },
   {
    "n": 42,
    "count": 405,
    "omission": 0,
    "last50": 7,
    "last30": 6,
    "special": 78
   },
   {
    "n": 43,
    "count": 391,
    "omission": 4,
    "last50": 6,
    "last30": 4,
    "special": 70
   },
   {
    "n": 44,
    "count": 412,
    "omission": 0,
    "last50": 5,
    "last30": 4,
    "special": 71
   },
   {
    "n": 45,
    "count": 416,
    "omission": 1,
    "last50": 8,
    "last30": 4,
    "special": 69
   },
   {
    "n": 46,
    "count": 405,
    "omission": 0,
    "last50": 5,
    "last30": 3,
    "special": 72
   },
   {
    "n": 47,
    "count": 403,
    "omission": 2,
    "last50": 9,
    "last30": 6,
    "special": 70
   },
   {
    "n": 48,
    "count": 406,
    "omission": 20,
    "last50": 6,
    "last30": 2,
    "special": 61
   },
   {
    "n": 49,
    "count": 459,
    "omission": 7,
    "last50": 3,
    "last30": 2,
    "special": 62
   }
  ],
  "special_top": [
   [
    13,
    90
   ],
   [
    8,
    85
   ],
   [
    7,
    84
   ],
   [
    10,
    84
   ],
   [
    14,
    79
   ],
   [
    38,
    79
   ],
   [
    2,
    78
   ],
   [
    6,
    78
   ]
  ],
  "hottest": [
   [
    49,
    459
   ],
   [
    28,
    458
   ],
   [
    30,
    457
   ],
   [
    22,
    450
   ],
   [
    9,
    448
   ],
   [
    24,
    441
   ],
   [
    18,
    436
   ],
   [
    32,
    436
   ]
  ],
  "coldest": [
   [
    19,
    379
   ],
   [
    41,
    379
   ],
   [
    43,
    391
   ],
   [
    5,
    394
   ],
   [
    27,
    394
   ],
   [
    23,
    395
   ],
   [
    25,
    402
   ],
   [
    36,
    402
   ]
  ],
  "longest_omission": [
   [
    16,
    20
   ],
   [
    48,
    20
   ],
   [
    19,
    17
   ],
   [
    27,
    17
   ],
   [
    14,
    15
   ],
   [
    21,
    15
   ],
   [
    29,
    15
   ],
   [
    24,
    13
   ]
  ]
 },
 "structure_gen5": {
  "draws": 87,
  "odd_dist": [
   0,
   5,
   15,
   30,
   28,
   8,
   1
  ],
  "big_dist": [
   2,
   12,
   17,
   22,
   24,
   10,
   0
  ],
  "sum_mean": 143.6,
  "sum_min": 39,
  "sum_max": 218,
  "sum_buckets": [
   {
    "range": "21-50",
    "count": 1
   },
   {
    "range": "51-80",
    "count": 2
   },
   {
    "range": "81-110",
    "count": 13
   },
   {
    "range": "111-140",
    "count": 23
   },
   {
    "range": "141-170",
    "count": 25
   },
   {
    "range": "171-200",
    "count": 15
   },
   {
    "range": "201-230",
    "count": 8
   },
   {
    "range": "231-260",
    "count": 0
   },
   {
    "range": "261-290",
    "count": 0
   }
  ],
  "consec_rate": 51.7,
  "zone_avg": [
   1.38,
   1.29,
   1.15,
   1.17,
   1.01
  ],
  "all_le31": 13
 },
 "structure49": {
  "draws": 3410,
  "odd_dist": [
   33,
   268,
   800,
   1151,
   822,
   304,
   32
  ],
  "big_dist": [
   35,
   293,
   732,
   1154,
   873,
   284,
   39
  ],
  "sum_mean": 149.4,
  "sum_min": 27,
  "sum_max": 258,
  "sum_buckets": [
   {
    "range": "21-50",
    "count": 6
   },
   {
    "range": "51-80",
    "count": 58
   },
   {
    "range": "81-110",
    "count": 363
   },
   {
    "range": "111-140",
    "count": 907
   },
   {
    "range": "141-170",
    "count": 1168
   },
   {
    "range": "171-200",
    "count": 712
   },
   {
    "range": "201-230",
    "count": 180
   },
   {
    "range": "231-260",
    "count": 16
   },
   {
    "range": "261-290",
    "count": 0
   }
  ],
  "consec_rate": 49.1,
  "zone_avg": [
   1.23,
   1.23,
   1.25,
   1.22,
   1.08
  ],
  "all_le31": 202
 },
 "randomness": {
  "gen5_chi2": 54.7,
  "gen5_p": 0.235,
  "hot_backtests": [
   {
    "lookback": 20,
    "draws": 67,
    "avg_hits": 0.91
   },
   {
    "lookback": 30,
    "draws": 57,
    "avg_hits": 0.667
   },
   {
    "lookback": 50,
    "draws": 37,
    "avg_hits": 0.784
   }
  ],
  "theory": 0.735
 },
 "era_history": {
  "pools": [
   {
    "pool": 36,
    "draws": 727
   },
   {
    "pool": 40,
    "draws": 437
   },
   {
    "pool": 42,
    "draws": 219
   },
   {
    "pool": 45,
    "draws": 645
   },
   {
    "pool": 47,
    "draws": 662
   },
   {
    "pool": 49,
    "draws": 3410
   }
  ],
  "chi_square_df48": 50.8,
  "p_value": 0.365
 },
 "history_sample": {
  "earliest": [
   {
    "issue": "93/001",
    "date": "1993-01-05",
    "mains": [
     1,
     8,
     13,
     24,
     35,
     43
    ],
    "extra": 33
   },
   {
    "issue": "93/002",
    "date": "1993-01-07",
    "mains": [
     6,
     8,
     16,
     21,
     24,
     42
    ],
    "extra": 37
   },
   {
    "issue": "93/003",
    "date": "1993-01-12",
    "mains": [
     5,
     6,
     19,
     25,
     27,
     45
    ],
    "extra": 39
   },
   {
    "issue": "93/004",
    "date": "1993-01-14",
    "mains": [
     2,
     16,
     27,
     29,
     36,
     43
    ],
    "extra": 35
   },
   {
    "issue": "93/005",
    "date": "1993-01-19",
    "mains": [
     3,
     7,
     13,
     18,
     19,
     31
    ],
    "extra": 23
   },
   {
    "issue": "93/006",
    "date": "1993-01-26",
    "mains": [
     19,
     27,
     35,
     39,
     41,
     43
    ],
    "extra": 16
   }
  ],
  "latest": [
   {
    "issue": "26/133",
    "date": "2026-12-17",
    "mains": [
     9,
     35,
     37,
     42,
     44,
     46
    ],
    "extra": 43
   },
   {
    "issue": "26/132",
    "date": "2026-12-15",
    "mains": [
     5,
     12,
     23,
     26,
     45,
     46
    ],
    "extra": 13
   },
   {
    "issue": "26/131",
    "date": "2026-12-12",
    "mains": [
     4,
     13,
     18,
     36,
     39,
     47
    ],
    "extra": 11
   },
   {
    "issue": "26/130",
    "date": "2026-12-10",
    "mains": [
     11,
     15,
     25,
     28,
     31,
     32
    ],
    "extra": 44
   },
   {
    "issue": "26/129",
    "date": "2026-12-08",
    "mains": [
     5,
     8,
     11,
     34,
     35,
     43
    ],
    "extra": 21
   },
   {
    "issue": "26/128",
    "date": "2026-12-05",
    "mains": [
     15,
     23,
     25,
     28,
     39,
     40
    ],
    "extra": 29
   }
  ]
 },
 "seven_detail": {
  "weights": {
   "long_freq": 0.15,
   "recent_heat": 0.25,
   "omission": 0.2,
   "pair": 0.15,
   "special_freq": 0.05,
   "anti_popular": -0.15
  },
  "table": [
   {
    "n": 4,
    "freq": 14,
    "last50": 9,
    "omission": 2,
    "special": 1,
    "score": 0.083
   },
   {
    "n": 7,
    "freq": 21,
    "last50": 8,
    "omission": 11,
    "special": 1,
    "score": 0.395
   },
   {
    "n": 11,
    "freq": 16,
    "last50": 12,
    "omission": 3,
    "special": 4,
    "score": 0.919
   },
   {
    "n": 28,
    "freq": 13,
    "last50": 9,
    "omission": 3,
    "special": 4,
    "score": 0.338
   },
   {
    "n": 35,
    "freq": 13,
    "last50": 9,
    "omission": 0,
    "special": 2,
    "score": 0.344
   },
   {
    "n": 42,
    "freq": 10,
    "last50": 7,
    "omission": 0,
    "special": 2,
    "score": 0.123
   },
   {
    "n": 47,
    "freq": 18,
    "last50": 9,
    "omission": 2,
    "special": 2,
    "score": 0.661
   }
  ],
  "probs": [
   {
    "k": 0,
    "p": 37.51
   },
   {
    "k": 1,
    "p": 42.58
   },
   {
    "k": 2,
    "p": 16.81
   },
   {
    "k": 3,
    "p": 2.87
   },
   {
    "k": 4,
    "p": 0.22
   },
   {
    "k": 5,
    "p": 0.01
   },
   {
    "k": 6,
    "p": 0.0
   }
  ],
  "expected": 0.857,
  "set_score": 3.9766,
  "best_swap": {
   "score": 3.8944,
   "out": 4,
   "in": 18
  },
  "prize_prob_pct": 3.1,
  "no_prize_two_pct": 93.9,
  "expected_wait": 32.3
 },
 "recent20": [
  {
   "issue": "26/133",
   "date": "2026-12-17",
   "mains": [
    9,
    35,
    37,
    42,
    44,
    46
   ],
   "extra": 43
  },
  {
   "issue": "26/132",
   "date": "2026-12-15",
   "mains": [
    5,
    12,
    23,
    26,
    45,
    46
   ],
   "extra": 13
  },
  {
   "issue": "26/131",
   "date": "2026-12-12",
   "mains": [
    4,
    13,
    18,
    36,
    39,
    47
   ],
   "extra": 11
  },
  {
   "issue": "26/130",
   "date": "2026-12-10",
   "mains": [
    11,
    15,
    25,
    28,
    31,
    32
   ],
   "extra": 44
  },
  {
   "issue": "26/129",
   "date": "2026-12-08",
   "mains": [
    5,
    8,
    11,
    34,
    35,
    43
   ],
   "extra": 21
  },
  {
   "issue": "26/128",
   "date": "2026-12-05",
   "mains": [
    15,
    23,
    25,
    28,
    39,
    40
   ],
   "extra": 29
  },
  {
   "issue": "26/127",
   "date": "2026-12-03",
   "mains": [
    1,
    2,
    3,
    6,
    10,
    17
   ],
   "extra": 46
  },
  {
   "issue": "26/126",
   "date": "2026-12-01",
   "mains": [
    9,
    25,
    33,
    38,
    42,
    49
   ],
   "extra": 11
  },
  {
   "issue": "26/125",
   "date": "2026-11-28",
   "mains": [
    17,
    18,
    22,
    23,
    35,
    40
   ],
   "extra": 13
  },
  {
   "issue": "26/124",
   "date": "2026-11-24",
   "mains": [
    1,
    20,
    26,
    28,
    35,
    41
   ],
   "extra": 36
  },
  {
   "issue": "26/123",
   "date": "2026-11-19",
   "mains": [
    12,
    18,
    32,
    45,
    47,
    49
   ],
   "extra": 41
  },
  {
   "issue": "26/122",
   "date": "2026-11-17",
   "mains": [
    4,
    7,
    18,
    30,
    42,
    45
   ],
   "extra": 36
  },
  {
   "issue": "26/121",
   "date": "2026-11-15",
   "mains": [
    2,
    8,
    11,
    35,
    43,
    47
   ],
   "extra": 48
  },
  {
   "issue": "26/120",
   "date": "2026-11-12",
   "mains": [
    20,
    24,
    33,
    37,
    42,
    46
   ],
   "extra": 13
  },
  {
   "issue": "26/119",
   "date": "2026-11-10",
   "mains": [
    3,
    11,
    13,
    15,
    17,
    24
   ],
   "extra": 19
  },
  {
   "issue": "26/118",
   "date": "2026-11-07",
   "mains": [
    11,
    14,
    17,
    21,
    22,
    29
   ],
   "extra": 40
  },
  {
   "issue": "26/117",
   "date": "2026-11-05",
   "mains": [
    11,
    20,
    28,
    29,
    42,
    47
   ],
   "extra": 46
  },
  {
   "issue": "26/116",
   "date": "2026-10-31",
   "mains": [
    10,
    11,
    19,
    27,
    37,
    43
   ],
   "extra": 8
  },
  {
   "issue": "26/115",
   "date": "2026-10-27",
   "mains": [
    2,
    4,
    18,
    21,
    24,
    47
   ],
   "extra": 31
  },
  {
   "issue": "26/114",
   "date": "2026-10-24",
   "mains": [
    9,
    25,
    26,
    28,
    44,
    45
   ],
   "extra": 20
  }
 ],
 "latest_draws": [
  {
   "issue": "26/133",
   "date": "2026-12-17",
   "mains": [
    9,
    35,
    37,
    42,
    44,
    46
   ],
   "extra": 43
  },
  {
   "issue": "26/132",
   "date": "2026-12-15",
   "mains": [
    5,
    12,
    23,
    26,
    45,
    46
   ],
   "extra": 13
  },
  {
   "issue": "26/131",
   "date": "2026-12-12",
   "mains": [
    4,
    13,
    18,
    36,
    39,
    47
   ],
   "extra": 11
  },
  {
   "issue": "26/130",
   "date": "2026-12-10",
   "mains": [
    11,
    15,
    25,
    28,
    31,
    32
   ],
   "extra": 44
  },
  {
   "issue": "26/129",
   "date": "2026-12-08",
   "mains": [
    5,
    8,
    11,
    34,
    35,
    43
   ],
   "extra": 21
  },
  {
   "issue": "26/128",
   "date": "2026-12-05",
   "mains": [
    15,
    23,
    25,
    28,
    39,
    40
   ],
   "extra": 29
  },
  {
   "issue": "26/127",
   "date": "2026-12-03",
   "mains": [
    1,
    2,
    3,
    6,
    10,
    17
   ],
   "extra": 46
  },
  {
   "issue": "26/126",
   "date": "2026-12-01",
   "mains": [
    9,
    25,
    33,
    38,
    42,
    49
   ],
   "extra": 11
  },
  {
   "issue": "26/125",
   "date": "2026-11-28",
   "mains": [
    17,
    18,
    22,
    23,
    35,
    40
   ],
   "extra": 13
  },
  {
   "issue": "26/124",
   "date": "2026-11-24",
   "mains": [
    1,
    20,
    26,
    28,
    35,
    41
   ],
   "extra": 36
  },
  {
   "issue": "26/123",
   "date": "2026-11-19",
   "mains": [
    12,
    18,
    32,
    45,
    47,
    49
   ],
   "extra": 41
  },
  {
   "issue": "26/122",
   "date": "2026-11-17",
   "mains": [
    4,
    7,
    18,
    30,
    42,
    45
   ],
   "extra": 36
  }
 ],
 "total_draws": 6100,
 "definitions": {
  "baseline": "統計同推介只用第五代攪珠機時代數據（2026-05-05 起）；1976 年至今全部 6,100 期只作參考。基準期樣本細，頻率偏差屬噪音，已如實披露。",
  "sets": "每期四組：A 均衡型（奇偶 3、總和適中、分區均衡）、B 遺漏型（平均遺漏達門檻、含遺漏首 8 號碼）、C 近熱型（近 50 期平均達門檻、含近熱首 10 號碼）、D 避熱門型（避開熱門組合特徵）；跨組每對重疊 ≤1、四組合共 ≥22 個不同號碼。生成方法：26/133 及之前用 v2 加權隨機（種子可重現）；26/134 起用 v3 純框架評分——全部組合逐一按框架細則計分，揀最高分嗰組（A 組獎勵接近中位嘅頻率/遺漏/熱度），冇隨機成分，同一數據永遠同一結果。評分只係組織選號，唔提高中獎機率。",
  "seven": "七字複式：六個角度評分（長期頻率、近期熱度、遺漏值、配對共現、特別號碼頻率、避熱門），再喺結構約束（奇偶 3:4 或 4:3、五區全覆蓋、和值 140–210 等）之內揀最高分嘅 7 個號碼，組成 7 注複式（紙上 HK$70）。",
  "review": "每期開獎後覆盤：逐組命中、累計命中對理論值（連標準誤同 z）、各組結構合規檢查、變體回測、數據完整性；變體改善要過多重測試修正門檻（試得越多變體，門檻越高，唔好將噪音當優化）；方向變更要證據達門檻加用戶批准，唔自行改版。"
 }
};
