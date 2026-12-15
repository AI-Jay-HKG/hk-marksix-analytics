window.SITE_DATA = {
 "site_title": "香港六合彩量化分析系統",
 "site_subtitle": "HK Mark Six Analytics",
 "updated_at": "2026-12-15 15:17 HKT",
 "framework_version": "marksix v2（第五代攪珠機基準）",
 "honesty": "六合彩每期獨立隨機開獎，頭獎機率 1/13,983,816。任何統計分析都唔可以提高中獎機率；本系統嘅價值係紀律、結構合規同量度覆盤，唔係預測優勢。所有金額均為紙上假設（每期 HK$110），唔係投注建議。",
 "pending": {
  "for_draw": "26/132",
  "draw_date": "2026-12-15",
  "sets": {
   "A_均衡型": [
    6,
    7,
    27,
    36,
    39,
    46
   ],
   "B_遺漏型": [
    7,
    14,
    16,
    23,
    37,
    41
   ],
   "C_近熱型": [
    4,
    9,
    23,
    28,
    32,
    42
   ],
   "D_避熱門型": [
    3,
    12,
    33,
    35,
    40,
    43
   ]
  },
  "note": "v2 第五代攪珠機基準推介，2026-12-13 用戶確認未買並採用。取代 v1.1 四組。",
  "seed_key": "26/132-gen5",
  "generation": "engine.make_sets(engine.gen5_rows(engine.load_all()), '26/132-gen5')  # 85 gen5 draws to 26/131; verified reproducible 2026-12-13"
 },
 "pending7": {
  "for_draw": "26/132",
  "draw_date": "2026-12-15",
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
  "note": "v2 第五代攪珠機基準推算，2026-12-13 用戶確認未買並採用。",
  "seed_key": "26/132",
  "generation": "engine7.pick7(engine.gen5_rows(engine.load_all()), '26/132')  # 85 gen5 draws to 26/131; verified reproducible 2026-12-13"
 },
 "history": [],
 "history7": [],
 "cumulative": {
  "draws_reviewed": 0,
  "sets_played": 0,
  "total_hits": 0,
  "expected_hits_per_set": 0.735,
  "prizes_won": 0,
  "assumed_stake_per_set_hkd": 10,
  "total_staked_hkd": 0,
  "total_returned_hkd": 0
 },
 "cumulative7": {
  "draws_reviewed": 0,
  "total_mains_contained": 0,
  "expected_per_draw": 0.857,
  "total_staked_hkd": 0,
  "total_returned_hkd": 0,
  "prizes_won": 0
 },
 "backtest_baseline": {
  "strategies": {
   "A_均衡型": 0.636,
   "B_遺漏型": 0.727,
   "C_近熱型": 0.764,
   "D_避熱門型": 0.782
  },
  "theory": 0.735,
  "window": "gen5 era expanding, draws 31-85 (55 draws)"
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
  }
 ],
 "gen5_stats": {
  "draws": 85,
  "expected_per_number": 10.41,
  "chi_square_df48": 56.7,
  "freq": [
   {
    "n": 1,
    "count": 10,
    "omission": 4,
    "last50": 6,
    "last30": 2,
    "special": 1
   },
   {
    "n": 2,
    "count": 12,
    "omission": 4,
    "last50": 7,
    "last30": 5,
    "special": 0
   },
   {
    "n": 3,
    "count": 8,
    "omission": 4,
    "last50": 6,
    "last30": 5,
    "special": 1
   },
   {
    "n": 4,
    "count": 14,
    "omission": 0,
    "last50": 9,
    "last30": 5,
    "special": 1
   },
   {
    "n": 5,
    "count": 13,
    "omission": 2,
    "last50": 5,
    "last30": 4,
    "special": 2
   },
   {
    "n": 6,
    "count": 6,
    "omission": 4,
    "last50": 2,
    "last30": 1,
    "special": 0
   },
   {
    "n": 7,
    "count": 21,
    "omission": 9,
    "last50": 9,
    "last30": 3,
    "special": 1
   },
   {
    "n": 8,
    "count": 10,
    "omission": 2,
    "last50": 8,
    "last30": 6,
    "special": 5
   },
   {
    "n": 9,
    "count": 14,
    "omission": 5,
    "last50": 11,
    "last30": 4,
    "special": 1
   },
   {
    "n": 10,
    "count": 10,
    "omission": 4,
    "last50": 4,
    "last30": 3,
    "special": 1
   },
   {
    "n": 11,
    "count": 16,
    "omission": 1,
    "last50": 12,
    "last30": 9,
    "special": 4
   },
   {
    "n": 12,
    "count": 11,
    "omission": 8,
    "last50": 5,
    "last30": 3,
    "special": 0
   },
   {
    "n": 13,
    "count": 7,
    "omission": 0,
    "last50": 5,
    "last30": 3,
    "special": 4
   },
   {
    "n": 14,
    "count": 11,
    "omission": 13,
    "last50": 5,
    "last30": 3,
    "special": 1
   },
   {
    "n": 15,
    "count": 9,
    "omission": 1,
    "last50": 4,
    "last30": 3,
    "special": 0
   },
   {
    "n": 16,
    "count": 9,
    "omission": 18,
    "last50": 4,
    "last30": 1,
    "special": 1
   },
   {
    "n": 17,
    "count": 12,
    "omission": 4,
    "last50": 8,
    "last30": 5,
    "special": 1
   },
   {
    "n": 18,
    "count": 14,
    "omission": 0,
    "last50": 9,
    "last30": 6,
    "special": 0
   },
   {
    "n": 19,
    "count": 10,
    "omission": 15,
    "last50": 5,
    "last30": 3,
    "special": 4
   },
   {
    "n": 20,
    "count": 12,
    "omission": 7,
    "last50": 4,
    "last30": 4,
    "special": 3
   },
   {
    "n": 21,
    "count": 10,
    "omission": 13,
    "last50": 5,
    "last30": 4,
    "special": 2
   },
   {
    "n": 22,
    "count": 6,
    "omission": 6,
    "last50": 4,
    "last30": 2,
    "special": 1
   },
   {
    "n": 23,
    "count": 8,
    "omission": 3,
    "last50": 6,
    "last30": 3,
    "special": 3
   },
   {
    "n": 24,
    "count": 7,
    "omission": 11,
    "last50": 7,
    "last30": 4,
    "special": 1
   },
   {
    "n": 25,
    "count": 12,
    "omission": 1,
    "last50": 8,
    "last30": 4,
    "special": 0
   },
   {
    "n": 26,
    "count": 12,
    "omission": 7,
    "last50": 5,
    "last30": 3,
    "special": 0
   },
   {
    "n": 27,
    "count": 8,
    "omission": 15,
    "last50": 4,
    "last30": 2,
    "special": 3
   },
   {
    "n": 28,
    "count": 13,
    "omission": 1,
    "last50": 9,
    "last30": 6,
    "special": 4
   },
   {
    "n": 29,
    "count": 12,
    "omission": 13,
    "last50": 9,
    "last30": 6,
    "special": 3
   },
   {
    "n": 30,
    "count": 10,
    "omission": 9,
    "last50": 6,
    "last30": 2,
    "special": 1
   },
   {
    "n": 31,
    "count": 17,
    "omission": 1,
    "last50": 11,
    "last30": 6,
    "special": 3
   },
   {
    "n": 32,
    "count": 10,
    "omission": 1,
    "last50": 5,
    "last30": 2,
    "special": 0
   },
   {
    "n": 33,
    "count": 9,
    "omission": 5,
    "last50": 7,
    "last30": 3,
    "special": 1
   },
   {
    "n": 34,
    "count": 15,
    "omission": 2,
    "last50": 7,
    "last30": 5,
    "special": 3
   },
   {
    "n": 35,
    "count": 12,
    "omission": 2,
    "last50": 9,
    "last30": 5,
    "special": 2
   },
   {
    "n": 36,
    "count": 6,
    "omission": 0,
    "last50": 4,
    "last30": 3,
    "special": 2
   },
   {
    "n": 37,
    "count": 9,
    "omission": 11,
    "last50": 4,
    "last30": 3,
    "special": 0
   },
   {
    "n": 38,
    "count": 5,
    "omission": 5,
    "last50": 3,
    "last30": 2,
    "special": 3
   },
   {
    "n": 39,
    "count": 5,
    "omission": 0,
    "last50": 3,
    "last30": 2,
    "special": 0
   },
   {
    "n": 40,
    "count": 12,
    "omission": 3,
    "last50": 7,
    "last30": 4,
    "special": 2
   },
   {
    "n": 41,
    "count": 12,
    "omission": 7,
    "last50": 5,
    "last30": 2,
    "special": 2
   },
   {
    "n": 42,
    "count": 9,
    "omission": 5,
    "last50": 6,
    "last30": 5,
    "special": 2
   },
   {
    "n": 43,
    "count": 10,
    "omission": 2,
    "last50": 6,
    "last30": 5,
    "special": 2
   },
   {
    "n": 44,
    "count": 6,
    "omission": 17,
    "last50": 4,
    "last30": 3,
    "special": 3
   },
   {
    "n": 45,
    "count": 10,
    "omission": 8,
    "last50": 7,
    "last30": 4,
    "special": 0
   },
   {
    "n": 46,
    "count": 6,
    "omission": 11,
    "last50": 3,
    "last30": 2,
    "special": 4
   },
   {
    "n": 47,
    "count": 18,
    "omission": 0,
    "last50": 9,
    "last30": 6,
    "special": 2
   },
   {
    "n": 48,
    "count": 7,
    "omission": 18,
    "last50": 6,
    "last30": 2,
    "special": 3
   },
   {
    "n": 49,
    "count": 5,
    "omission": 5,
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
    11,
    4
   ],
   [
    13,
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
    34,
    15
   ],
   [
    4,
    14
   ],
   [
    9,
    14
   ],
   [
    18,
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
    44,
    6
   ],
   [
    46,
    6
   ]
  ],
  "longest_omission": [
   [
    16,
    18
   ],
   [
    48,
    18
   ],
   [
    44,
    17
   ],
   [
    19,
    15
   ],
   [
    27,
    15
   ],
   [
    14,
    13
   ],
   [
    21,
    13
   ],
   [
    29,
    13
   ]
  ]
 },
 "gen5_from": "2026-05-05",
 "stats49": {
  "draws": 3408,
  "expected_per_number": 417.31,
  "chi_square_df48": 43.5,
  "freq": [
   {
    "n": 1,
    "count": 434,
    "omission": 4,
    "last50": 6,
    "last30": 2,
    "special": 66
   },
   {
    "n": 2,
    "count": 422,
    "omission": 4,
    "last50": 7,
    "last30": 5,
    "special": 78
   },
   {
    "n": 3,
    "count": 404,
    "omission": 4,
    "last50": 6,
    "last30": 5,
    "special": 64
   },
   {
    "n": 4,
    "count": 429,
    "omission": 0,
    "last50": 9,
    "last30": 5,
    "special": 74
   },
   {
    "n": 5,
    "count": 393,
    "omission": 2,
    "last50": 5,
    "last30": 4,
    "special": 72
   },
   {
    "n": 6,
    "count": 418,
    "omission": 4,
    "last50": 2,
    "last30": 1,
    "special": 78
   },
   {
    "n": 7,
    "count": 428,
    "omission": 9,
    "last50": 9,
    "last30": 3,
    "special": 84
   },
   {
    "n": 8,
    "count": 404,
    "omission": 2,
    "last50": 8,
    "last30": 6,
    "special": 85
   },
   {
    "n": 9,
    "count": 447,
    "omission": 5,
    "last50": 11,
    "last30": 4,
    "special": 51
   },
   {
    "n": 10,
    "count": 415,
    "omission": 4,
    "last50": 4,
    "last30": 3,
    "special": 84
   },
   {
    "n": 11,
    "count": 427,
    "omission": 1,
    "last50": 12,
    "last30": 9,
    "special": 69
   },
   {
    "n": 12,
    "count": 429,
    "omission": 8,
    "last50": 5,
    "last30": 3,
    "special": 70
   },
   {
    "n": 13,
    "count": 422,
    "omission": 0,
    "last50": 5,
    "last30": 3,
    "special": 89
   },
   {
    "n": 14,
    "count": 418,
    "omission": 13,
    "last50": 5,
    "last30": 3,
    "special": 79
   },
   {
    "n": 15,
    "count": 405,
    "omission": 1,
    "last50": 4,
    "last30": 3,
    "special": 70
   },
   {
    "n": 16,
    "count": 422,
    "omission": 18,
    "last50": 4,
    "last30": 1,
    "special": 48
   },
   {
    "n": 17,
    "count": 412,
    "omission": 4,
    "last50": 8,
    "last30": 5,
    "special": 69
   },
   {
    "n": 18,
    "count": 436,
    "omission": 0,
    "last50": 9,
    "last30": 6,
    "special": 61
   },
   {
    "n": 19,
    "count": 379,
    "omission": 15,
    "last50": 5,
    "last30": 3,
    "special": 72
   },
   {
    "n": 20,
    "count": 428,
    "omission": 7,
    "last50": 4,
    "last30": 4,
    "special": 72
   },
   {
    "n": 21,
    "count": 434,
    "omission": 13,
    "last50": 5,
    "last30": 4,
    "special": 61
   },
   {
    "n": 22,
    "count": 450,
    "omission": 6,
    "last50": 4,
    "last30": 2,
    "special": 60
   },
   {
    "n": 23,
    "count": 394,
    "omission": 3,
    "last50": 6,
    "last30": 3,
    "special": 65
   },
   {
    "n": 24,
    "count": 441,
    "omission": 11,
    "last50": 7,
    "last30": 4,
    "special": 78
   },
   {
    "n": 25,
    "count": 402,
    "omission": 1,
    "last50": 8,
    "last30": 4,
    "special": 57
   },
   {
    "n": 26,
    "count": 404,
    "omission": 7,
    "last50": 5,
    "last30": 3,
    "special": 64
   },
   {
    "n": 27,
    "count": 394,
    "omission": 15,
    "last50": 4,
    "last30": 2,
    "special": 78
   },
   {
    "n": 28,
    "count": 458,
    "omission": 1,
    "last50": 9,
    "last30": 6,
    "special": 53
   },
   {
    "n": 29,
    "count": 414,
    "omission": 13,
    "last50": 9,
    "last30": 6,
    "special": 70
   },
   {
    "n": 30,
    "count": 457,
    "omission": 9,
    "last50": 6,
    "last30": 2,
    "special": 70
   },
   {
    "n": 31,
    "count": 412,
    "omission": 1,
    "last50": 11,
    "last30": 6,
    "special": 62
   },
   {
    "n": 32,
    "count": 436,
    "omission": 1,
    "last50": 5,
    "last30": 2,
    "special": 56
   },
   {
    "n": 33,
    "count": 429,
    "omission": 5,
    "last50": 7,
    "last30": 3,
    "special": 67
   },
   {
    "n": 34,
    "count": 433,
    "omission": 2,
    "last50": 7,
    "last30": 5,
    "special": 75
   },
   {
    "n": 35,
    "count": 433,
    "omission": 2,
    "last50": 9,
    "last30": 5,
    "special": 72
   },
   {
    "n": 36,
    "count": 402,
    "omission": 0,
    "last50": 4,
    "last30": 3,
    "special": 72
   },
   {
    "n": 37,
    "count": 403,
    "omission": 11,
    "last50": 4,
    "last30": 3,
    "special": 71
   },
   {
    "n": 38,
    "count": 403,
    "omission": 5,
    "last50": 3,
    "last30": 2,
    "special": 79
   },
   {
    "n": 39,
    "count": 402,
    "omission": 0,
    "last50": 3,
    "last30": 2,
    "special": 63
   },
   {
    "n": 40,
    "count": 404,
    "omission": 3,
    "last50": 7,
    "last30": 4,
    "special": 74
   },
   {
    "n": 41,
    "count": 379,
    "omission": 7,
    "last50": 5,
    "last30": 2,
    "special": 74
   },
   {
    "n": 42,
    "count": 404,
    "omission": 5,
    "last50": 6,
    "last30": 5,
    "special": 78
   },
   {
    "n": 43,
    "count": 391,
    "omission": 2,
    "last50": 6,
    "last30": 5,
    "special": 69
   },
   {
    "n": 44,
    "count": 411,
    "omission": 17,
    "last50": 4,
    "last30": 3,
    "special": 71
   },
   {
    "n": 45,
    "count": 415,
    "omission": 8,
    "last50": 7,
    "last30": 4,
    "special": 69
   },
   {
    "n": 46,
    "count": 403,
    "omission": 11,
    "last50": 3,
    "last30": 2,
    "special": 72
   },
   {
    "n": 47,
    "count": 403,
    "omission": 0,
    "last50": 9,
    "last30": 6,
    "special": 70
   },
   {
    "n": 48,
    "count": 406,
    "omission": 18,
    "last50": 6,
    "last30": 2,
    "special": 61
   },
   {
    "n": 49,
    "count": 459,
    "omission": 5,
    "last50": 3,
    "last30": 2,
    "special": 62
   }
  ],
  "special_top": [
   [
    13,
    89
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
    447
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
    393
   ],
   [
    23,
    394
   ],
   [
    27,
    394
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
    18
   ],
   [
    48,
    18
   ],
   [
    44,
    17
   ],
   [
    19,
    15
   ],
   [
    27,
    15
   ],
   [
    14,
    13
   ],
   [
    21,
    13
   ],
   [
    29,
    13
   ]
  ]
 },
 "structure_gen5": {
  "draws": 85,
  "odd_dist": [
   0,
   5,
   15,
   28,
   28,
   8,
   1
  ],
  "big_dist": [
   2,
   12,
   17,
   21,
   24,
   9,
   0
  ],
  "sum_mean": 142.6,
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
    "count": 24
   },
   {
    "range": "171-200",
    "count": 15
   },
   {
    "range": "201-230",
    "count": 7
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
  "consec_rate": 51.8,
  "zone_avg": [
   1.39,
   1.31,
   1.15,
   1.18,
   0.98
  ],
  "all_le31": 13
 },
 "structure49": {
  "draws": 3408,
  "odd_dist": [
   33,
   268,
   800,
   1149,
   822,
   304,
   32
  ],
  "big_dist": [
   35,
   293,
   732,
   1153,
   873,
   283,
   39
  ],
  "sum_mean": 149.3,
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
    "count": 1167
   },
   {
    "range": "171-200",
    "count": 712
   },
   {
    "range": "201-230",
    "count": 179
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
  "gen5_chi2": 56.7,
  "gen5_p": 0.182,
  "hot_backtests": [
   {
    "lookback": 20,
    "draws": 65,
    "avg_hits": 0.938
   },
   {
    "lookback": 30,
    "draws": 55,
    "avg_hits": 0.691
   },
   {
    "lookback": 50,
    "draws": 35,
    "avg_hits": 0.8
   }
  ],
  "theory": 0.735
 },
 "era_history": {
  "pools": [
   {
    "pool": 36,
    "draws": 663
   },
   {
    "pool": 40,
    "draws": 409
   },
   {
    "pool": 42,
    "draws": 205
   },
   {
    "pool": 45,
    "draws": 604
   },
   {
    "pool": 47,
    "draws": 757
   },
   {
    "pool": 49,
    "draws": 3460
   }
  ],
  "chi_square_df48": 67.1,
  "p_value": 0.036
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
    "omission": 0,
    "special": 1,
    "score": 0.174
   },
   {
    "n": 7,
    "freq": 21,
    "last50": 9,
    "omission": 9,
    "special": 1,
    "score": 0.514
   },
   {
    "n": 11,
    "freq": 16,
    "last50": 12,
    "omission": 1,
    "special": 4,
    "score": 1.012
   },
   {
    "n": 28,
    "freq": 13,
    "last50": 9,
    "omission": 1,
    "special": 4,
    "score": 0.306
   },
   {
    "n": 35,
    "freq": 12,
    "last50": 9,
    "omission": 2,
    "special": 2,
    "score": 0.227
   },
   {
    "n": 42,
    "freq": 9,
    "last50": 6,
    "omission": 5,
    "special": 2,
    "score": 0.05
   },
   {
    "n": 47,
    "freq": 18,
    "last50": 9,
    "omission": 0,
    "special": 2,
    "score": 0.625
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
  "expected": 0.857
 },
 "recent20": [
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
  },
  {
   "issue": "26/113",
   "date": "2026-10-22",
   "mains": [
    4,
    11,
    12,
    16,
    38,
    48
   ],
   "extra": 5
  },
  {
   "issue": "26/112",
   "date": "2026-10-20",
   "mains": [
    2,
    5,
    7,
    8,
    21,
    29
   ],
   "extra": 31
  }
 ],
 "latest_draws": [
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
  }
 ],
 "total_draws": 6098,
 "definitions": {
  "baseline": "統計同推介只用第五代攪珠機時代數據（2026-05-05 起）；1976 年至今全部 6,098 期只作參考。基準期樣本細，頻率偏差屬噪音，已如實披露。",
  "sets": "每期四組：A 均衡型（奇偶 3、總和適中、分區均衡）、B 遺漏型（平均遺漏達門檻、含遺漏首 8 號碼）、C 近熱型（近 50 期平均達門檻、含近熱首 10 號碼）、D 避熱門型（避開熱門組合特徵）；跨組每對重疊 ≤1、四組合共 ≥22 個不同號碼。",
  "seven": "七字複式：多角度評分（長期頻率、近期熱度、遺漏值、配對共現、結構、避熱門）揀 7 個號碼組成 7 注複式（紙上 HK$70）。",
  "review": "每期開獎後覆盤：逐組命中、累計命中對理論值（連標準誤同 z）、各組結構合規檢查、變體回測、數據完整性；方向變更要證據達門檻加用戶批准，唔自行改版。"
 }
};
