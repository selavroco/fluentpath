/* Fluentpath Control — standalone owner console */
(function () {
  "use strict";

  var API_KEY = "fp.apiBase";
  var state = {
    apiBase: "", csrf: "", email: "", admin: false, data: null,
    tab: "overview", range: Number(localStorage.getItem("fp.admin.range") || 14),
    theme: localStorage.getItem("fp.admin.theme") || "light",
    auto: localStorage.getItem("fp.admin.auto") !== "0",
    visitFilter: "all", uniqueFilter: "all", peopleFilter: "all", peopleSort: "newest",
    search: {}, updatedAt: 0, online: false
  };
  if ([7, 14, 30, 90].indexOf(state.range) < 0) state.range = 14;
  var TITLES = {
    overview: ["OWNER CONSOLE", "Overview"],
    visitors: ["AUDIENCE", "Visitors"],
    people: ["ACCOUNTS", "People"],
    sessions: ["ACCESS", "Sessions"],
    settings: ["CONFIGURATION", "Settings"]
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
  function storedBase() { return (localStorage.getItem(API_KEY) || "").trim().replace(/\/+$/, ""); }
  function resolveBase() {
    var b = storedBase();
    if (b) return b;
    if (/\.github\.io$/i.test(location.hostname)) return "https://fluentpath-api.onrender.com";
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
    if (/\.github\.io$/.test(location.hostname) && !storedBase()) {
      showGate("Set your API server URL in Server settings to connect the dashboard.");
      return;
    }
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
    if (!isLocalHost()) return false;
    var b = storedBase();
    return !b || /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(b);
  }
  function showGate(err) {
    $("gate").hidden = false;
    $("app").hidden = true;
    $("gateError").hidden = !err;
    if (err) $("gateError").textContent = err;
    var canLocal = localShortcutAvailable();
    $("gateLocal").hidden = !canLocal;
    $("gateOr").hidden = !canLocal;
  }
  function enter() {
    $("gate").hidden = true;
    $("app").hidden = false;
    $("ownerEmail").textContent = state.email;
    $("ownerAvatar").textContent = String(state.email || "F").charAt(0).toUpperCase();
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
    api("/api/admin/overview?days=" + state.range).then(readJson).then(function (d) {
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
      return load(true);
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
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = type === "users" ? "fluentpath-users.csv" : "fluentpath-visits-" + state.range + "d.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      toast("CSV downloaded.");
    }).catch(function (e) { toast(e.message || "Export failed."); });
  }

  /* ---------- render ---------- */
  function render() {
    var t = TITLES[state.tab] || TITLES.overview;
    $("pageKicker").textContent = t[0];
    $("pageTitle").textContent = t[1];
    var d = state.data || {};
    var html = state.tab === "visitors" ? visitorsView(d)
      : state.tab === "people" ? peopleView(d)
      : state.tab === "sessions" ? sessionsView(d)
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
      '</span><span class="kpi-label">' + esc(o.label) + "</span></div><b>" + esc(o.value) + "</b><small>" + esc(o.sub) +
      "</small>" + (o.spark || "") + "</article>";
  }

  function overviewView(d) {
    var t = d.totals || {}, today = d.today || {}, online = d.online || {};
    var daily = d.daily || [], users = d.users || [];
    var visitsSeries = daily.map(function (x) { return x.visits; });
    var visSeries = daily.map(function (x) { return x.visitors; });
    var signSeries = daily.map(function (x) { return x.signups; });
    var kpis = [
      kpi({ label: "Online now", value: num(online.visitors), sub: "visitors in the last " + (online.minutes || 5) + " min", icon: "◉", tone: "green" }),
      kpi({ label: "Visits today", value: num(today.visits), sub: "yesterday " + num(today.yesterdayVisits), icon: "▦", tone: "coral", spark: sparkline(visitsSeries, "#ff4d4d") }),
      kpi({ label: "Visitors today", value: num(today.visitors), sub: "yesterday " + num(today.yesterdayVisitors), icon: "◎", tone: "purple", spark: sparkline(visSeries, "#a855f7") }),
      kpi({ label: "New accounts today", value: num(today.signups), sub: num(t.users) + " accounts total", icon: "👤", tone: "blue", spark: sparkline(signSeries, "#2563eb") }),
      kpi({ label: "Active sessions", value: num(t.activeSessions), sub: "signed-in people", icon: "↻", tone: "amber" }),
      kpi({ label: "Practice attempts", value: num(t.attempts), sub: t.avgBand ? "average band " + t.avgBand : "no bands yet", icon: "✎", tone: "slate" })
    ].join("");
    return '<div class="kpi-grid">' + kpis + "</div>"
      + chartCard(d)
      + '<div class="grid-3">' + hoursCard(d) + devicesCard(d) + funnelCard(d) + "</div>"
      + '<div class="grid-2">' + activityCard(d) + accountsCard(users) + "</div>"
      + '<div class="grid-2">' + sourcesCard(d) + sessionsMiniCard(d) + "</div>";
  }

  function chartCard(d) {
    var daily = d.daily || [];
    var max = Math.max.apply(null, daily.map(function (x) { return x.visits; }).concat([1]));
    var dense = daily.length > 31;
    var step = daily.length > 60 ? 10 : daily.length > 20 ? 3 : 1;
    var bars = daily.map(function (x, i) {
      var h = Math.max(2, Math.round((x.visits || 0) / max * 100));
      var showDay = i % step === 0 || i === daily.length - 1;
      var mark = x.signups ? '<em class="mark"></em>' : "";
      return '<div class="chart-col"><span class="chart-tip"><b>' + esc(x.day) + "</b>" + x.visits + " visits · " +
        x.visitors + " visitors · " + x.signups + ' sign-ups</span><i class="bar" style="height:' + h + '%">' + mark +
        '</i><span class="day">' + (showDay ? dayLabel(x.day) : "") + "</span></div>";
    }).join("");
    var t = d.totals || {}, today = d.today || {};
    return '<section class="card"><div class="card-head"><div><h2>Traffic · last ' + (d.rangeDays || 14) + ' days</h2><p>Page loads and unique visitors per day · hover a bar for details</p></div><div class="card-tools"><span class="pill green">' + num(t.rangeVisits) + " visits</span><span class=\"pill\">" + num(t.rangeVisitors) + " visitors</span></div></div>"
      + '<div class="chart-wrap"><div class="chart' + (dense ? " dense" : "") + '">' + bars + "</div></div>"
      + '<div class="chart-legend"><span><i></i>visits</span><span><i class="p"></i>sign-up on that day</span></div>'
      + '<div class="chart-foot"><span>Today: <b>' + num(today.visits) + "</b> visits · <b>" + num(today.visitors) + "</b> visitors</span><span>Avg per visitor: <b>" + esc(t.avgVisitsPerVisitor) + "</b></span><span>Returning visitors: <b>" + num(t.returningVisitors) + "</b></span><span>Bots hidden: <b>" + num(t.botsInRange) + "</b></span></div></section>";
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

  function funnelCard(d) {
    var f = d.funnel || { accounts: 0, practiced: 0, regular: 0, allSkills: 0 };
    var steps = [
      ["Accounts", f.accounts],
      ["Practiced a mock", f.practiced],
      ["3+ attempts", f.regular],
      ["Tried all 4 skills", f.allSkills]
    ];
    var top = Math.max(1, f.accounts);
    var rows = steps.map(function (s, i) {
      var pct = Math.round(s[1] / top * 100);
      var conv = i === 0 ? "" : '<span class="funnel-conv">' + Math.round(s[1] / Math.max(1, steps[i - 1][1]) * 100) + "% of previous</span>";
      return '<div class="funnel-step"><div class="funnel-top"><span>' + s[0] + " " + conv + "</span><b>" + s[1] + "</b></div>" +
        '<div class="funnel-bar"><i style="width:' + Math.max(2, pct) + '%"></i></div></div>';
    }).join("");
    return '<section class="card"><div class="card-head"><div><h2>Learner funnel</h2><p>From account to serious practice</p></div></div><div class="funnel">' + rows + "</div></section>";
  }

  function sourcesCard(d) {
    var list = d.sources || [];
    var max = Math.max.apply(null, list.map(function (x) { return x.visits; }).concat([1]));
    return '<section class="card"><div class="card-head"><div><h2>Traffic sources</h2><p>Where visitors come from</p></div><span class="pill">' + list.length + "</span></div>"
      + (list.length ? list.map(function (x) {
        return '<div class="funnel-step" style="margin-bottom:7px"><div class="funnel-top"><span>' + esc(x.host) + "</span><b>" + x.visits + '</b></div><div class="funnel-bar"><i style="width:' + Math.max(3, Math.round(x.visits / max * 100)) + '%"></i></div></div>';
      }).join("") : empty("No visits in this range yet.")) + "</section>";
  }

  function activityCard(d) {
    var events = [];
    (d.recentVisits || []).forEach(function (v) {
      events.push({ ts: v.ts, kind: "visit", text: v.email ? "Visit · " + v.email : "Guest visit", sub: device(v.ua) + " · " + (v.ip || "local") });
    });
    (d.users || []).forEach(function (u) { events.push({ ts: u.joined, kind: "user", text: "New account · " + u.email, sub: "registered" }); });
    (d.recentSessions || []).forEach(function (s) { events.push({ ts: s.created_at, kind: "session", text: "Sign-in · " + s.email, sub: "new session" }); });
    events.sort(function (a, b) { return String(b.ts).localeCompare(String(a.ts)); });
    var rows = events.slice(0, 12).map(function (e) {
      var ico = e.kind === "visit" ? "◉" : e.kind === "user" ? "＋" : "↻";
      return '<div class="activity-item"><span class="activity-ico ' + e.kind + '">' + ico + '</span><div class="activity-main"><b>' + esc(e.text) +
        "</b><small>" + esc(e.sub) + '</small></div><span class="activity-time">' + shortAgo(e.ts) + "</span></div>";
    }).join("");
    return '<section class="card"><div class="card-head"><div><h2>Activity feed</h2><p>Visits, sign-ups and sign-ins together</p></div></div><div class="activity">' + (rows || empty("Nothing yet.")) + "</div></section>";
  }

  function accountsCard(users) {
    return '<section class="card"><div class="card-head"><div><h2>Newest accounts</h2><p>Registrations and roles</p></div><button class="btn ghost sm" data-action="go" data-tab="people">Manage →</button></div>'
      + (users.slice(0, 6).map(personRow).join("") || empty("No accounts yet.")) + "</section>";
  }

  function sessionsMiniCard(d) {
    var list = (d.recentSessions || []).slice(0, 7);
    return '<section class="card"><div class="card-head"><div><h2>Recent sign-ins</h2><p>Latest sessions created</p></div><button class="btn ghost sm" data-action="go" data-tab="sessions">All →</button></div>'
      + (list.map(function (s) {
        return '<div class="row"><span class="dot"></span><div class="row-main"><b>' + esc(s.email) + "</b><small>" + dateShort(s.created_at) + " · " + shortAgo(s.created_at) + "</small></div></div>";
      }).join("") || empty("No sessions yet.")) + "</section>";
  }

  function visitRow(v, scope) {
    var ref = hostOf(v.referrer);
    var search = ((v.email || "guest") + " " + (v.ip || "") + " " + device(v.ua) + " " + ref).toLowerCase();
    return '<div class="row" data-row-scope="' + scope + '" data-row="' + esc(search) + '"><span class="dot"></span>'
      + '<div class="row-main"><b>' + esc(v.email || "Guest") + "</b><small>" + shortAgo(v.ts) + " · " + esc(device(v.ua)) + " · " + esc(v.ip || "local") + "</small></div>"
      + (ref ? '<span class="row-tag">' + esc(ref) + "</span>" : "") + "</div>";
  }
  function personRow(u) {
    var action = u.role === "owner" ? "" :
      '<button class="btn ' + (u.admin ? "danger" : "outline") + ' sm" data-action="role" data-email="' + esc(u.email) + '" data-admin="' + (u.admin ? 0 : 1) + '">' + (u.admin ? "Remove admin" : "Make admin") + "</button>";
    var skills = SKILLS.map(function (s) {
      var n = (u.skills && u.skills[s]) || 0;
      return '<span class="skill-chip ' + (n ? "on" : "") + '">' + s.slice(0, 4) + " " + n + "</span>";
    }).join("");
    var latest = u.latest ? '<span class="pill green">latest ' + esc(u.latest.band) + (u.latest.skill ? " · " + esc(u.latest.skill) : "") + "</span>" : "";
    var search = (u.email + " " + u.role + " " + (u.latest ? u.latest.skill : "")).toLowerCase();
    return '<div class="person" data-row-scope="people" data-row="' + esc(search) + '"><div class="person-top"><b>' + esc(u.email) + "</b>" + pill(u.role) + latest + "</div>"
      + '<div class="person-meta"><span>Joined ' + esc(dateShort(u.joined)) + "</span><span>" + num(u.attempts) + " attempts</span>" +
      (u.avgBand ? "<span>avg band " + esc(u.avgBand) + "</span>" : "") + "<span>Last sign-in " + esc(timeAgo(u.lastSession)) + "</span></div>"
      + '<div class="person-skills">' + skills + "</div>"
      + '<div class="person-actions">' + action + "</div></div>";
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
    return '<div class="toolbar">'
      + '<label class="search"><span>⌕</span><input data-search="visits" value="' + esc(state.search.visits || "") + '" placeholder="Search email, IP, device or source…"></label>'
      + '<div class="filter-pills">'
      + ["all", "signed", "guest"].map(function (k) {
        var label = k === "all" ? "All " + all.length : k === "signed" ? "Signed in " + signed : "Guests " + (all.length - signed);
        return '<button data-action="visit-filter" data-value="' + k + '" class="' + (state.visitFilter === k ? "active" : "") + '">' + label + "</button>";
      }).join("") + "</div></div>"
      + '<div class="kpi-grid">'
      + kpi({ label: "Visits in range", value: num(t.rangeVisits), sub: "last " + (d.rangeDays || 14) + " days", icon: "▦", tone: "coral" })
      + kpi({ label: "Unique visitors", value: num(t.rangeVisitors), sub: "bots excluded", icon: "◎", tone: "purple" })
      + kpi({ label: "Returning", value: num(t.returningVisitors), sub: "came on 2+ days", icon: "↻", tone: "green" })
      + kpi({ label: "Signed-in visitors", value: num(d.signedVisitors), sub: "had an account", icon: "✓", tone: "blue" })
      + "</div>"
      + '<section class="card"><div class="card-head"><div><h2>Unique visitors</h2><p>Grouped by device and network · last seen first</p></div><div class="card-tools">'
      + ["all", "signed", "guest"].map(function (k) {
        return '<button class="pill" data-action="unique-filter" data-value="' + k + '" style="' + (state.uniqueFilter === k ? "border-color:var(--accent);color:var(--accent)" : "") + '">' + k + "</button>";
      }).join("") + "</div></div>"
      + (uniq.map(function (v) {
        var search = ((v.email || "guest") + " " + v.ip + " " + device(v.ua)).toLowerCase();
        return '<div class="row" data-row-scope="unique" data-row="' + esc(search) + '"><span class="dot"></span><div class="row-main"><b>' + esc(v.email || "Guest") + "</b><small>" + esc(device(v.ua)) + " · " + esc(v.ip) + " · last " + shortAgo(v.last) + "</small></div><span class=\"row-count\">" + v.visits + "×</span></div>";
      }).join("") || empty("No visitors in this range.")) + "</section>"
      + '<section class="card"><div class="card-head"><div><h2>Recent page loads</h2><p>Newest first · bots are hidden</p></div><span class="pill">' + all.length + " shown</span></div>"
      + (list.map(function (v) { return visitRow(v, "visits"); }).join("") || empty("Nothing matches this filter.")) + "</section>";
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
    return '<div class="toolbar">'
      + '<label class="search"><span>⌕</span><input data-search="people" value="' + esc(state.search.people || "") + '" placeholder="Search account, role or skill…"></label>'
      + '<select id="peopleSort" aria-label="Sort people"><option value="newest"' + (state.peopleSort === "newest" ? " selected" : "") + '>Newest</option><option value="attempts"' + (state.peopleSort === "attempts" ? " selected" : "") + '>Most attempts</option><option value="signin"' + (state.peopleSort === "signin" ? " selected" : "") + '>Last sign-in</option></select>'
      + '<div class="filter-pills">'
      + ["all", "admin", "learner"].map(function (k) {
        var label = k === "all" ? "All " + all.length : k === "admin" ? "Admins " + admins : "Learners " + (all.length - admins);
        return '<button data-action="people-filter" data-value="' + k + '" class="' + (state.peopleFilter === k ? "active" : "") + '">' + label + "</button>";
      }).join("") + "</div></div>"
      + '<section class="card"><div class="card-head"><div><h2>Accounts</h2><p>Roles, practice results and admin access</p></div><span class="pill">' + list.length + " shown</span></div>"
      + (list.map(personRow).join("") || empty("No accounts match this filter.")) + "</section>";
  }

  function sessionsView(d) {
    var t = d.totals || {};
    var grouped = d.sessionUsers || [];
    var list = d.recentSessions || [];
    return '<div class="kpi-grid">'
      + kpi({ label: "Active sessions", value: num(t.activeSessions), sub: "people signed in", icon: "↻", tone: "blue" })
      + kpi({ label: "Accounts", value: num(t.users), sub: "on this server", icon: "👤", tone: "green" })
      + kpi({ label: "Recent sign-ins", value: num(list.length), sub: "latest activity", icon: "◉", tone: "purple" })
      + kpi({ label: "Online now", value: num((d.online || {}).visitors), sub: "last 5 minutes", icon: "●", tone: "coral" })
      + "</div>"
      + '<section class="card"><div class="card-head"><div><h2>Signed-in people</h2><p>Sessions grouped by account</p></div><span class="pill">' + grouped.length + "</span></div>"
      + (grouped.map(function (s) {
        return '<div class="row"><span class="dot"></span><div class="row-main"><b>' + esc(s.email) + "</b><small>last sign-in " + shortAgo(s.last) + " · expires " + dateShort(s.expires) + "</small></div><span class=\"row-count\">" + s.n + "×</span></div>";
      }).join("") || empty("Nobody is signed in right now.")) + "</section>"
      + '<section class="card"><div class="card-head"><div><h2>Sign-in log</h2><p>Most recent sessions first</p></div></div>'
      + (list.map(function (s) {
        return '<div class="row"><span class="dot"></span><div class="row-main"><b>' + esc(s.email) + "</b><small>" + esc(dateShort(s.created_at)) + " · " + shortAgo(s.created_at) + "</small></div></div>";
      }).join("") || empty("No sessions recorded yet.")) + "</section>";
  }

  function settingsView(d) {
    return '<div class="product-card card"><img class="product-logo" src="logo.svg" alt=""><div><b>Fluentpath</b><small>IELTS prep app · by selvaro</small></div><a class="btn outline sm" href="index.html">Open app ↗</a></div>'
      + '<div class="settings-grid">'
      + '<section class="setting-card"><h3>API server</h3><p>The console reads live data from this server. Use the same URL as the main app.</p>'
      + '<label>Server URL<input id="setApiBase" type="url" value="' + esc(storedBase()) + '" placeholder="https://fluentpath-api.onrender.com"></label>'
      + '<div class="filter-pills"><button class="btn primary sm" data-action="save-api">Save URL</button><button class="btn ghost sm" data-action="clear-api">Use this site</button></div></section>'
      + '<section class="setting-card"><h3>Owner access</h3><p>Owner emails come from <b>FP_ADMIN_EMAILS</b> on the server. Admins can be added from <b>People</b>.</p>'
      + '<div class="kv"><span>Signed in as</span><b>' + esc(state.email) + '</b></div><div class="kv"><span>Your role</span><b>Owner / Admin</b></div>'
      + '<button class="btn danger sm" data-action="signout" style="margin-top:9px">Sign out</button></section>'
      + '<section class="setting-card"><h3>Appearance & refresh</h3><p>These preferences stay in this browser.</p>'
      + '<div class="toggle-row"><span>Dark theme</span><label class="toggle"><input type="checkbox" id="optTheme"' + (state.theme === "dark" ? " checked" : "") + '><i></i></label></div>'
      + '<div class="toggle-row"><span>Auto refresh (60s)</span><label class="toggle"><input type="checkbox" id="optAuto"' + (state.auto ? " checked" : "") + '><i></i></label></div></section>'
      + '<section class="setting-card"><h3>Export data</h3><p>CSV files with all visits for the selected range, or every account.</p>'
      + '<div class="filter-pills"><button class="btn outline sm" data-action="export" data-type="visits">⤓ Visits CSV</button><button class="btn outline sm" data-action="export" data-type="users">⤓ Users CSV</button></div></section>'
      + '<section class="setting-card"><h3>Privacy & retention</h3><p>Visits store IP address and browser user-agent. Only admins can see them.</p>'
      + '<div class="kv"><span>Retention</span><b>' + esc(d.retentionDays || 180) + ' days</b></div>'
      + '<div class="kv"><span>Analytics</span><b>' + (d.analytics === false ? "Disabled" : "Enabled") + '</b></div>'
      + '<div class="kv"><span>Bots</span><b>excluded from visitors</b></div>'
      + '<p style="margin-top:8px">Disable with <b>FP_ANALYTICS=0</b>; change retention with <b>FP_ANALYTICS_RETENTION_DAYS</b>.</p></section>'
      + '<section class="setting-card"><h3>About this console</h3><p>A standalone owner app connected to the Fluentpath API and database.</p>'
      + '<div class="kv"><span>Product</span><b>Fluentpath Control</b></div>'
      + '<div class="kv"><span>API</span><b>' + esc(state.apiBase || "this site") + '</b></div>'
      + '<div class="kv"><span>Data generated</span><b>' + esc(dateShort(d.generatedAt)) + '</b></div>'
      + '<div class="kv"><span>Range</span><b>' + (d.rangeDays || state.range) + ' days</b></div></section>'
      + "</div>";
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

  $("content").addEventListener("click", function (e) {
    var b = e.target.closest("[data-action]");
    if (!b) return;
    var a = b.dataset.action;
    if (a === "role") { e.preventDefault(); e.stopPropagation(); setRole(b.dataset.email, b.dataset.admin === "1", b); return; }
    if (a === "signout") { signOut(); return; }
    if (a === "export") { exportCsv(b.dataset.type); return; }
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
  });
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
