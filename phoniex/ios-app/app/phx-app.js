/* PHONIEX AI iPhone app layer. Loaded first on every page, only inside the app (never on the website).
   1. Sends /api/... calls to the live PHONIEX server (the app's pages are bundled, the AI runs on the server).
   2. Turns reminders into real iPhone notifications, scheduled on the phone, so they arrive even when
      the app is closed. Still at most 3 alerts per appointment or reminder. */
(function () {
  var API_BASE = "https://phoniexintelligence.com";
  var cap = window.Capacitor;
  var native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  if (!native) return;
  document.documentElement.classList.add("phx-app");
  // Keep the top bar and side menu clear of the iPhone notch / Dynamic Island.
  var st = document.createElement("style");
  st.textContent = "html.phx-app .top{padding-top:calc(12px + env(safe-area-inset-top))}html.phx-app .side{padding-top:calc(14px + env(safe-area-inset-top))}";
  document.head.appendChild(st);

  // 1. API calls go to the live server.
  var f = window.fetch.bind(window);
  window.fetch = function (input, init) {
    if (typeof input === "string" && input.indexOf("/api/") === 0) input = API_BASE + input;
    return f(input, init);
  };

  // 2. Native reminders.
  var LN = cap.Plugins && cap.Plugins.LocalNotifications;
  if (!LN) return;
  var granted = false;
  LN.checkPermissions().then(function (p) { granted = p.display === "granted"; Shim.permission = granted ? "granted" : p.display === "denied" ? "denied" : "default"; }).catch(function () {});

  // The pages use the browser Notification API; in the app it is answered by iOS instead.
  function Shim() {} // showing is done by the scheduled iPhone notification, so this is a no-op
  Shim.permission = "default";
  Shim.requestPermission = function () {
    return LN.requestPermissions().then(function (p) {
      granted = p.display === "granted";
      Shim.permission = granted ? "granted" : "denied";
      resync();
      return Shim.permission;
    });
  };
  window.Notification = Shim;

  var LEAD = { 0: ["Now", "الحين"], 15: ["In 15 min", "باقي ربع ساعة"], 60: ["In 1 hour", "باقي ساعة"], 120: ["In 2 hours", "باقي ساعتين"], 1440: ["Tomorrow", "باچر"] };
  var AR = /[؀-ۿ]/;
  function id(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h) || 1; }
  function when(d) { return d.toLocaleString((document.documentElement.lang || "").indexOf("ar") === 0 ? "ar-AE" : "en-GB", { timeZone: "Asia/Dubai", weekday: "short", hour: "2-digit", minute: "2-digit" }); }

  window.PHX_onItems = function (list) {
    if (!granted || !Array.isArray(list)) return;
    var now = Date.now(), out = [];
    list.forEach(function (x) {
      var o = x.it.data || {}, ar = AR.test(o.title || "");
      var alerts = (o.alerts && o.alerts.length ? o.alerts : [0]).slice().sort(function (a, b) { return b - a; }).slice(0, 3);
      alerts.forEach(function (a) {
        var at = x.s.getTime() - a * 60000;
        if (at <= now + 5000) return;
        var lead = (LEAD[a] || ["In " + a + " min", "باقي " + a + " دقيقة"])[ar ? 1 : 0];
        out.push({
          id: id(x.it.id + "|" + x.s.getTime() + "|" + a),
          title: (x.it.type === "appointment" ? "📅 " : "⏰ ") + (o.title || "PHONIEX"),
          body: lead + " · " + when(x.s) + (o.with ? " · " + o.with : "") + (o.place ? " · " + o.place : ""),
          schedule: { at: new Date(at), allowWhileIdle: true },
          extra: { url: "/assistant.html#upcoming" },
        });
      });
    });
    out.sort(function (a, b) { return a.schedule.at - b.schedule.at; });
    out = out.slice(0, 60); // iOS keeps up to 64 pending notifications per app
    LN.getPending().then(function (p) {
      var old = (p.notifications || []).map(function (n) { return { id: n.id }; });
      return old.length ? LN.cancel({ notifications: old }) : null;
    }).then(function () { return out.length ? LN.schedule({ notifications: out }) : null; }).catch(function () {});
  };

  function resync() { try { if (typeof window.PHX_upcoming === "function") window.PHX_onItems(window.PHX_upcoming()); } catch (_) {} }
  window.addEventListener("load", function () { setTimeout(resync, 300); });
  LN.addListener("localNotificationActionPerformed", function (e) {
    var url = (e && e.notification && e.notification.extra && e.notification.extra.url) || "/assistant.html#upcoming";
    if (location.pathname + location.hash !== url) location.href = url;
  });
})();
