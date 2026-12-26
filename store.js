(function () {
  var C = window.STORE_CONFIG || {}, KEY = "st_data_v2";
  var DEF = window.STORE_DEFAULT || { settings: {}, shipping: [], products: [] };
  var LOOKS = { gold: "#d4af37", silver: "#c9ccd3", crimson: "#d63b4b", emerald: "#2fbf8a", ice: "#5fbcff", rose: "#e58fb3" };

  function slug(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g, "-").replace(/^-+|-+$/g, "") || "all-items"; }
  function hexOk(h) { return /^#[0-9a-f]{6}$/i.test(String(h || "").trim()); }
  function rgb(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function mix(h, white, k) {
    var a = rgb(h), t = white ? 255 : 0;
    return "#" + a.map(function (v) { return ("0" + Math.round(v + (t - v) * k).toString(16)).slice(-2); }).join("");
  }
  function prefixOf(name) {
    var l = String(name || "").toUpperCase().replace(/[^A-Z]/g, "");
    return l.length >= 2 ? l.slice(0, 3) : "ST";
  }
  function sizesFor(p) {
    var s = (p.sizes || []).filter(Boolean);
    if (s.length) return s;
    return p.type === "pants" ? ["30", "32", "34", "36"] : ["S", "M", "L", "XL"];
  }
  function parseOut(t) {
    t = String(t || "").trim();
    if (!t) return undefined;
    if (t.toLowerCase() === "all") return true;
    return t.split(",").map(function (x) { return x.trim(); }).filter(Boolean).join(",") || undefined;
  }

  window.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  window.brandify = function () {
    var n = window.STORE.name, T = "{{NAME}}";
    if (document.title.indexOf(T) >= 0) document.title = document.title.split(T).join(n);
    Array.prototype.forEach.call(document.querySelectorAll("meta[content]"), function (m) { var c = m.getAttribute("content"); if (c.indexOf(T) >= 0) m.setAttribute("content", c.split(T).join(n)); });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null), x;
    while ((x = w.nextNode())) {
      if (x.nodeType === 3) { if (x.nodeValue.indexOf(T) >= 0 && x.parentNode.nodeName !== "SCRIPT") x.nodeValue = x.nodeValue.split(T).join(n); }
      else ["aria-label", "title", "alt", "placeholder"].forEach(function (a) { var v = x.getAttribute(a); if (v && v.indexOf(T) >= 0) x.setAttribute(a, v.split(T).join(n)); });
    }
  };

  function build(d) {
    var s = d.settings || {}, name = String(s.name || C.brand || "My Store").trim() || "My Store";
    var look = String(s.look || "gold").trim().toLowerCase(), accent = LOOKS[look];
    if (!accent && hexOk(s.accent)) accent = String(s.accent).trim();
    if (!accent) accent = LOOKS.gold;
    var g1, g2;
    if (accent.toLowerCase() === LOOKS.gold) { g1 = "#f1d98a"; g2 = "#8a6d17"; } else { g1 = mix(accent, true, .5); g2 = mix(accent, false, .4); }
    var st = document.documentElement.style;
    st.setProperty("--gold", accent); st.setProperty("--ac", accent); st.setProperty("--gold2", g1); st.setProperty("--gold3", g2);
    st.setProperty("--g1", g1); st.setProperty("--g2", g2);
    st.setProperty("--gr", rgb(accent).join(",")); st.setProperty("--g1r", rgb(g1).join(","));
    window.ST_PAL = [accent, g1, "#ffffff", mix(accent, true, .75), mix(accent, true, .25)];

    window.STORE = {
      name: name, nameAr: String(s.nameAr || "").trim(), tagline: String(s.tagline || "").trim(), announce: String(s.announce || "").trim(),
      about: String(s.about || "").trim(), delivery: String(s.delivery || "").trim(), exchange: String(s.exchange || "7").trim(),
      freeShip: Number(s.freeShip) || 0, prefix: prefixOf(name), accent: accent, look: look
    };
    window.WHATSAPP_NUMBER = String(s.whatsapp || C.whatsapp || "").replace(/\D/g, "");
    var ig = String(s.instagram || "").trim();
    window.INSTAGRAM = /^https:\/\//i.test(ig) ? ig : "";
    window.ANNOUNCEMENT = window.STORE.announce;
    window.ORDER_ENDPOINT = C.demo ? "https://demo.invalid/exec" : String(C.endpoint || "").trim();
    window.CART_KEY = "st_cart_v2";

    var cats = {}, ar = {};
    window.CATEGORIES = cats;
    window.products = [];
    (d.products || []).forEach(function (p) {
      var cat = slug(p.category);
      if (!cats[cat]) cats[cat] = { title: p.category || "All items", sizes: [], defaultSize: "M" };
      if (p.categoryAr && p.category) ar[p.category] = p.categoryAr;
      var type = p.type === "pants" ? "pants" : (p.type === "tee" ? "tee" : "hoodie");
      var o = {
        id: isNaN(+p.id) ? p.id : +p.id, cat: cat, type: type, name: p.name, price: Math.round(+p.price || 0),
        oldPrice: +p.oldPrice || 0, badge: p.badge || "", desc: p.desc || "", sizes: sizesFor({ sizes: p.sizes, type: type }),
        sizeChart: p.sizeChart || "",
        colors: (p.colors || []).map(function (c) {
          var key = String(c.key || "").trim(), x = { name: c.name, hex: hexOk(c.hex) ? c.hex : "#888888", img: "h-" + key + ".webp" };
          if (c.back !== false) x.back = "n-" + key + "-back.webp";
          if (c.worn !== false) { x.mq = key; if (c.sides) x.side = key; }
          var out = parseOut(c.out); if (out !== undefined) x.out = out;
          return x;
        })
      };
      if (!o.colors.length) return;
      if (p.nameAr) ar[p.name] = p.nameAr;
      if (p.descAr && p.desc) ar[p.desc] = p.descAr;
      o.color = o.colors[0].hex;
      window.products.push(o);
    });
    Object.keys(cats).forEach(function (k) {
      var first = window.products.filter(function (p) { return p.cat === k; })[0];
      if (first) { cats[k].sizes = first.sizes; cats[k].defaultSize = defSize(first); }
    });
    var fees = {}, zones = {};
    (d.shipping || []).forEach(function (r) {
      fees[r.name] = Number(r.fee);
      if (r.nameAr) ar[r.name] = r.nameAr;
      (zones[r.fee] = zones[r.fee] || []).push(r.name);
    });
    window.SHIPPING_FEE = fees;
    window.SHIPPING_ZONES = Object.keys(zones).map(Number).sort(function (a, b) { return a - b; }).map(function (f) { return { fee: f, names: zones[f] }; });
    if (s.nameAr) ar[name] = s.nameAr;
    if (s.taglineAr && s.tagline) ar[s.tagline] = s.taglineAr;
    if (s.announceAr && s.announce) ar[s.announce] = s.announceAr;
    if (s.aboutAr && s.about) ar[s.about] = s.aboutAr;
    window.STORE_AR = ar;
  }
  function defSize(p) {
    var L = window.sizesOf ? window.sizesOf(p) : p.sizes;
    return L.indexOf("M") >= 0 ? "M" : (L.indexOf("32") >= 0 ? "32" : L[Math.floor((L.length - 1) / 2)]);
  }
  window.sizesOf = function (p) { return p.sizes && p.sizes.length ? p.sizes : ((window.CATEGORIES[p.cat] || {}).sizes || ["S", "M", "L", "XL"]); };
  window.defSize = defSize;

  function sig(d) { try { return JSON.stringify([d.settings, d.shipping, d.products]); } catch (e) { return ""; } }
  var cached = null;
  try { cached = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
  var cur = cached && cached.products && cached.products.length ? cached : DEF;
  var forced = (location.search.match(/[?&]look=([a-z0-9#]+)/i) || [])[1];
  if (C.demo && forced) { cur = JSON.parse(JSON.stringify(cur)); cur.settings = cur.settings || {}; cur.settings.look = forced; try { sessionStorage.setItem("st_look", forced); } catch (e) {} }
  else if (C.demo) { try { var fl = sessionStorage.getItem("st_look"); if (fl) { cur = JSON.parse(JSON.stringify(cur)); cur.settings = cur.settings || {}; cur.settings.look = fl; } } catch (e) {} }
  build(cur);

  if (C.demo && window.fetch) {
    var realFetch = window.fetch.bind(window);
    window.fetch = function (u, o) {
      u = String(u);
      if (u.indexOf("https://demo.invalid/") !== 0) return realFetch(u, o);
      var out = { ok: true };
      var m = /[?&]code=([^&]+)/.exec(u);
      if (m) {
        var code = decodeURIComponent(m[1]).toUpperCase(), hit = (DEF.codes || []).filter(function (c) { return c.code === code; })[0];
        out = hit ? { ok: true, valid: true, code: hit.code, type: hit.type, value: hit.value, min: hit.min } : { ok: true, valid: false };
      } else if (/[?&]mine=/.test(u)) out = { ok: true, orders: [] };
      else if (/[?&]track=/.test(u)) out = { ok: true, found: false };
      return Promise.resolve({ json: function () { return Promise.resolve(out); } });
    };
  }
  if (C.endpoint && window.fetch && !C.demo) {
    window.addEventListener("load", function () {
      var ctl = window.AbortController ? new AbortController() : null;
      var tm = setTimeout(function () { if (ctl) ctl.abort(); }, 9000);
      fetch(C.endpoint + "?store=1", ctl ? { signal: ctl.signal } : {})
        .then(function (r) { return r.json(); })
        .then(function (j) {
          clearTimeout(tm);
          if (!j || !j.ok || !Array.isArray(j.products)) return;
          var fresh = { settings: j.settings, shipping: j.shipping, products: j.products };
          try { localStorage.setItem(KEY, JSON.stringify(fresh)); } catch (e) { return; }
          if (sig(fresh) === sig(cur)) return;
          var onIntro = /(\/|index\.html)$/.test(location.pathname);
          var busy = document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
          try {
            if (!onIntro && !busy && performance.now() < 9000 && !sessionStorage.getItem("st_reload")) { sessionStorage.setItem("st_reload", "1"); location.reload(); }
          } catch (e) {}
        })
        .catch(function () {});
    });
  }
})();
