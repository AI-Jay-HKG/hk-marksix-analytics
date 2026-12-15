(function () {
  var D = window.SITE_DATA || {};
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var RED_BALLS = [1,2,7,8,12,13,18,19,23,24,29,30,34,35,40,45,46];
  var BLUE_BALLS = [3,4,9,10,14,15,20,25,26,31,36,37,41,42,47,48];
  function ballColor(n) {
    if (RED_BALLS.indexOf(n) >= 0) return "red";
    if (BLUE_BALLS.indexOf(n) >= 0) return "blue";
    return "green";
  }
  function balls(nums, extra) {
    var h = '<div class="balls">' + (nums || []).map(function (n) {
      return '<span class="ball ' + ballColor(n) + '">' + n + "</span>";
    }).join("");
    if (extra != null) h += '<span class="ball extra ' + ballColor(extra) + '">' + extra + "</span>";
    return h + "</div>";
  }

  document.getElementById("site-title").textContent = D.site_title || "香港六合彩量化分析系統";
  document.getElementById("site-subtitle").textContent = D.site_subtitle || "HK Mark Six Analytics";
  document.getElementById("framework-badge").textContent = "框架 " + (D.framework_version || "");
  document.getElementById("updated-at").textContent = "數據更新：" + (D.updated_at || "");

  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.classList.remove("active"); });
      t.classList.add("active");
      document.querySelectorAll(".panel").forEach(function (p) { p.classList.remove("active"); });
      document.getElementById("tab-" + t.dataset.tab).classList.add("active");
    });
  });

  document.getElementById("honesty-card").innerHTML = "<h2>先講清楚</h2><p>" + esc(D.honesty) + "</p>";

  var p = D.pending || {};
  var p7 = D.pending7 || {};
  var sets = p.sets || {};
  var setNames = Object.keys(sets);
  var picksHtml = "<p class='muted'><span class='dot red'></span>紅波 <span class='dot blue'></span>藍波 <span class='dot green'></span>綠波（金圈為特別號碼）</p>" + setNames.map(function (k) {
    return '<p class="set-name">' + esc(k) + "</p>" + balls(sets[k]);
  }).join("");
  if (p7.numbers) picksHtml += '<p class="set-name">七字複式（7 注）</p>' + balls(p7.numbers);

  document.getElementById("next-card").innerHTML =
    "<h2>下一期推介</h2><p><strong>第 " + esc(p.for_draw || "—") + " 期 · " + esc(p.draw_date || "") + "</strong></p>" +
    picksHtml + '<p class="muted">紙上假設每期 HK$110（四組 HK$40 + 七字複式 HK$70）。開獎後覆盤會更新。</p>';

  var c = D.cumulative || {}, c7 = D.cumulative7 || {};
  var cumHtml = "<h2>累計表現（紙上）</h2>";
  if (!c.draws_reviewed) {
    cumHtml += '<p class="empty">v2 試行未開始：已覆盤期數 0。第一期覆盤喺 26/132 開獎後。</p>';
  } else {
    cumHtml += '<div class="big-stats">' +
      '<div class="stat"><div class="v">' + c.draws_reviewed + '</div><div class="k">已覆盤期數</div></div>' +
      '<div class="stat"><div class="v">' + c.total_hits + '</div><div class="k">四組總命中</div></div>' +
      '<div class="stat"><div class="v">' + (c.prizes_won || 0) + '</div><div class="k">中獎次數</div></div>' +
      '<div class="stat"><div class="v">' + (c7.total_mains_contained || 0) + '</div><div class="k">七字包含正選總數</div></div></div>' +
      '<p class="muted">理論期望：每組每期 ' + (c.expected_hits_per_set || 0.735) + ' 個命中；七字每期 ' + (c7.expected_per_draw || 0.857) + ' 個。紙上投注 HK$' + (c.total_staked_hkd || 0) + '，回報 HK$' + (c.total_returned_hkd || 0) + '。</p>';
  }
  document.getElementById("cumulative-card").innerHTML = cumHtml;

  document.getElementById("latest-card").innerHTML = "<h2>最近開獎</h2>" +
    (D.latest_draws || []).map(function (d) {
      return "<p><strong>" + esc(d.issue) + "</strong> · " + esc(d.date) + "</p>" + balls(d.mains, d.extra);
    }).join("");

  document.getElementById("picks-content").innerHTML =
    '<div class="card"><h2>第 ' + esc(p.for_draw || "—") + " 期推介（" + esc(p.draw_date || "") + "）</h2>" +
    picksHtml +
    '<p class="muted">產生方式可重現：四組種子 <code>' + esc(p.seed_key || "") + '</code>，七字種子 <code>' + esc(p7.seed_key || "") + '</code>，基準為第五代攪珠機時代數據。</p></div>';

  var st = D.gen5_stats || {};
  function pairList(list) {
    return (list || []).map(function (x) { return x[0] + "（" + x[1] + "）"; }).join("、");
  }
  var freqRows = (st.freq || []).map(function (f) {
    return "<tr><td><span class='dot " + ballColor(f.n) + "'></span>" + f.n + "</td><td class='num'>" + f.count + "</td><td class='num'>" + f.omission + "</td><td class='num'>" + f.last50 + "</td></tr>";
  }).join("");
  document.getElementById("stats-content").innerHTML =
    '<div class="card"><h2>第五代攪珠機時代統計（' + esc(D.gen5_from) + " 起）</h2>" +
    "<p>基準期數 <strong>" + st.draws + "</strong> 期；每個號碼期望出現 " + st.expected_per_number +
    " 次；卡方檢定 χ² = " + st.chi_square_df48 + "（df=48），與隨機一致——偏差屬小樣本噪音。</p>" +
    "<p>最熱：" + pairList(st.hottest) + "<br>最冷：" + pairList(st.coldest) + "<br>最長遺漏：" + pairList(st.longest_omission) + "</p>" +
    "<table><tr><th>號碼</th><th class='num'>出現次數</th><th class='num'>遺漏期數</th><th class='num'>近 50 期</th></tr>" + freqRows + "</table>" +
    '<p class="muted">全歷史共 ' + D.total_draws + " 期（1976 年至今）只作參考，唔入統計基準。</p></div>";

  var hist = D.history || [];
  document.getElementById("review-content").innerHTML = hist.length
    ? hist.slice().reverse().map(function (h) {
        return '<div class="card"><h2>第 ' + esc(h.draw || h.for_draw || "") + " 期覆盤</h2>" +
          (h.winning ? "<p>開獎：</p>" + balls(h.winning.mains || h.winning, h.winning.extra) : "") +
          "<p>" + esc(h.summary || h.note || "") + "</p>" +
          (h.structural ? '<p class="muted">' + esc(h.structural) + "</p>" : "") + "</div>";
      }).join("")
    : '<div class="card"><p class="empty">未有覆盤紀錄。26/132 開獎後第一期覆盤會喺度出現。</p></div>';

  var def = D.definitions || {};
  var bb = D.backtest_baseline || {};
  var bbRows = bb.strategies ? Object.keys(bb.strategies).map(function (k) {
    return "<tr><td>" + esc(k) + "</td><td class='num'>" + bb.strategies[k] + "</td></tr>";
  }).join("") : "";
  document.getElementById("framework-content").innerHTML =
    '<div class="card"><h2>框架說明（' + esc(D.framework_version || "") + "）</h2>" +
    "<h3>統計基準</h3><p>" + esc(def.baseline || "") + "</p>" +
    "<h3>四組策略</h3><p>" + esc(def.sets || "") + "</p>" +
    "<h3>七字複式</h3><p>" + esc(def.seven || "") + "</p>" +
    "<h3>覆盤管治</h3><p>" + esc(def.review || "") + "</p>" +
    "<h3>回測基準（基準期擴展窗）</h3><table><tr><th>策略</th><th class='num'>平均命中</th></tr>" + bbRows +
    "<tr><td>理論值</td><td class='num'>" + (bb.theory || 0.735) + "</td></tr></table>" +
    '<p class="muted">' + esc(bb.window || "") + "。回測顯示冇任何策略可靠地贏過隨機。</p>" +
    "<h3>版本紀錄</h3>" + (D.version_history || []).map(function (v) {
      return "<p><strong>" + esc(v.version) + "</strong>（" + esc(v.date) + "）：" + esc(v.change) + "</p>";
    }).join("") + "</div>";
})();
