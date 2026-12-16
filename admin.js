/* Alioth Control — standalone owner console */
(function () {
  "use strict";

  var API_KEY = "fp.apiBase";
  var API_BASE = "https://fluentpath-api.onrender.com";
  var state = {
    apiBase: "", csrf: "", email: "", admin: false, data: null,
    tab: "overview", range: Number(localStorage.getItem("fp.admin.range") || 14),
    theme: localStorage.getItem("fp.admin.theme") || "light",
    auto: localStorage.getItem("fp.admin.auto") !== "0",
    visitFilter: "all", uniqueFilter: "all", peopleFilter: "all", peopleSort: "newest",
    search: {}, updatedAt: 0, online: false, drawerEmail: null
  };
  if ([7, 14, 30, 90].indexOf(state.range) < 0) state.range = 14;
  var TITLES = {
    overview: ["Overview", "Overview", "Your product at a glance"],
    visitors: ["Audience", "Visitors", "Who opens the app and how"],
    people: ["Audience", "People", "Accounts, roles and progress"],
    sessions: ["Audience", "Sessions", "Who is signed in right now"],
    learning: ["Learning", "Results", "Bands, skills and practice"],
    system: ["System", "Server & API", "Health, endpoints and exports"],
    settings: ["System", "Settings", "Configuration and privacy"]
  };
  var SKILLS = ["Listening", "Reading", "Writing", "Speaking"];
  var DEVICE_COLORS = { Mobile: "#ff4d4d", Desktop: "#a855f7", Tablet: "#f59e0b" };

  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function num(v) { return Number(v || 0).toLocaleString("en-US"); }
  function pct(v) { return Math.max(0, Math.min(100, Number(v) || 0)); }
  function storedBase() { return (localStorage.getItem(API_KEY) || "").trim().replace(/\/+$/, ""); }
  function resolveBase() {
    if (isLocalHost()) return location.origin;
    var b = storedBase();
    if (b) return b;
    if (/\.github\.io$/i.test(location.hostname)) return API_BASE;
    if (/^https?:$/.test(location.protocol)) return location.origin;
    return "";
  }
  function api(path, opts) {
    if (!state.apiBase) return Promise.reject(new Error("Set the API server URL first."));
    opts = opts || {};
    opts.credentials = "include";
    opts.headers = Object.assign({}, opts.headers || {});
    return fetch(state.apiBase + path, opts);
  }
  function readJson(r) {
    return r.json().catch(function () { return {}; }).then(function (x) {
      if (!r.ok) throw new Error(x.error || ("Request failed (" + r.status + ")"));
      return x;
    });
  }
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }
  function timeAgo(ts) {
    if (!ts) return "never";
    var s = Math.max(1, Math.floor((Date.now() - new Date(ts).getTime()) / 1000));
    if (s < 60) return s + "s ago";
    if (s < 3600) return Math.floor(s / 60) + "m ago";
    if (s < 86400) return Math.floor(s / 3600) + "h ago";
    return Math.floor(s / 86400) + "d ago";
  }
  function shortAgo(ts) { return timeAgo(ts).replace(" ago", ""); }
  function liveOnline(d) {
    var cut = Date.now() - 30 * 60 * 1000;
    var keys = {}, emails = {};
    ((d && d.recentVisits) || []).forEach(function (v) {
      var t = new Date(v.ts).getTime();
      if (isNaN(t) || t < cut) return;
      keys[String(v.ip || "") + "|" + String(v.ua || "")] = 1;
      if (v.email) emails[v.email] = 1;
    });
    var list = Object.keys(emails);
    return {
      visitors: Math.max(Number(((d && d.online) || {}).visitors) || 0, Object.keys(keys).length),
      accounts: list,
      minutes: 30
    };
  }
  function device(ua) {
    ua = String(ua || "");
    if (/iphone|ipad|ipod/i.test(ua)) return "iPhone / iPad";
    if (/android/i.test(ua)) return "Android";
    if (/windows/i.test(ua)) return "Windows";
    if (/macintosh|mac os/i.test(ua)) return "Mac";
    if (/linux/i.test(ua)) return "Linux";
    return "Browser";
  }
  function hostOf(ref) {
    try { return ref ? new URL(ref).hostname : ""; } catch (e) { return ""; }
  }
  function dateShort(v) {
    if (!v) return "—";
    var d = new Date(v);
    if (isNaN(d.getTime())) return String(v).slice(0, 10);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }
  function dayLabel(day) { return String(day || "").slice(8) + "/" + String(day || "").slice(5, 7); }
  function pill(role) {
    var map = { owner: ["owner", "Owner"], admin: ["admin", "Admin"], learner: ["learner", "Learner"] };
    var x = map[role] || map.learner;
    return '<span class="pill ' + x[0] + '">' + x[1] + "</span>";
  }
  function empty(msg) { return '<div class="empty">' + esc(msg) + "</div>"; }
  function deltaBadge(v) {
    if (v == null) return "";
    if (!v) return '<span class="delta flat">0%</span>';
    return '<span class="delta ' + (v > 0 ? "up" : "down") + '">' + (v > 0 ? "↑" : "↓") + " " + Math.abs(v) + "%</span>";
  }
  function uptime(sec) {
    sec = Number(sec) || 0;
    var d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60);
    if (d) return d + "d " + h + "h";
    if (h) return h + "h " + m + "m";
    return m + "m";
  }
  function applyTheme() {
    document.body.classList.toggle("dark", state.theme === "dark");
    $("themeBtn").textContent = state.theme === "dark" ? "◑" : "◐";
  }

  /* ---------- boot / gate ---------- */
  function init() {
    state.apiBase = resolveBase();
    $("apiBaseInput").value = storedBase();
    applyTheme();
    syncRange();
    if (!state.apiBase) { showGate("Set the API server URL to connect this console."); return; }
    api("/api/session").then(readJson).then(function (x) {
      if (x.authenticated && x.user && x.user.admin) {
        state.csrf = x.csrf; state.email = x.user.email; state.admin = true; enter();
      } else if (x.authenticated) {
        showGate("Signed in as " + x.user.email + " — this account is not an admin.");
      } else {
        showGate();
      }
    }).catch(function (e) { showGate(e.message || "Could not reach the server."); });
  }
  function isLocalHost() { return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname); }
  function localShortcutAvailable() {
    return isLocalHost();
  }
  function showGate(err) {
    closeDrawer();
    $("gate").hidden = false;
    $("app").hidden = true;
    $("gateError").hidden = !err;
    if (err) $("gateError").textContent = err;
    var canLocal = localShortcutAvailable();
    $("gateLocal").hidden = !canLocal;
    $("gateOr").hidden = !canLocal;
    var emailField = document.querySelector('#gateForm input[name="email"]');
    if (emailField && !emailField.value && state.apiBase === API_BASE) emailField.value = "selvaro.co@gmail.com";
  }
  function enter() {
    $("gate").hidden = true;
    $("app").hidden = false;
    $("ownerEmail").textContent = state.email;
    $("ownerAvatar").innerHTML = '<img src="assets/alioth-logo.png" alt="">';
    var wsAvatar = document.querySelector(".workspace .ws-avatar");
    if (wsAvatar) wsAvatar.innerHTML = '<img src="assets/alioth-logo.png" alt="">';
    $("ownerRole").textContent = state.email.indexOf("local-owner") === 0 ? "Local owner" : "Owner / Admin";
    load();
  }
  function syncRange() {
    document.querySelectorAll("#rangeSeg [data-range]").forEach(function (b) {
      b.classList.toggle("active", Number(b.dataset.range) === state.range);
    });
  }

  /* ---------- data ---------- */
  function load(silent) {
    if (!silent) $("content").innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
    return api("/api/admin/overview?days=" + state.range).then(readJson).then(function (d) {
      state.data = d;
      state.updatedAt = Date.now();
      state.online = true;
      setLive(true);
      render();
    }).catch(function (e) {
      state.online = false;
      setLive(false);
      if (/Owner access|403/i.test(e.message)) { showGate("Owner access only."); return; }
      if (!silent) $("content").innerHTML = empty(e.message || "Could not load the dashboard.");
    });
  }
  function setLive(on) {
    var b = $("liveBadge");
    if (!b) return;
    b.classList.toggle("offline", !on);
    $("liveText").textContent = on ? "Live" : "Offline";
  }
  function setRole(email, makeAdmin, btn) {
    btn.disabled = true;
    api("/api/admin/role", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-CSRF-Token": state.csrf },
      body: JSON.stringify({ email: email, admin: makeAdmin })
    }).then(readJson).then(function () {
      toast(makeAdmin ? "Admin access granted." : "Admin access removed.");
      return load(true).then(function () { if (!$("drawer").hidden && state.drawerEmail === email) openUser(email); });
    }).catch(function (e) { toast(e.message || "Could not update access."); btn.disabled = false; });
  }
  function signOut() {
    api("/api/logout", { method: "POST", headers: { "X-CSRF-Token": state.csrf } })
      .catch(function () {}).finally(function () {
        state.csrf = ""; state.email = ""; state.data = null; state.admin = false;
        showGate();
      });
  }
  function exportCsv(type) {
    api("/api/admin/export?type=" + type + "&days=" + state.range).then(function (r) {
      if (!r.ok) throw new Error("Export failed (" + r.status + ")");
      return r.blob();
    }).then(function (blob) {
      var names = { users: "fluentpath-users.csv", attempts: "fluentpath-attempts.csv" };
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = names[type] || ("fluentpath-visits-" + state.range + "d.csv");
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      toast("CSV downloaded.");
    }).catch(function (e) { toast(e.message || "Export failed."); });
  }
  function testConnection(btn) {
    var started = Date.now();
    if (btn) btn.disabled = true;
    fetch(state.apiBase + "/api/health").then(function (r) { return r.json().then(function (x) { return { ok: r.ok, x: x }; }); })
      .then(function (res) {
        toast(res.ok ? "Connected · " + (Date.now() - started) + " ms" : "Server answered with an error.");
      })
      .catch(function () { toast("Could not reach the API server."); })
      .finally(function () { if (btn) btn.disabled = false; });
  }

  /* ---------- render ---------- */
  function render() {
    var t = TITLES[state.tab] || TITLES.overview;
    var sp = $("sourcePill");
    if (sp) {
      var source = "This server";
      try {
        var host = new URL(state.apiBase).hostname;
        source = /^(127\.0\.0\.1|localhost|\[::1\])$/.test(host) ? "Local data"
          : state.apiBase === API_BASE ? "Alioth Cloud · live" : host;
      } catch (e) {}
      sp.textContent = source;
      sp.title = "Data source: " + (state.apiBase || "this site");
    }
    $("pageKicker").textContent = t[0];
    $("pageTitle").textContent = t[1];
    var showRange = ["overview", "visitors", "learning"].indexOf(state.tab) >= 0;
    $("rangeSeg").style.display = showRange ? "" : "none";
    $("exportVisits").style.display = showRange ? "" : "none";
    var d = state.data || {};
    var html = state.tab === "visitors" ? visitorsView(d)
      : state.tab === "people" ? peopleView(d)
      : state.tab === "sessions" ? sessionsView(d)
      : state.tab === "learning" ? learningView(d)
      : state.tab === "system" ? systemView(d)
      : state.tab === "settings" ? settingsView(d)
      : overviewView(d);
    $("content").innerHTML = html;
    updateFoot();
  }
  function updateFoot() {
    if (!state.updatedAt) { $("footNote").textContent = ""; return; }
    var d = state.data || {};
    $("footNote").textContent = "Updated " + shortAgo(new Date(state.updatedAt).toISOString()) + " ago · your time " +
      new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) +
      " · visits kept " + (d.retentionDays || 180) + " days · bots excluded from visitor counts";
  }

  function sparkline(values, color) {
    if (!values || values.length < 2) return "";
    var max = Math.max.apply(null, values.concat([1]));
    var pts = values.map(function (v, i) {
      return (i / (values.length - 1) * 100).toFixed(1) + "," + (24 - (v / max) * 22).toFixed(1);
    }).join(" ");
    return '<svg class="spark" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + pts +
      '" fill="none" stroke="' + color + '" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
  }
  function kpi(o) {
    return '<article class="kpi" data-tone="' + o.tone + '"><div class="kpi-head"><span class="kpi-ico">' + o.icon +
      '</span><span class="kpi-label">' + esc(o.label) + "</span></div><b>" + esc(o.value) + "</b>" +
      '<div class="kpi-foot"><small>' + esc(o.sub) + "</small>" + (o.delta != null ? deltaBadge(o.delta) : "") + "</div>" +
      (o.spark || "") + "</article>";
  }

  /* ---------- overview ---------- */
  function overviewView(d) {
    var t = d.totals || {}, cmp = d.compare || {}, delta = cmp.delta || {};
    var au = d.activeUsers || {}, online = liveOnline(d);
    var daily = d.daily || [];
    var visitsSeries = daily.map(function (x) { return x.visits; });
    var visSeries = daily.map(function (x) { return x.visitors; });
    var attSeries = daily.map(function (x) { return x.practice || 0; });
    var kpis = [
      kpi({ label: "Visits", value: num(t.rangeVisits), sub: "last " + (d.rangeDays || 14) + " days", icon: "▦", tone: "coral", delta: delta.visits, spark: sparkline(visitsSeries, "#ff4d4d") }),
      kpi({ label: "Visitors", value: num(t.rangeVisitors), sub: "unique people", icon: "◎", tone: "purple", delta: delta.visitors, spark: sparkline(visSeries, "#a855f7") }),
      kpi({ label: "New accounts", value: num(t.rangeSignups), sub: num(t.users) + " total", icon: "👤", tone: "green", delta: delta.signups }),
      kpi({ label: "Practice attempts", value: num(t.attempts), sub: t.avgBand ? "avg band " + t.avgBand : "no bands yet", icon: "✎", tone: "amber", delta: delta.attempts, spark: sparkline(attSeries, "#d97706") }),
      kpi({ label: "Signed-in accounts", value: num(t.activeSessions), sub: num(au.week) + " active in 7 days", icon: "↻", tone: "blue" }),
      kpi({ label: "Online now", value: num(online.visitors), sub: "last 30 min" + (online.accounts.length ? " · " + online.accounts[0] : ""), icon: "◉", tone: "slate" })
    ].join("");
    return heroCard(d)
      + '<div class="kpi-grid">' + kpis + "</div>"
      + trafficCard(d)
      + '<div class="grid-2">' + insightsCard(d) + devicesCard(d) + "</div>"
      + '<div class="grid-2">' + hoursCard(d) + learningSnapshot(d) + "</div>"
      + '<div class="grid-2">' + topMocksCard(d) + activityCard(d) + "</div>";
  }

  function nyDays() {
    var now = new Date(), y = now.getFullYear(), t = new Date(y, 11, 31, 23, 59, 59);
    if (now.getTime() > t.getTime()) t = new Date(y + 1, 11, 31, 23, 59, 59);
    return Math.max(0, Math.ceil((t.getTime() - now.getTime()) / 86400000));
  }
  function heroCard(d) {
    var t = d.totals || {}, hour = new Date().getHours();
    var greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    var owner = String(state.email || "owner").split("@")[0];
    var accounts = t.users || 0;
    var coverage = accounts ? Math.round((d.funnel ? d.funnel.practiced : 0) / accounts * 100) : 0;
    var isNyMonth = new Date().getMonth() === 11;
    var heroCls = isNyMonth ? "hero ny-edition" : "hero";
    return '<section class="' + heroCls + '"><div class="hero-copy"><span class="eyebrow">' + (isNyMonth ? "✦ OWNER CONSOLE · NEW YEAR EDITION ✦" : "OWNER CONSOLE · NEW YEAR EDITION") + '</span>'
      + "<h2>" + greet + ", " + esc(owner) + "</h2>"
      + "<p>" + num(t.rangeVisits) + " page views from " + num(t.rangeVisitors) + " people in the last " + (d.rangeDays || 14) +
      " days. " + num(accounts) + " accounts, " + num(t.attempts) + " practice attempts, average band " + esc(t.avgBand || "—") + ".</p>"
      + '<div class="hero-actions"><button class="btn primary sm" data-action="go" data-tab="learning">Learning report</button>'
      + '<button class="btn outline sm" data-action="go" data-tab="visitors">Audience</button></div></div>'
      + '<div class="hero-stats">'
      + '<div class="hero-stat"><span>Practice coverage</span><b>' + coverage + '%</b></div>'
      + '<div class="hero-stat"><span>Online now</span><b>' + num(liveOnline(d).visitors) + "</b></div>"
      + '<div class="hero-stat"><span>Signed-in accounts</span><b>' + num((d.totals || {}).activeSessions) + "</b></div>"
      + '<div class="hero-stat"><span>New Year</span><b>' + nyDays() + "d ✦</b></div>"
      + "</div></section>";
  }

  function trafficCard(d) {
    var daily = d.daily || [], prev = ((d.compare || {}).daily) || [];
    var max = Math.max.apply(null, daily.map(function (x) { return x.visits; })
      .concat(prev.map(function (x) { return x.visits; })).concat([1]));
    var dense = daily.length > 31;
    var step = daily.length > 60 ? 10 : daily.length > 20 ? 3 : 1;
    var bars = daily.map(function (x, i) {
      var h = Math.max(2, Math.round((x.visits || 0) / max * 100));
      var ph = prev[i] ? Math.max(1, Math.round(prev[i].visits / max * 100)) : 0;
      var showDay = i % step === 0 || i === daily.length - 1;
      var mark = x.signups ? '<em class="mark"></em>' : "";
      return '<div class="chart-col"><span class="chart-tip"><b>' + esc(x.day) + "</b>" + x.visits + " visits · " +
        x.visitors + " visitors · " + x.signups + " sign-ups · " + (x.practice || 0) + " attempts" +
        (prev[i] ? "<br>previous: " + prev[i].visits + " visits" : "") + "</span>"
        + '<div class="bar-wrap"><i class="prev" style="height:' + ph + '%"></i><i class="bar" style="height:' + h + '%">' + mark + "</i></div>"
        + '<span class="day">' + (showDay ? dayLabel(x.day) : "") + "</span></div>";
    }).join("");
    var t = d.totals || {}, today = d.today || {};
    return '<section class="card"><div class="card-head"><div><h2>Traffic · last ' + (d.rangeDays || 14) + ' days</h2><p>Page loads and unique visitors per day · hover a bar for details</p></div><div class="card-tools"><span class="pill green">' + num(t.rangeVisits) + ' visits</span><span class="pill">' + num(t.rangeVisitors) + ' visitors</span>' + deltaBadge(((d.compare || {}).delta || {}).visits) + '</div></div>'
      + '<div class="chart-wrap"><div class="chart' + (dense ? " dense" : "") + '">' + bars + "</div></div>"
      + '<div class="chart-legend"><span><i></i>this period</span><span><i class="prev"></i>previous period</span><span><i class="p"></i>sign-up on that day</span></div>'
      + '<div class="chart-foot"><span>Today: <b>' + num(today.visits) + "</b> visits · <b>" + num(today.visitors) + "</b> visitors</span><span>Avg per visitor: <b>" + esc(t.avgVisitsPerVisitor) + "</b></span><span>Returning: <b>" + num(t.returningVisitors) + "</b></span><span>Bots hidden: <b>" + num(t.botsInRange) + "</b></span></div></section>";
  }

  function insightsCard(d) {
    var list = d.insights || [];
    var icons = { good: "✓", warn: "!", info: "i" };
    return '<section class="card"><div class="card-head"><div><h2>Insights</h2><p>What changed and what needs attention</p></div><span class="pill">' + list.length + "</span></div>"
      + (list.map(function (x) {
        return '<div class="insight ' + esc(x.tone) + '"><span class="insight-ico">' + (icons[x.tone] || "i") + '</span><div class="insight-main"><b>' + esc(x.title) + "</b><small>" + esc(x.text) + "</small></div></div>";
      }).join("") || empty("Nothing to report yet.")) + "</section>";
  }

  function devicesCard(d) {
    var types = d.deviceTypes || [], list = d.devices || [];
    var total = types.reduce(function (a, x) { return a + x.visits; }, 0);
    var acc = 0, parts = [];
    types.forEach(function (x) {
      var start = acc / (total || 1) * 100; acc += x.visits;
      var end = acc / (total || 1) * 100;
      parts.push((DEVICE_COLORS[x.type] || "#94a3b8") + " " + start.toFixed(1) + "% " + end.toFixed(1) + "%");
    });
    var gradient = total ? "conic-gradient(" + parts.join(",") + ")" : "rgba(148,163,184,.15)";
    var legend = types.map(function (x) {
      return "<div><i style=\"background:" + (DEVICE_COLORS[x.type] || "#94a3b8") + "\"></i>" + esc(x.type) + "<b>" + x.visits + "</b></div>";
    }).join("") || "<div>No visits yet</div>";
    return '<section class="card"><div class="card-head"><div><h2>Devices</h2><p>What people browse with</p></div><span class="pill">' + num(total) + " visits</span></div>"
      + '<div class="donut-row"><div class="donut" style="background:' + gradient + '"><div class="donut-center"><b>' + num(total) + "</b><small>visits</small></div></div><div class=\"donut-legend\">" + legend + "</div></div>"
      + '<div style="margin-top:10px">' + (list.map(function (x) {
        return '<div class="row"><div class="row-main"><b>' + esc(x.os) + '</b></div><span class="row-count">' + x.visits + "</span></div>";
      }).join("") || "") + "</div></section>";
  }

  function hoursCard(d) {
    var hours = d.hours || [];
    var max = Math.max.apply(null, hours.concat([1]));
    var cells = hours.map(function (n, h) {
      var a = n ? (0.14 + 0.78 * n / max).toFixed(2) : "0.05";
      return '<span title="' + String(h).padStart(2, "0") + ":00 · " + n + ' visits" style="background:rgba(255,77,77,' + a + ')"></span>';
    }).join("");
    var peak = d.peakHour;
    return '<section class="card"><div class="card-head"><div><h2>Busy hours</h2><p>When people open the app</p></div><span class="pill">' + (hours[peak] ? "peak " + String(peak).padStart(2, "0") + ":00" : "no data") + "</span></div>"
      + '<div class="heat">' + cells + "</div>"
      + '<div class="heat-labels"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>'
      + '<div class="heat-legend"><span>less</span><i style="background:rgba(255,77,77,.08)"></i><i style="background:rgba(255,77,77,.35)"></i><i style="background:rgba(255,77,77,.6)"></i><i style="background:rgba(255,77,77,.9)"></i><span>more</span></div></section>';
  }

  function learningSnapshot(d) {
    var l = d.learning || {};
    var skills = l.skills || [];
    var bands = l.bands || [];
    var topBand = bands.slice().sort(function (a, b) { return b.count - a.count; })[0];
    return '<section class="card"><div class="card-head"><div><h2>Learning snapshot</h2><p>Where practice happens</p></div><button class="btn ghost sm" data-action="go" data-tab="learning">Details →</button></div>'
      + (skills.map(function (s) {
        return '<div class="skill-row"><span class="name">' + esc(s.name) + '</span><span class="count">' + s.count + " attempts</span>" + (s.avgBand ? '<span class="band">' + esc(s.avgBand) + "</span>" : "") + "</div>";
      }).join("") || empty("No practice recorded yet."))
      + '<div class="goal"><div class="goal-top"><span>Most common band</span><b>' + (topBand && topBand.count ? topBand.band : "—") + "</b></div>"
      + '<div class="goal-track"><i style="width:' + pct(topBand ? topBand.count / Math.max(1, bands.reduce(function (a, x) { return a + x.count; }, 0)) * 100 : 0) + '%"></i></div></div></section>';
  }

  function topMocksCard(d) {
    var list = ((d.learning || {}).topMocks) || [];
    var max = Math.max.apply(null, list.map(function (x) { return x.count; }).concat([1]));
    return '<section class="card"><div class="card-head"><div><h2>Top mock tests</h2><p>Most practiced content</p></div><span class="pill">' + list.length + "</span></div>"
      + (list.map(function (m) {
        return '<div class="mini-row"><span class="grow" title="' + esc(m.title) + '">' + esc(m.title) + "</span>"
          + '<div class="mini-bar"><i style="width:' + Math.max(4, Math.round(m.count / max * 100)) + '%"></i></div>'
          + "<b>" + m.count + "</b>" + (m.avgBand ? "<small>" + esc(m.avgBand) + "</small>" : "") + "</div>";
      }).join("") || empty("No mock attempts yet.")) + "</section>";
  }

  function activityCard(d) {
    var events = [];
    (d.recentVisits || []).forEach(function (v) {
      events.push({ ts: v.ts, kind: "visit", text: v.email ? "Visit · " + v.email : "Guest visit", sub: device(v.ua) + " · " + (v.ip || "local") });
    });
    (d.users || []).forEach(function (u) { events.push({ ts: u.joined, kind: "user", text: "New account · " + u.email, sub: "registered" }); });
    (d.recentSessions || []).forEach(function (s) { events.push({ ts: s.created_at, kind: "session", text: "Sign-in · " + s.email, sub: "new session" }); });
    (((d.learning || {}).recentAttempts) || []).forEach(function (a) {
      events.push({ ts: a.date, kind: "attempt", text: "Mock result · " + a.email, sub: (a.title || a.skill || "Practice") + (a.band ? " · band " + a.band : "") });
    });
    events = events.filter(function (x) { return x.ts; }).sort(function (a, b) { return String(b.ts).localeCompare(String(a.ts)); });
    var icons = { visit: "◉", user: "＋", session: "↻", attempt: "✎" };
    return '<section class="card"><div class="card-head"><div><h2>Activity feed</h2><p>Visits, sign-ups, sign-ins and results</p></div></div><div class="activity">'
      + (events.slice(0, 12).map(function (e) {
        return '<div class="activity-item"><span class="activity-ico ' + e.kind + '">' + (icons[e.kind] || "•") + '</span><div class="activity-main"><b>' + esc(e.text) +
          "</b><small>" + esc(e.sub) + '</small></div><span class="activity-time">' + shortAgo(e.ts) + "</span></div>";
      }).join("") || empty("Nothing yet.")) + "</div></section>";
  }

  /* ---------- visitors ---------- */
  function visitRow(v, scope) {
    var ref = hostOf(v.referrer);
    var search = ((v.email || "guest") + " " + (v.ip || "") + " " + device(v.ua) + " " + ref).toLowerCase();
    return '<div class="row" data-row-scope="' + scope + '" data-row="' + esc(search) + '"><span class="dot"></span>'
      + '<div class="row-main"><b>' + esc(v.email || "Guest") + "</b><small>" + shortAgo(v.ts) + " · " + esc(device(v.ua)) + " · " + esc(v.ip || "local") + "</small></div>"
      + (ref ? '<span class="row-tag">' + esc(ref) + "</span>" : "") + "</div>";
  }
  function visitorsView(d) {
    var all = d.recentVisits || [];
    var unique = d.uniqueVisitors || [];
    var list = all.filter(function (v) {
      return state.visitFilter === "all" || (state.visitFilter === "signed" ? !!v.email : !v.email);
    });
    var uniq = unique.filter(function (v) {
      return state.uniqueFilter === "all" || (state.uniqueFilter === "signed" ? !!v.email : !v.email);
    });
    var signed = all.filter(function (v) { return !!v.email; }).length;
    var t = d.totals || {};
    return '<div class="kpi-grid">'
      + kpi({ label: "Visits in range", value: num(t.rangeVisits), sub: "last " + (d.rangeDays || 14) + " days", icon: "▦", tone: "coral" })
      + kpi({ label: "Unique visitors", value: num(t.rangeVisitors), sub: "bots excluded", icon: "◎", tone: "purple" })
      + kpi({ label: "Returning", value: num(t.returningVisitors), sub: "came on 2+ days", icon: "↻", tone: "green" })
      + kpi({ label: "Signed-in visitors", value: num(d.signedVisitors), sub: "had an account", icon: "✓", tone: "blue" })
      + "</div>"
      + '<div class="toolbar">'
      + '<label class="search"><span>⌕</span><input data-search="visits" value="' + esc(state.search.visits || "") + '" placeholder="Search email, IP, device or source…"></label>'
      + '<div class="filter-pills">'
      + ["all", "signed", "guest"].map(function (k) {
        var label = k === "all" ? "All " + all.length : k === "signed" ? "Signed in " + signed : "Guests " + (all.length - signed);
        return '<button data-action="visit-filter" data-value="' + k + '" class="' + (state.visitFilter === k ? "active" : "") + '">' + label + "</button>";
      }).join("") + "</div></div>"
      + '<div class="grid-2">'
      + '<section class="card"><div class="card-head"><div><h2>Unique visitors</h2><p>Grouped by device and network · last seen first</p></div><div class="card-tools">'
      + ["all", "signed", "guest"].map(function (k) {
        return '<button class="pill" data-action="unique-filter" data-value="' + k + '" style="' + (state.uniqueFilter === k ? "border-color:var(--accent);color:var(--accent)" : "") + '">' + k + "</button>";
      }).join("") + "</div></div>"
      + (uniq.map(function (v) {
        var search = ((v.email || "guest") + " " + v.ip + " " + device(v.ua)).toLowerCase();
        return '<div class="row" data-row-scope="unique" data-row="' + esc(search) + '"><span class="dot"></span><div class="row-main"><b>' + esc(v.email || "Guest") + "</b><small>" + esc(device(v.ua)) + " · " + esc(v.ip) + " · last " + shortAgo(v.last) + "</small></div><span class=\"row-count\">" + v.visits + "×</span></div>";
      }).join("") || empty("No visitors in this range.")) + "</section>"
      + sourcesCard(d) + "</div>"
      + '<section class="card"><div class="card-head"><div><h2>Recent page loads</h2><p>Newest first · bots are hidden</p></div><span class="pill">' + all.length + " shown</span></div>"
      + (list.map(function (v) { return visitRow(v, "visits"); }).join("") || empty("Nothing matches this filter.")) + "</section>";
  }
  function sourcesCard(d) {
    var list = d.sources || [];
    var max = Math.max.apply(null, list.map(function (x) { return x.visits; }).concat([1]));
    return '<section class="card"><div class="card-head"><div><h2>Traffic sources</h2><p>Where visitors come from</p></div><span class="pill">' + list.length + "</span></div>"
      + (list.map(function (x) {
        return '<div class="mini-row"><span class="grow">' + esc(x.host) + '</span><div class="mini-bar"><i style="width:' + Math.max(4, Math.round(x.visits / max * 100)) + '%"></i></div><b>' + x.visits + "</b></div>";
      }).join("") || empty("No visits in this range yet.")) + "</section>";
  }

  /* ---------- people ---------- */
  function personRow(u) {
    var action = (u.role === "owner" || u.email === state.email) ? "" :
      '<button class="btn ' + (u.admin ? "danger" : "outline") + ' sm" data-action="role" data-email="' + esc(u.email) + '" data-admin="' + (u.admin ? 0 : 1) + '">' + (u.admin ? "Remove admin" : "Make admin") + "</button>";
    var skills = SKILLS.map(function (s) {
      var n = (u.skills && u.skills[s]) || 0;
      return '<span class="skill-chip ' + (n ? "on" : "") + '">' + s.slice(0, 4) + " " + n + "</span>";
    }).join("");
    var latest = u.latest ? '<span class="pill green">latest ' + esc(u.latest.band) + (u.latest.skill ? " · " + esc(u.latest.skill) : "") + "</span>" : "";
    var search = (u.email + " " + u.role + " " + (u.latest ? u.latest.skill : "")).toLowerCase();
    return '<div class="person" data-row-scope="people" data-row="' + esc(search) + '" data-action="open-user" data-email="' + esc(u.email) + '">'
      + '<div class="person-top"><b>' + esc(u.email) + "</b>" + pill(u.role) + latest + "</div>"
      + '<div class="person-meta"><span>Joined ' + esc(dateShort(u.joined)) + "</span><span>" + num(u.attempts) + " attempts</span>"
      + (u.avgBand ? "<span>avg band " + esc(u.avgBand) + "</span>" : "") + "<span>Last sign-in " + esc(timeAgo(u.lastSession)) + "</span></div>"
      + '<div class="person-skills">' + skills + "</div>"
      + '<div class="person-actions">' + action + '<button class="btn ghost sm" data-action="open-user" data-email="' + esc(u.email) + '">View details →</button></div></div>';
  }
  function peopleView(d) {
    var all = d.users || [];
    var list = all.filter(function (u) {
      if (state.peopleFilter === "all") return true;
      if (state.peopleFilter === "admin") return u.admin;
      return u.role === "learner";
    });
    if (state.peopleSort === "attempts") list.sort(function (a, b) { return b.attempts - a.attempts; });
    else if (state.peopleSort === "signin") list.sort(function (a, b) { return String(b.lastSession || "").localeCompare(String(a.lastSession || "")); });
    else list.sort(function (a, b) { return String(b.joined || "").localeCompare(String(a.joined || "")); });
    var admins = all.filter(function (u) { return u.admin; }).length;
    var t = d.totals || {};
    return '<div class="kpi-grid">'
      + kpi({ label: "Accounts", value: num(t.users), sub: "registered people", icon: "👤", tone: "green" })
      + kpi({ label: "Admins", value: num(admins), sub: "owner + admins", icon: "🛡", tone: "purple" })
      + kpi({ label: "Practiced", value: num((d.funnel || {}).practiced), sub: "at least one mock", icon: "✎", tone: "amber" })
      + kpi({ label: "Avg attempts", value: esc(t.avgAttemptsPerUser || "0"), sub: "per account", icon: "↻", tone: "blue" })
      + "</div>"
      + '<div class="toolbar">'
      + '<label class="search"><span>⌕</span><input data-search="people" value="' + esc(state.search.people || "") + '" placeholder="Search account, role or skill…"></label>'
      + '<select id="peopleSort" aria-label="Sort people"><option value="newest"' + (state.peopleSort === "newest" ? " selected" : "") + '>Newest</option><option value="attempts"' + (state.peopleSort === "attempts" ? " selected" : "") + '>Most attempts</option><option value="signin"' + (state.peopleSort === "signin" ? " selected" : "") + '>Last sign-in</option></select>'
      + '<div class="filter-pills">'
      + ["all", "admin", "learner"].map(function (k) {
        var label = k === "all" ? "All " + all.length : k === "admin" ? "Admins " + admins : "Learners " + (all.length - admins);
        return '<button data-action="people-filter" data-value="' + k + '" class="' + (state.peopleFilter === k ? "active" : "") + '">' + label + "</button>";
      }).join("") + "</div></div>"
      + '<section class="card"><div class="card-head"><div><h2>Accounts</h2><p>Roles, practice results and admin access · click a person for details</p></div><span class="pill">' + list.length + " shown</span></div>"
      + (list.map(personRow).join("") || empty("No accounts match this filter.")) + '<p class="honesty-line" style="text-align:left;padding-top:8px">Passwords are stored as one-way hashes and can never be displayed. Use the account email to help someone sign in.</p></section>';
  }

  /* ---------- sessions ---------- */
  function sessionsView(d) {
    var t = d.totals || {};
    var grouped = d.sessionUsers || [];
    var list = d.recentSessions || [];
    var live = liveOnline(d).accounts;
    return '<section class="card" style="margin-bottom:14px"><div class="card-head"><div><h2>Online right now</h2><p>Accounts with activity in the last 30 minutes</p></div><span class="pill">' + live.length + "</span></div>"
      + (live.map(function (em) { return '<div class="row"><span class="dot"></span><div class="row-main"><b>' + esc(em) + '</b><small>active just now</small></div><span class="pill green">online</span></div>'; }).join("")
        || empty("No recent activity yet. Open the site on your phone once and it will appear here."))
      + "</section>"
      + '<div class="kpi-grid">'
      + kpi({ label: "Active sessions", value: num(t.activeSessions), sub: "people signed in", icon: "↻", tone: "blue" })
      + kpi({ label: "Accounts", value: num(t.users), sub: "on this server", icon: "👤", tone: "green" })
      + kpi({ label: "Recent sign-ins", value: num(list.length), sub: "latest activity", icon: "◉", tone: "purple" })
      + kpi({ label: "Online now", value: num(liveOnline(d).visitors), sub: "last 30 minutes", icon: "●", tone: "coral" })
      + "</div>"
      + '<div class="grid-2">'
      + '<section class="card"><div class="card-head"><div><h2>Signed-in people</h2><p>Sessions grouped by account</p></div><span class="pill">' + grouped.length + "</span></div>"
      + (grouped.map(function (s) {
        return '<div class="row"><span class="dot"></span><div class="row-main"><b>' + esc(s.email) + "</b><small>last sign-in " + shortAgo(s.last) + " · expires " + dateShort(s.expires) + "</small></div><span class=\"row-count\">" + s.n + "×</span></div>";
      }).join("") || empty("Nobody is signed in right now.")) + "</section>"
      + '<section class="card"><div class="card-head"><div><h2>Sign-in log</h2><p>Most recent sessions first</p></div></div>'
      + (list.map(function (s) {
        return '<div class="row"><span class="dot"></span><div class="row-main"><b>' + esc(s.email) + "</b><small>" + esc(dateShort(s.created_at)) + " · " + shortAgo(s.created_at) + "</small></div></div>";
      }).join("") || empty("No sessions recorded yet.")) + "</section></div>";
  }

  /* ---------- learning ---------- */
  function learningView(d) {
    var t = d.totals || {}, l = d.learning || {}, goals = d.goals || {};
    var bands = l.bands || [], skills = l.skills || [];
    var maxBand = Math.max.apply(null, bands.map(function (x) { return x.count; }).concat([1]));
    var goalPct = goals.withTarget ? Math.round(goals.onTrack / goals.withTarget * 100) : 0;
    var targetUsers = (d.users || []).filter(function (u) { return u.target > 0; })
      .sort(function (a, b) { return (Number(b.avgBand) || 0) - (Number(a.avgBand) || 0); }).slice(0, 6);
    return '<div class="kpi-grid">'
      + kpi({ label: "Practice attempts", value: num(t.attempts), sub: num((d.funnel || {}).practiced) + " learners", icon: "✎", tone: "amber" })
      + kpi({ label: "Average band", value: esc(t.avgBand || "—"), sub: goals.avgTarget ? "target avg " + goals.avgTarget : "no targets set", icon: "◎", tone: "purple" })
      + kpi({ label: "Active users · 7d", value: num((d.activeUsers || {}).week), sub: num((d.activeUsers || {}).month) + " in 30 days", icon: "↻", tone: "blue" })
      + kpi({ label: "Vocabulary words", value: num(t.vocab), sub: num(t.drafts) + " writing drafts", icon: "▤", tone: "green" })
      + "</div>"
      + (d.learning ? "" : '<div class="card"><p style="font-size:10.5px;color:var(--muted);line-height:1.6">Detailed learning analytics need the latest API server. This server only sends results per account, so the cards below may be empty.</p></div>')
      + '<div class="grid-2">'
      + '<section class="card"><div class="card-head"><div><h2>Band distribution</h2><p>All estimated bands from mock results</p></div><span class="pill green">avg ' + esc(t.avgBand || "—") + "</span></div>"
      + (bands.map(function (x) {
        return '<div class="band-row"><span>' + esc(x.band) + '</span><div class="band-track"><i style="width:' + Math.round(x.count / maxBand * 100) + '%"></i></div><b>' + x.count + "</b></div>";
      }).join("") || empty("No bands recorded yet.")) + "</section>"
      + '<section class="card"><div class="card-head"><div><h2>Skill mix</h2><p>Attempts and average band per skill</p></div></div>'
      + (skills.map(function (s) {
        return '<div class="skill-row"><span class="name">' + esc(s.name) + '</span><span class="count">' + s.count + " attempts</span>" + (s.avgBand ? '<span class="band">' + esc(s.avgBand) + "</span>" : '<span class="band" style="background:rgba(148,163,184,.14);color:var(--muted)">—</span>') + "</div>";
      }).join("")) + "</section></div>"
      + '<div class="grid-2">'
      + '<section class="card"><div class="card-head"><div><h2>Goal progress</h2><p>Target band vs achieved average</p></div><span class="pill">' + goalPct + "% on track</span></div>"
      + '<div class="goal"><div class="goal-top"><span>' + goals.onTrack + " of " + goals.withTarget + " learners at or above target</span><b>" + (goals.avgTarget || "—") + '</b></div><div class="goal-track"><i style="width:' + goalPct + '%"></i></div></div>'
      + '<div style="margin-top:10px">' + (targetUsers.map(function (u) {
        var ok = u.avgBand && Number(u.avgBand) >= u.target;
        return '<div class="mini-row"><span class="grow">' + esc(u.email) + "</span><small>target " + esc(u.target) + "</small><b>" + esc(u.avgBand || "—") + '</b><span class="delta ' + (ok ? "up" : "flat") + '">' + (ok ? "on track" : "below") + "</span></div>";
      }).join("") || empty("No learners set a target band yet.")) + "</div></section>"
      + topMocksCard(d) + "</div>"
      + '<section class="card"><div class="card-head"><div><h2>Recent results</h2><p>Newest mock attempts across all accounts</p></div><span class="pill">' + ((l.recentAttempts || []).length) + "</span></div>"
      + ((l.recentAttempts || []).map(function (a) {
        var band = a.band == null ? "none" : a.band;
        return '<div class="attempt-row"><span class="dot"></span><div class="grow"><b>' + esc(a.title || a.skill || "Mock") + "</b><small>" + esc(a.email) + " · " + esc(a.skill || "IELTS") + " · " + esc(dateShort(a.date)) + (a.rawScore != null ? " · " + a.rawScore + (a.total ? "/" + a.total : "") : "") + "</small></div><span class=\"attempt-band " + (a.band == null ? "none" : "") + "\">" + band + "</span></div>";
      }).join("") || empty("No results yet.")) + "</section>";
  }

  /* ---------- system ---------- */
  function systemView(d) {
    var s = d.server || {}, t = d.totals || {};
    var endpoints = [
      ["GET", "/api/health"], ["GET", "/api/session"], ["POST", "/api/register"], ["POST", "/api/login"], ["POST", "/api/logout"],
      ["GET", "/api/data"], ["PUT", "/api/data"], ["GET", "/api/admin/overview?days=14"], ["GET", "/api/admin/user?email="],
      ["POST", "/api/admin/role"], ["GET", "/api/admin/export?type=visits"], ["POST", "/api/admin/local-owner"]
    ];
    return '<div class="card"><div class="card-head"><div><h2>Server health</h2><p>Live status of the Alioth API</p></div><span class="pill ' + (state.online ? "green" : "") + '"><span class="status-dot ' + (state.online ? "" : "off") + '"></span>' + (state.online ? "Connected" : "Offline") + "</span></div>"
      + '<div class="system-grid">'
      + systemItem("API status", state.online ? "Live" : "Offline", state.apiBase || "this site")
      + systemItem("Uptime", uptime(s.uptimeSec), "since last restart")
      + systemItem("Node", s.node || "—", "server runtime")
      + systemItem("Memory", (s.memoryMB || 0) + " MB", "RSS")
      + systemItem("Database", (s.dbMB == null ? "—" : s.dbMB + " MB"), "SQLite file")
      + systemItem("Admin emails", num(s.adminEmails), s.localOwner ? "local shortcut on" : "local shortcut off")
      + systemItem("Analytics", s.analytics === false ? "Off" : "On", (s.retentionDays || 180) + "-day retention")
      + systemItem("Saved attempts", num(t.attempts), "across all accounts")
      + "</div></div>"
      + '<div class="grid-2">'
      + '<section class="card"><div class="card-head"><div><h2>Connection</h2><p>The console talks to this API</p></div></div>'
      + '<div class="kv"><span>API URL</span><b>' + esc(state.apiBase || "this site") + "</b></div>"
      + '<div class="kv"><span>Signed in as</span><b>' + esc(state.email) + "</b></div>"
      + '<div class="kv"><span>Range loaded</span><b>' + (d.rangeDays || state.range) + " days</b></div>"
      + '<div class="kv"><span>Data generated</span><b>' + esc(dateShort(d.generatedAt)) + "</b></div>"
      + '<div class="filter-pills" style="margin-top:10px"><button class="btn primary sm" data-action="test-connection">Test connection</button><button class="btn outline sm" data-action="reload">Reload data</button></div></section>'
      + '<section class="card"><div class="card-head"><div><h2>Export data</h2><p>CSV files for your own analysis</p></div></div>'
      + '<div class="filter-pills"><button class="btn outline sm" data-action="export" data-type="visits">⤓ Visits</button><button class="btn outline sm" data-action="export" data-type="users">⤓ Accounts</button>' + (d.server ? '<button class="btn outline sm" data-action="export" data-type="attempts">⤓ Results</button>' : "") + "</div>"
      + '<p style="font-size:10px;color:var(--muted);line-height:1.6;margin-top:10px">Visits export uses the selected range. Accounts and results export everything on the server.</p></section></div>'
      + '<section class="card"><div class="card-head"><div><h2>API endpoints</h2><p>What this console and the app use</p></div><span class="pill">' + endpoints.length + "</span></div>"
      + endpoints.map(function (e) {
        return '<div class="endpoint"><span class="method ' + e[0].toLowerCase() + '">' + e[0] + "</span><code>" + esc(e[1]) + "</code></div>";
      }).join("") + "</section>";
  }
  function systemItem(label, value, sub) {
    return '<div class="system-item"><span>' + esc(label) + "</span><b>" + esc(value) + "</b><small>" + esc(sub) + "</small></div>";
  }

  /* ---------- settings ---------- */
  function settingsView(d) {
    var s = d.server || {};
    return '<div class="product-card card"><img class="product-logo" src="assets/alioth-logo.png" alt=""><div><b>Alioth</b><small>IELTS prep app · by selvaro</small></div><a class="btn outline sm" href="index.html" target="_blank" rel="noopener">Open app ↗</a></div>'
      + '<div class="settings-grid">'
      + '<section class="setting-card"><h3>API server</h3><p>The console reads live data from this server. Use the same URL as the main app.</p>'
      + '<label>Server URL<input id="setApiBase" type="url" value="' + esc(storedBase()) + '" placeholder="' + API_BASE + '"></label>'
      + '<div class="filter-pills"><button class="btn primary sm" data-action="save-api">Save URL</button><button class="btn ghost sm" data-action="clear-api">Use this site</button><button class="btn outline sm" data-action="use-prod">Open cloud console</button></div></section>'
      + '<section class="setting-card"><h3>Owner access</h3><p>Owner emails come from <b>FP_ADMIN_EMAILS</b> on the server. Admins can be added from <b>People</b>.</p>'
      + '<div class="kv"><span>Signed in as</span><b>' + esc(state.email) + '</b></div><div class="kv"><span>Your role</span><b>Owner / Admin</b></div>'
      + '<button class="btn danger sm" data-action="signout" style="margin-top:9px">Sign out</button></section>'
      + '<section class="setting-card"><h3>Appearance & refresh</h3><p>These preferences stay in this browser.</p>'
      + '<div class="toggle-row"><span>Dark theme</span><label class="toggle"><input type="checkbox" id="optTheme"' + (state.theme === "dark" ? " checked" : "") + '><i></i></label></div>'
      + '<div class="toggle-row"><span>Auto refresh (60s)</span><label class="toggle"><input type="checkbox" id="optAuto"' + (state.auto ? " checked" : "") + '><i></i></label></div></section>'
      + '<section class="setting-card"><h3>Privacy & retention</h3><p>Visits store IP address and browser user-agent. Only admins can see them.</p>'
      + '<div class="kv"><span>Retention</span><b>' + esc(d.retentionDays || 180) + ' days</b></div>'
      + '<div class="kv"><span>Analytics</span><b>' + (d.analytics === false ? "Disabled" : "Enabled") + '</b></div>'
      + '<div class="kv"><span>Bots</span><b>excluded from visitors</b></div>'
      + '<div class="kv"><span>Local shortcut</span><b>' + (s.localOwner ? "enabled" : "disabled") + '</b></div>'
      + '<p style="margin-top:8px">Disable with <b>FP_ANALYTICS=0</b>; change retention with <b>FP_ANALYTICS_RETENTION_DAYS</b>; local shortcut with <b>FP_LOCAL_OWNER=0</b>.</p></section>'
      + '<section class="setting-card"><h3>About this console</h3><p>A standalone owner app connected to the Alioth API and database.</p>'
      + '<div class="kv"><span>Product</span><b>Alioth Control</b></div>'
      + '<div class="kv"><span>API</span><b>' + esc(state.apiBase || "this site") + '</b></div>'
      + '<div class="kv"><span>Range</span><b>' + (d.rangeDays || state.range) + ' days</b></div></section>'
      + "</div>";
  }

  /* ---------- user drawer ---------- */
  function openUser(email) {
    state.drawerEmail = email;
    $("drawer").hidden = false;
    $("drawerBackdrop").hidden = false;
    document.body.classList.add("drawer-open");
    $("drawer").innerHTML = '<div class="drawer-head"><span class="drawer-avatar">' + esc(String(email || "F").charAt(0).toUpperCase()) + '</span><div><b>' + esc(email) + '</b><small>Loading account…</small></div><button class="drawer-close" data-action="close-drawer" aria-label="Close">×</button></div><div class="loading">Loading account…</div>';
    api("/api/admin/user?email=" + encodeURIComponent(email)).then(readJson).then(function (x) {
      if (state.drawerEmail === email && !$("drawer").hidden) renderUserDrawer(x.user);
    }).catch(function (e) {
      var cached = ((state.data || {}).users || []).filter(function (u) { return String(u.email).toLowerCase() === String(email).toLowerCase(); })[0];
      if (cached && state.drawerEmail === email) { renderUserFallback(cached, e.message); return; }
      $("drawer").innerHTML = '<div class="drawer-head"><span class="drawer-avatar">' + esc(String(email || "F").charAt(0).toUpperCase()) + '</span><div><b>' + esc(email) + '</b><small>Could not load this account</small></div><button class="drawer-close" data-action="close-drawer" aria-label="Close">×</button></div>' + empty(e.message || "Request failed.");
    });
  }
  function renderUserFallback(u, msg) {
    var skills = SKILLS.map(function (s) {
      var n = (u.skills || {})[s] || 0;
      return '<span class="skill-chip ' + (n ? "on" : "") + '">' + s + " " + n + "</span>";
    }).join("");
    $("drawer").innerHTML = '<div class="drawer-head"><span class="drawer-avatar">' + esc(String(u.email || "F").charAt(0).toUpperCase()) + '</span>'
      + '<div><b>' + esc(u.email) + "</b><small>Joined " + esc(dateShort(u.joined)) + " · " + pill(u.role) + "</small></div>"
      + '<button class="drawer-close" data-action="close-drawer" aria-label="Close">×</button></div>'
      + '<div class="gate-error" style="margin:0 0 12px">' + esc(msg || "Details are unavailable.") + " Showing the summary from the dashboard.</div>"
      + '<div class="drawer-stat-grid">'
      + drawerStat("Attempts", u.attempts || 0) + drawerStat("Avg band", u.avgBand || "—") + drawerStat("Last sign-in", timeAgo(u.lastSession))
      + "</div>"
      + '<div class="drawer-section"><h3>Skills</h3><div class="person-skills">' + skills + "</div></div>"
      + '<div class="drawer-section"><h3>Profile</h3>'
      + '<div class="kv"><span>Latest result</span><b>' + esc(u.latest ? u.latest.band + (u.latest.skill ? " · " + u.latest.skill : "") : "—") + "</b></div>"
      + '<div class="kv"><span>Updated</span><b>' + esc(dateShort(u.updated)) + "</b></div></div>";
  }
  function renderUserDrawer(u) {
    var profile = u.profile || {};
    var action = (u.role === "owner" || u.email === state.email) ? "" :
      '<button class="btn ' + (u.admin ? "danger" : "primary") + ' sm" data-action="role" data-email="' + esc(u.email) + '" data-admin="' + (u.admin ? 0 : 1) + '">' + (u.admin ? "Remove admin access" : "Make admin") + "</button>";
    var attempts = (u.attempts || []).slice(0, 20);
    $("drawer").innerHTML =
      '<div class="drawer-head"><span class="drawer-avatar">' + esc(String(u.email || "F").charAt(0).toUpperCase()) + '</span>'
      + '<div><b>' + esc(u.email) + "</b><small>Joined " + esc(dateShort(u.joined)) + " · " + pill(u.role) + "</small></div>"
      + '<button class="drawer-close" data-action="close-drawer" aria-label="Close">×</button></div>'
      + '<div class="drawer-stat-grid">'
      + drawerStat("Attempts", u.attempts ? u.attempts.length : 0)
      + drawerStat("Avg band", u.avgBand || "—")
      + drawerStat("Sessions", (u.sessions || {}).count || 0)
      + drawerStat("Vocabulary", u.vocab || 0)
      + drawerStat("Drafts", u.drafts || 0)
      + drawerStat("Plan days", u.planDays || 0)
      + "</div>"
      + '<div class="drawer-section"><h3>Profile</h3>'
      + '<div class="kv"><span>Name</span><b>' + esc(profile.name || "—") + "</b></div>"
      + '<div class="kv"><span>Target band</span><b>' + esc(profile.target || "not set") + "</b></div>"
      + '<div class="kv"><span>Level</span><b>' + esc(profile.level || "—") + "</b></div>"
      + '<div class="kv"><span>Daily study</span><b>' + (profile.minutes ? profile.minutes + " min" : "—") + "</b></div>"
      + '<div class="kv"><span>Exam date</span><b>' + esc(profile.examDate || "—") + "</b></div>"
      + '<div class="kv"><span>Last sign-in</span><b>' + esc(timeAgo((u.sessions || {}).last)) + "</b></div>"
      + '<div class="kv"><span>Password</span><b>one-way hash · not viewable</b></div></div>'
      + '<div class="drawer-section"><h3>Skills</h3><div class="person-skills">' + SKILLS.map(function (s) {
        var n = (u.skills || {})[s] || 0;
        return '<span class="skill-chip ' + (n ? "on" : "") + '">' + s + " " + n + "</span>";
      }).join("") + "</div></div>"
      + (action ? '<div class="drawer-section"><h3>Access</h3>' + action + "</div>" : "")
      + '<div class="drawer-section"><h3>Mock results</h3>'
      + (attempts.map(function (a) {
        return '<div class="attempt-row"><div class="grow"><b>' + esc(a.title) + "</b><small>" + esc(a.skill || "IELTS") + " · " + esc(dateShort(a.date)) + (a.rawScore != null ? " · " + a.rawScore + (a.total ? "/" + a.total : "") : "") + "</small></div><span class=\"attempt-band " + (a.band == null ? "none" : "") + "\">" + (a.band == null ? "none" : a.band) + "</span></div>";
      }).join("") || empty("No mock attempts yet.")) + "</div>";
  }
  function drawerStat(label, value) {
    return '<div class="drawer-stat"><span>' + esc(label) + "</span><b>" + esc(value) + "</b></div>";
  }
  function closeDrawer() {
    $("drawer").hidden = true;
    $("drawerBackdrop").hidden = true;
    document.body.classList.remove("drawer-open");
    state.drawerEmail = null;
  }

  /* ---------- events ---------- */
  $("gateForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, btn = $("gateSubmit");
    btn.disabled = true;
    api("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: f.email.value.trim(), password: f.password.value })
    }).then(readJson).then(function (x) {
      if (!x.user || !x.user.admin) { showGate("Owner access only. This account is not an admin."); return; }
      state.csrf = x.csrf; state.email = x.user.email; state.admin = true; enter();
    }).catch(function (err) { showGate(err.message || "Could not sign in."); })
      .finally(function () { btn.disabled = false; });
  });
  $("localOwnerBtn").addEventListener("click", function () {
    var b = $("localOwnerBtn");
    b.disabled = true;
    api("/api/admin/local-owner", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })
      .then(readJson).then(function (x) { state.csrf = x.csrf; state.email = x.user.email; state.admin = true; enter(); })
      .catch(function (e) { showGate(e.message || "Local owner access is unavailable."); })
      .finally(function () { b.disabled = false; });
  });
  $("saveApiBase").addEventListener("click", function () {
    var v = $("apiBaseInput").value.trim().replace(/\/+$/, "");
    if (v && !/^https?:\/\//i.test(v)) { toast("Enter a URL starting with https://"); return; }
    if (v) localStorage.setItem(API_KEY, v); else localStorage.removeItem(API_KEY);
    toast("Server URL saved."); init();
  });
  $("clearApiBase").addEventListener("click", function () {
    localStorage.removeItem(API_KEY); $("apiBaseInput").value = "";
    toast("Using this site's server."); init();
  });
  $("sideNav").addEventListener("click", function (e) {
    var b = e.target.closest("[data-tab]");
    if (!b) return;
    state.tab = b.dataset.tab;
    document.querySelectorAll("#sideNav [data-tab]").forEach(function (x) { x.classList.toggle("active", x === b); });
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("navSearch").addEventListener("input", function (e) {
    var q = e.target.value.trim().toLowerCase();
    document.querySelectorAll("#sideNav [data-tab]").forEach(function (b) {
      b.hidden = !!q && b.textContent.toLowerCase().indexOf(q) < 0;
    });
    document.querySelectorAll("#sideNav .nav-group").forEach(function (g) { g.hidden = !!q; });
  });
  $("rangeSeg").addEventListener("click", function (e) {
    var b = e.target.closest("[data-range]");
    if (!b) return;
    state.range = Number(b.dataset.range);
    localStorage.setItem("fp.admin.range", String(state.range));
    syncRange();
    load();
  });
  $("refreshBtn").addEventListener("click", function () { load(); });
  $("exportVisits").addEventListener("click", function () { exportCsv("visits"); });
  $("themeBtn").addEventListener("click", function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("fp.admin.theme", state.theme);
    applyTheme();
  });
  $("signOut").addEventListener("click", signOut);
  $("drawerBackdrop").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(); });

  function handleAction(e) {
    var b = e.target.closest("[data-action]");
    if (!b) return;
    var a = b.dataset.action;
    if (a === "role") { e.preventDefault(); e.stopPropagation(); setRole(b.dataset.email, b.dataset.admin === "1", b); return; }
    if (a === "open-user") {
      if (e.target.closest("[data-action=\"role\"]")) return;
      openUser(b.dataset.email); return;
    }
    if (a === "close-drawer") { closeDrawer(); return; }
    if (a === "signout") { signOut(); return; }
    if (a === "export") { exportCsv(b.dataset.type); return; }
    if (a === "test-connection") { testConnection(b); return; }
    if (a === "reload") { load(); return; }
    if (a === "go") {
      state.tab = b.dataset.tab;
      document.querySelectorAll("#sideNav [data-tab]").forEach(function (x) { x.classList.toggle("active", x.dataset.tab === state.tab); });
      render(); return;
    }
    if (a === "visit-filter") { state.visitFilter = b.dataset.value; render(); return; }
    if (a === "unique-filter") { state.uniqueFilter = b.dataset.value; render(); return; }
    if (a === "people-filter") { state.peopleFilter = b.dataset.value; render(); return; }
    if (a === "save-api") {
      var v = ($("setApiBase").value || "").trim().replace(/\/+$/, "");
      if (v && !/^https?:\/\//i.test(v)) { toast("Enter a URL starting with https://"); return; }
      if (v) localStorage.setItem(API_KEY, v); else localStorage.removeItem(API_KEY);
      state.apiBase = resolveBase(); toast("Server URL saved."); init(); return;
    }
    if (a === "clear-api") {
      localStorage.removeItem(API_KEY); state.apiBase = resolveBase();
      toast("Using this site's server."); init(); return;
    }
    if (a === "use-prod") {
      window.open("https://selavroco.github.io/fluentpath/admin.html", "_blank");
      toast("Opened the cloud console. Sign in with your site account there."); return;
    }
  }
  $("content").addEventListener("click", handleAction);
  $("drawer").addEventListener("click", handleAction);

  $("content").addEventListener("input", function (e) {
    if (e.target.matches("[data-search]")) {
      var q = e.target.value.trim().toLowerCase();
      var scope = e.target.dataset.search;
      state.search[scope] = e.target.value;
      document.querySelectorAll('[data-row-scope="' + scope + '"]').forEach(function (row) {
        row.hidden = !!q && (row.dataset.row || "").indexOf(q) < 0;
      });
      return;
    }
    if (e.target.id === "optTheme") {
      state.theme = e.target.checked ? "dark" : "light";
      localStorage.setItem("fp.admin.theme", state.theme);
      applyTheme();
    }
    if (e.target.id === "optAuto") {
      state.auto = e.target.checked;
      localStorage.setItem("fp.admin.auto", state.auto ? "1" : "0");
    }
  });
  $("content").addEventListener("change", function (e) {
    if (e.target.id === "peopleSort") { state.peopleSort = e.target.value; render(); }
  });

  setInterval(function () {
    updateFoot();
    if (!state.auto || !state.data || document.visibilityState !== "visible") return;
    load(true);
  }, 60000);
  setInterval(updateFoot, 10000);

  init();
})();
