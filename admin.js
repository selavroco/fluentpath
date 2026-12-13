/* Fluentpath Control — standalone owner console */
(function () {
  "use strict";

  var API_KEY = "fp.apiBase";
  var state = {
    apiBase: "", csrf: "", email: "", admin: false, data: null,
    tab: "overview", visitFilter: "all", peopleFilter: "all", updatedAt: 0
  };
  var TITLES = {
    overview: ["OWNER CONSOLE", "Overview"],
    visitors: ["AUDIENCE", "Visitors"],
    people: ["ACCOUNTS", "People"],
    sessions: ["ACCESS", "Sessions"],
    settings: ["CONFIGURATION", "Settings"]
  };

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

  /* ---------- boot ---------- */
  function init() {
    state.apiBase = resolveBase();
    $("apiBaseInput").value = storedBase();
    if (!state.apiBase) { showGate("Set the API server URL to connect this console."); return; }
    if (/\.github\.io$/.test(location.hostname) && !storedBase()) {
      showGate("Set your API server URL in Server settings to connect the dashboard.");
      return;
    }
    api("/api/session").then(readJson).then(function (x) {
      if (x.authenticated && x.user && x.user.admin) {
        state.csrf = x.csrf; state.email = x.user.email; enter();
      } else if (x.authenticated) {
        showGate("Signed in as " + x.user.email + " — this account is not an admin.");
      } else {
        showGate();
      }
    }).catch(function (e) { showGate(e.message || "Could not reach the server."); });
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
  function isLocalHost() { return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname); }
  function localShortcutAvailable() {
    if (!isLocalHost()) return false;
    var b = storedBase();
    return !b || /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(b);
  }
  function enter() {
    $("gate").hidden = true;
    $("app").hidden = false;
    $("ownerEmail").textContent = state.email;
    $("ownerAvatar").textContent = String(state.email || "F").charAt(0).toUpperCase();
    load();
  }

  /* ---------- data ---------- */
  function load(silent) {
    if (!silent) $("content").innerHTML = '<div class="loading">Loading live data…</div>';
    api("/api/admin/overview").then(readJson).then(function (d) {
      state.data = d;
      state.updatedAt = Date.now();
      render();
    }).catch(function (e) {
      if (/Owner access|403/i.test(e.message)) { showGate("Owner access only."); return; }
      if (!silent) $("content").innerHTML = empty(e.message || "Could not load the dashboard.");
    });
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
        state.csrf = ""; state.email = ""; state.data = null;
        showGate();
      });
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
    $("footNote").textContent = state.updatedAt
      ? "Updated " + shortAgo(new Date(state.updatedAt).toISOString()) + " ago · data lives in the Fluentpath server database" + (d.retentionDays ? " · visits kept " + d.retentionDays + " days" : "")
      : "";
  }

  function kpi(label, value, sub, icon, tone) {
    return '<article class="kpi" data-tone="' + tone + '"><span class="kpi-ico">' + icon + '</span>'
      + '<span class="kpi-label">' + esc(label) + '</span><b>' + esc(value) + '</b><small>' + esc(sub) + "</small></article>";
  }
  function overviewView(d) {
    var t = d.totals || {}, today = d.today || {}, daily = d.daily || [];
    var users = d.users || [], visits = d.recentVisits || [];
    var max = Math.max.apply(null, daily.map(function (x) { return x.visits || 0; }).concat([1]));
    var peak = daily.reduce(function (a, x) { return (x.visits || 0) > (a.visits || 0) ? x : a; }, { day: "", visits: 0 });
    var bars = daily.map(function (x) {
      var h = Math.max(2, Math.round((x.visits || 0) / max * 100));
      return '<div class="chart-col" title="' + esc(x.day) + " · " + x.visits + " visits · " + x.visitors + " visitors · " + x.signups + ' sign-ups"><i style="height:' + h + '%"></i><span>' + dayLabel(x.day) + "</span></div>";
    }).join("");
    var kpis = [
      kpi("Visits today", num(today.visits), "page loads", "◉", "coral"),
      kpi("Visitors today", num(today.visitors), "unique devices", "◎", "purple"),
      kpi("Registered users", num(t.users), "+" + num(today.signups) + " today", "👤", "green"),
      kpi("Active sessions", num(t.activeSessions), "signed in", "↻", "blue"),
      kpi("Total visits", num(t.visits), "since launch", "▦", "amber"),
      kpi("Unique visitors", num(t.visitors), "all time", "✦", "slate")
    ].join("");
    return '<div class="kpi-grid">' + kpis + "</div>"
      + '<section class="card"><div class="card-head"><div><h2>Visits · last 14 days</h2><p>Page loads recorded by the server</p></div><span class="pill">' + num(t.visits) + " total</span></div>"
      + '<div class="chart">' + bars + "</div>"
      + '<div class="chart-foot"><span>Today: <b>' + num(today.visits) + "</b> visits · <b>" + num(today.visitors) + "</b> visitors</span><span>Sign-ups today: <b>" + num(today.signups) + "</b></span><span>Peak day: <b>" + esc(peak.day ? dayLabel(peak.day) + " · " + peak.visits : "—") + "</b></span></div></section>"
      + '<div class="grid-2">'
      + '<section class="card"><div class="card-head"><div><h2>Latest activity</h2><p>The newest page loads</p></div><button class="btn ghost sm" data-action="go" data-tab="visitors">View all →</button></div>'
      + (visits.slice(0, 8).map(function (v) { return visitRow(v, "overview"); }).join("") || empty("No visits yet.")) + "</section>"
      + '<section class="card"><div class="card-head"><div><h2>Newest accounts</h2><p>Registrations and roles</p></div><button class="btn ghost sm" data-action="go" data-tab="people">Manage →</button></div>'
      + (users.slice(0, 6).map(personRow).join("") || empty("No accounts yet.")) + "</section></div>";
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
    var search = (u.email + " " + u.role).toLowerCase();
    return '<div class="person" data-row-scope="people" data-row="' + esc(search) + '">'
      + '<div class="person-top"><b>' + esc(u.email) + "</b>" + pill(u.role) + "</div>"
      + '<div class="person-meta"><span>Joined ' + esc(dateShort(u.joined)) + "</span><span>" + num(u.attempts) + " attempts</span>"
      + (u.avgBand ? "<span>avg band " + esc(u.avgBand) + "</span>" : "")
      + "<span>Last sign-in " + esc(timeAgo(u.lastSession)) + "</span></div>" + action + "</div>";
  }

  function visitorsView(d) {
    var all = d.recentVisits || [];
    var list = all.filter(function (v) {
      return state.visitFilter === "all" || (state.visitFilter === "signed" ? !!v.email : !v.email);
    });
    var signed = all.filter(function (v) { return !!v.email; }).length;
    return '<div class="toolbar">'
      + '<label class="search"><span>⌕</span><input data-search="visits" placeholder="Search email, IP, device or source…"></label>'
      + '<div class="filter-pills">'
      + ["all", "signed", "guest"].map(function (k) {
        var label = k === "all" ? "All " + all.length : k === "signed" ? "Signed in " + signed : "Guests " + (all.length - signed);
        return '<button data-action="visit-filter" data-value="' + k + '" class="' + (state.visitFilter === k ? "active" : "") + '">' + label + "</button>";
      }).join("") + "</div></div>"
      + '<section class="card"><div class="card-head"><div><h2>Recent visits</h2><p>Newest first · IP and browser are stored by the server</p></div><span class="pill">latest ' + all.length + "</span></div>"
      + (list.map(function (v) { return visitRow(v, "visits"); }).join("") || empty("No visits match this filter.")) + "</section>";
  }

  function peopleView(d) {
    var all = d.users || [];
    var list = all.filter(function (u) {
      if (state.peopleFilter === "all") return true;
      if (state.peopleFilter === "admin") return u.admin;
      return u.role === "learner";
    });
    var admins = all.filter(function (u) { return u.admin; }).length;
    return '<div class="toolbar">'
      + '<label class="search"><span>⌕</span><input data-search="people" placeholder="Search account or role…"></label>'
      + '<div class="filter-pills">'
      + ["all", "admin", "learner"].map(function (k) {
        var label = k === "all" ? "All " + all.length : k === "admin" ? "Admins " + admins : "Learners " + (all.length - admins);
        return '<button data-action="people-filter" data-value="' + k + '" class="' + (state.peopleFilter === k ? "active" : "") + '">' + label + "</button>";
      }).join("") + "</div></div>"
      + '<section class="card"><div class="card-head"><div><h2>Accounts</h2><p>Grant admin access to people you trust</p></div><span class="pill">' + all.length + " accounts</span></div>"
      + (list.map(personRow).join("") || empty("No accounts match this filter.")) + "</section>";
  }

  function sessionsView(d) {
    var t = d.totals || {};
    var list = d.recentSessions || [];
    return '<div class="kpi-grid">'
      + kpi("Active sessions", num(t.activeSessions), "30-day sessions", "↻", "blue")
      + kpi("Registered users", num(t.users), "accounts on this server", "👤", "green")
      + kpi("Recent sign-ins", num(list.length), "latest activity", "◉", "purple")
      + "</div>"
      + '<section class="card"><div class="card-head"><div><h2>Recent sign-ins</h2><p>Each row is a session created by signing in</p></div></div>'
      + (list.map(function (s) {
        return '<div class="row"><span class="dot"></span><div class="row-main"><b>' + esc(s.email) + "</b><small>" + esc(dateShort(s.created_at)) + " · " + esc(shortAgo(s.created_at)) + "</small></div></div>";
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
      + '<section class="setting-card"><h3>Privacy & retention</h3><p>Visits store the IP address and browser user-agent. Only admins can see them.</p>'
      + '<div class="kv"><span>Retention</span><b>' + esc(d.retentionDays || 180) + ' days</b></div>'
      + '<div class="kv"><span>Analytics</span><b>' + (d.analytics === false ? "Disabled" : "Enabled") + '</b></div>'
      + '<p style="margin-top:8px">Disable with <b>FP_ANALYTICS=0</b>; change retention with <b>FP_ANALYTICS_RETENTION_DAYS</b>.</p></section>'
      + '<section class="setting-card"><h3>About this console</h3><p>A standalone owner app connected to the Fluentpath API and database.</p>'
      + '<div class="kv"><span>Product</span><b>Fluentpath Control</b></div>'
      + '<div class="kv"><span>API</span><b>' + esc(state.apiBase || "this site") + '</b></div>'
      + '<div class="kv"><span>Data generated</span><b>' + esc(dateShort(d.generatedAt)) + '</b></div></section>'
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
      state.csrf = x.csrf; state.email = x.user.email; enter();
    }).catch(function (err) { showGate(err.message || "Could not sign in."); })
      .finally(function () { btn.disabled = false; });
  });
  $("localOwnerBtn").addEventListener("click", function () {
    var b = $("localOwnerBtn");
    b.disabled = true;
    api("/api/admin/local-owner", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })
      .then(readJson).then(function (x) { state.csrf = x.csrf; state.email = x.user.email; enter(); })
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
  $("refreshBtn").addEventListener("click", function () { load(); });
  $("signOut").addEventListener("click", signOut);

  $("content").addEventListener("click", function (e) {
    var b = e.target.closest("[data-action]");
    if (!b) return;
    var a = b.dataset.action;
    if (a === "role") { setRole(b.dataset.email, b.dataset.admin === "1", b); return; }
    if (a === "signout") { signOut(); return; }
    if (a === "go") {
      state.tab = b.dataset.tab;
      document.querySelectorAll("#sideNav [data-tab]").forEach(function (x) { x.classList.toggle("active", x.dataset.tab === state.tab); });
      render(); return;
    }
    if (a === "visit-filter") { state.visitFilter = b.dataset.value; render(); return; }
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
    if (!e.target.matches("[data-search]")) return;
    var q = e.target.value.trim().toLowerCase();
    var scope = e.target.dataset.search;
    document.querySelectorAll('[data-row-scope="' + scope + '"]').forEach(function (row) {
      row.hidden = !!q && (row.dataset.row || "").indexOf(q) < 0;
    });
  });

  setInterval(function () {
    if (state.data && state.tab === "overview" && document.visibilityState === "visible") load(true);
  }, 60000);

  init();
})();
