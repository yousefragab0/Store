(function () {
  "use strict";
  var CFG = window.STORE_CONFIG || {};
  var NS = "st:" + location.pathname.replace(/[^/]*$/, "") + ":";
  function ls(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(NS + k);
      if (v === null) localStorage.removeItem(NS + k); else localStorage.setItem(NS + k, v);
    } catch (e) {}
    return null;
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  var AR = {
    "Shop": "المتجر", "All": "الكل", "About": "من نحن", "Track order": "تتبع الطلب", "Cart": "السلة", "Info": "معلومات",
    "Shop now": "تسوق الآن", "Try it on": "جرّبه", "Clear": "امسح", "Tap the person icon to try a piece on": "دوس على أيقونة الشخص عشان تجرب القطعة", "New": "جديد", "Sale": "خصم", "Sold out": "نفدت الكمية", "Add to cart": "أضف للسلة",
    "Added to your cart": "اتضافت للسلة", "View cart": "شوف السلة", "Size": "المقاس", "Color": "اللون", "Quantity": "الكمية",
    "Pick a size": "اختار المقاس", "Pick a color": "اختار اللون", "This piece is sold out": "القطعة دي خلصت",
    "Your cart": "سلتك", "Your cart is empty.": "سلتك فاضية.", "Start shopping": "ابدأ التسوق", "Remove": "شيل",
    "Items": "القطع", "Delivery": "الشحن", "Total": "الإجمالي", "Choose your governorate": "اختار محافظتك",
    "Full name": "الاسم بالكامل", "Phone (e.g. 01012345678)": "رقم التليفون (مثال 01012345678)",
    "Email (optional, we send you a copy)": "الإيميل (اختياري، هنبعتلك نسخة)", "Governorate": "المحافظة",
    "Delivery address": "عنوان التوصيل", "Place order": "اطلب دلوقتي", "Sending...": "جاري الإرسال...",
    "Please enter your name.": "اكتب اسمك من فضلك.", "Please enter a valid Egyptian phone number.": "اكتب رقم تليفون مصري صحيح.",
    "That email does not look right. Leave it empty if you prefer.": "الإيميل شكله غلط. سيبه فاضي لو تحب.",
    "Please choose your governorate.": "اختار محافظتك من فضلك.", "Please enter your delivery address.": "اكتب عنوان التوصيل من فضلك.",
    "Some pieces in your cart are sold out. Remove them to continue.": "فيه قطع في السلة خلصت. شيلها عشان تكمل.",
    "Your order was just sent. Please wait a minute before sending another.": "طلبك لسه مبعوت. استنى دقيقة قبل ما تبعت طلب تاني.",
    "We could not send your order. Please try again, or send it on WhatsApp.": "معرفناش نبعت طلبك. جرب تاني أو ابعته على واتساب.",
    "Order via WhatsApp": "اطلب عن طريق واتساب", "Send it on WhatsApp instead": "ابعته على واتساب بدل كده",
    "Your order number is": "رقم طلبك", "Your order is ready in WhatsApp.": "طلبك جاهز في واتساب.",
    "Press send there and we will confirm it with you. Nothing is ordered until you send the message.": "دوس إرسال هناك وهنأكد معاك. مفيش طلب بيتسجل قبل ما تبعت الرسالة.",
    "Thank you, your order is in.": "شكرًا، طلبك وصلنا.", "Order number": "رقم الطلب",
    "You pay when it arrives.": "بتدفع لما الطلب يوصلك.", "A copy is on its way to your email.": "نسخة في طريقها لإيميلك.",
    "Track my order": "تتبع طلبي", "Keep shopping": "كمل تسوق", "SOLD OUT, please remove it": "خلصت، شيلها من فضلك",
    "You already ordered with this number:": "إنت طلبت قبل كده بنفس الرقم ده:",
    "Open Track order and enter your full order number to see the details.": "افتح تتبع الطلب واكتب رقم طلبك كامل عشان تشوف التفاصيل.",
    "Received": "تم الاستلام", "Confirmed": "تم التأكيد", "On its way": "في الطريق", "Delivered": "تم التسليم", "Cancelled": "اتلغى",
    "Order number (e.g. ST-AB12CD)": "رقم الطلب (مثال ST-AB12CD)", "Phone you ordered with": "رقم التليفون اللي طلبت بيه",
    "Track": "تتبع", "We could not find that order. Check the order number and the phone number.": "مالقيناش الطلب ده. اتأكد من رقم الطلب ورقم التليفون.",
    "Something went wrong. Please try again.": "حصلت مشكلة. جرب تاني.", "Message from the store": "رسالة من المتجر",
    "Your order": "طلبك", "Loading...": "جاري التحميل...", "Could not load the store. Check your connection and refresh.": "معرفناش نحمّل المتجر. اتأكد من النت وحدّث الصفحة.",
    "Nothing here yet.": "مفيش حاجة هنا لسه.", "Delivery & returns": "الشحن والاسترجاع", "Contact": "تواصل معانا",
    "Delivery fees": "أسعار الشحن", "Delivery time": "مدة التوصيل", "Exchange": "الاستبدال", "Privacy": "الخصوصية",
    "Back to shop": "رجوع للمتجر", "Page not found": "الصفحة مش موجودة", "That page does not exist.": "الصفحة دي مش موجودة.",
    "Chat on WhatsApp": "كلمنا على واتساب", "Follow us on Instagram": "تابعنا على إنستجرام",
    "All rights reserved.": "جميع الحقوق محفوظة.", "Size guide": "جدول المقاسات", "You may also like": "ممكن يعجبك كمان",
    "Discount code": "كود الخصم", "Apply": "تطبيق", "Discount": "خصم", "Free": "مجانًا", "You get free delivery": "مبروك، الشحن عليك مجاني",
    "That code is not valid.": "الكود ده مش صالح.", "Spend at least": "اشتري بـ", "to use this code.": "على الأقل عشان تستخدم الكود.", "Code applied": "اتطبق الكود", "Cash on delivery": "الدفع عند الاستلام", "pcs": "قطعة"
  };
  var GOVAR = { "Cairo": "القاهرة", "Giza": "الجيزة", "Alexandria": "الإسكندرية", "Qalyubia": "القليوبية", "Sharqia": "الشرقية", "Dakahlia": "الدقهلية", "Beheira": "البحيرة", "Gharbia": "الغربية", "Monufia": "المنوفية", "Kafr El Sheikh": "كفر الشيخ", "Damietta": "دمياط", "Port Said": "بورسعيد", "Ismailia": "الإسماعيلية", "Suez": "السويس", "Fayoum": "الفيوم", "Beni Suef": "بني سويف", "Minya": "المنيا", "Asyut": "أسيوط", "Sohag": "سوهاج", "Qena": "قنا", "Luxor": "الأقصر", "Aswan": "أسوان", "Red Sea": "البحر الأحمر", "New Valley": "الوادي الجديد", "Matrouh": "مطروح", "North Sinai": "شمال سيناء", "South Sinai": "جنوب سيناء" };

  var data = null, lang = ls("lang") === "ar" ? "ar" : "en", pageDraw = null, pageTitle = "";
  var S = window.S = { esc: esc, ls: ls, CFG: CFG };

  S.lang = function () { return lang; };
  S.t = function (s) { return lang === "ar" && AR[s] ? AR[s] : s; };
  S.settings = function () {
    var st = (data && data.settings) || {};
    if (CFG.demo) { st = Object.assign({}, st); var ds = ls("d_style"), dt = ls("d_theme"), dl = ls("d_layout"); if (ds) st.style = ds; if (dt) st.theme = dt; if (dl) st.layout = dl; }
    return st;
  };
  S.products = function () { return (data && data.products) || []; };
  S.shipping = function () { return (data && data.shipping) || []; };
  S.byId = function (id) { return S.products().filter(function (p) { return p.id === String(id); })[0]; };
  S.govName = function (g) { return lang === "ar" ? (g.nameAr || GOVAR[g.name] || g.name) : g.name; };
  S.pname = function (p) { return lang === "ar" && p.nameAr ? p.nameAr : p.name; };
  S.pcat = function (p) { return lang === "ar" && p.categoryAr ? p.categoryAr : p.category; };
  S.pdesc = function (p) { return lang === "ar" && p.descAr ? p.descAr : p.desc; };
  S.sname = function () { var s = S.settings(); return (lang === "ar" && s.nameAr) || s.name || "Store"; };
  S.pick = function (key) { var s = S.settings(); return (lang === "ar" && s[key + "Ar"]) || s[key] || ""; };
  S.fmt = function (n) {
    var cur = S.settings().currency || "EGP", v = Number(n).toLocaleString("en-US");
    return lang === "ar" && cur === "EGP" ? v + " ج.م" : cur + " " + v;
  };
  S.img = function (name) { return !name ? "" : (/^(https?:)?\/\//.test(name) || name.charAt(0) === "/") ? name : "img/" + name; };
  S.sizesOf = function (p) { return p.sizes && p.sizes.length ? p.sizes : ["-"]; };
  S.colorsOf = function (p) { return p.colors && p.colors.length ? p.colors : ["-"]; };
  S.isOut = function (p, color, size) {
    var t = String(p.out || "").toLowerCase().split(",").map(function (x) { return x.trim(); }).filter(Boolean);
    for (var i = 0; i < t.length; i++) {
      var q = t[i].split(":");
      if (q.length === 1) { if (q[0] === "all" || q[0] === String(size).toLowerCase()) return true; }
      else if (q[0].trim() === String(color).toLowerCase() && (q[1].trim() === "all" || q[1].trim() === String(size).toLowerCase())) return true;
    }
    return false;
  };
  S.allOut = function (p) {
    var cs = S.colorsOf(p), ss = S.sizesOf(p);
    for (var i = 0; i < cs.length; i++) for (var j = 0; j < ss.length; j++) if (!S.isOut(p, cs[i], ss[j])) return false;
    return true;
  };

  S.freeFrom = function () { return Number(S.settings().freeShip) || 0; };
  S.discountOf = function (c, sub) {
    if (!c || sub < (c.min || 0)) return 0;
    return c.type === "percent" ? Math.round(sub * c.value / 100) : Math.min(c.value, sub);
  };
  S.feeFor = function (fee, subAfter) { var f = S.freeFrom(); return f > 0 && subAfter >= f ? 0 : fee; };

  S.rawCodes = function () { return (data && data.codes) || []; };
  S.getCart = function () {
    try { return (JSON.parse(ls("cart") || "[]") || []).filter(function (i) { return S.byId(i.id); }); } catch (e) { return []; }
  };
  S.saveCart = function (c) { ls("cart", JSON.stringify(c)); badge(); };
  S.count = function () { return S.getCart().reduce(function (s, i) { return s + i.qty; }, 0); };
  S.add = function (id, size, color, qty) {
    var c = S.getCart(), f = c.filter(function (i) { return i.id === id && i.size === size && i.color === color; })[0];
    if (f) f.qty = Math.min(20, f.qty + qty); else c.push({ id: id, size: size, color: color, qty: qty });
    S.saveCart(c);
    var bd = document.getElementById("cartBadge");
    if (bd) { bd.classList.remove("bump"); void bd.offsetWidth; bd.classList.add("bump"); }
  };
  function badge() {
    var n = S.count(), b = document.getElementById("cartBadge");
    if (b) { b.textContent = n; b.style.display = n ? "flex" : "none"; }
  }
  S.toast = function (msg) {
    var t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(S._tt); S._tt = setTimeout(function () { t.classList.remove("show"); }, 1800);
  };
  S.title = function (t) { pageTitle = t; document.title = (t ? t + " | " : "") + S.sname(); };

  function lum(hex) {
    var h = hex.replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&");
    var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }
  function applyTheme() {
    var s = S.settings(), r = document.documentElement;
    r.classList.toggle("light", s.theme === "light");
    r.setAttribute("data-style", /^(street|minimal|soft)$/.test(s.style || "") ? s.style : "street");
    if (/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s.accent || "")) {
      r.style.setProperty("--accent", s.accent);
      r.style.setProperty("--on-accent", lum(s.accent) > 0.6 ? "#111" : "#fff");
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", s.theme === "light" ? "#ffffff" : "#0b0b0b");
  }
  function applyLang() {
    var r = document.documentElement;
    r.lang = lang; r.dir = lang === "ar" ? "rtl" : "ltr"; r.classList.toggle("ar", lang === "ar");
  }

  var ICON = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'
  };
  S.icon = ICON;

  function chrome() {
    var s = S.settings(), nav = document.getElementById("nav"), ann = document.getElementById("announce"), foot = document.getElementById("footer");
    var logo = s.logo ? '<img src="' + esc(S.img(s.logo)) + '" alt="' + esc(S.sname()) + '">' : esc(S.sname());
    var soc = "";
    if (s.instagram) soc += '<a href="' + esc(s.instagram) + '" target="_blank" rel="noopener" aria-label="Instagram">' + ICON.ig + '</a>';
    if (s.whatsapp) soc += '<a href="https://wa.me/' + esc(s.whatsapp) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ICON.wa + '</a>';
    if (nav) nav.innerHTML = '<a class="logo" href="index.html">' + logo + '</a>' +
      '<div class="links"><a href="index.html">' + S.t("Shop") + '</a><a href="info.html">' + S.t("About") + '</a><a href="track.html">' + S.t("Track order") + '</a></div>' +
      '<div class="navr"><button class="lang" type="button" aria-label="Language"><span class="l-en">EN</span><i></i><span class="l-ar">ع</span></button>' +
      '<a class="cartlink" href="cart.html" aria-label="' + S.t("Cart") + '">' + ICON.bag + '<span id="cartBadge"></span></a></div>';
    if (ann) { var a = S.pick("announce"); ann.innerHTML = a ? "<span>" + esc(a) + "</span>" : ""; ann.style.display = a ? "" : "none"; }
    if (foot) foot.innerHTML = '<div class="logo">' + logo + '</div><div class="soc">' + soc + '</div>' +
      '<div class="links2"><a href="index.html">' + S.t("Shop") + '</a><a href="info.html#about">' + S.t("About") + '</a><a href="info.html#shipping">' + S.t("Delivery & returns") + '</a><a href="info.html#contact">' + S.t("Contact") + '</a><a href="privacy.html">' + S.t("Privacy") + '</a><a href="track.html">' + S.t("Track order") + '</a></div>' +
      '<div class="copy">© ' + new Date().getFullYear() + " " + esc(S.sname()) + ". " + S.t("All rights reserved.") + "</div>";
    var lb = document.querySelector("#nav .lang");
    if (lb) lb.onclick = function () { S.setLang(lang === "ar" ? "en" : "ar"); };
    badge();
  }
  S.reveal = function () {
    var els = document.querySelectorAll(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) { Array.prototype.forEach.call(els, function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    Array.prototype.forEach.call(els, function (e, i) { e.style.transitionDelay = Math.min(i % 8, 7) * 55 + "ms"; io.observe(e); });
  };
  function demoBar() {
    if (!CFG.demo) return;
    var b = document.getElementById("demobar");
    if (!b) { b = document.createElement("div"); b.id = "demobar"; document.body.appendChild(b); }
    var st = S.settings().style, th = S.settings().theme === "light" ? "light" : "dark";
    b.innerHTML = '<span>Preview</span>' + ["street", "minimal", "soft"].map(function (k) { return '<button type="button" data-s="' + k + '"' + (st === k ? ' class="on"' : "") + ">" + k + "</button>"; }).join("") +
      '<i></i><button type="button" data-t="dark"' + (th === "dark" ? ' class="on"' : "") + '>dark</button><button type="button" data-t="light"' + (th === "light" ? ' class="on"' : "") + ">light</button>" +
      '<i></i>' + ["rack", "grid"].map(function (k) { return '<button type="button" data-l="' + k + '"' + (String(S.settings().layout || "grid") === k ? ' class="on"' : "") + ">" + k + "</button>"; }).join("");
    Array.prototype.forEach.call(b.querySelectorAll("button"), function (x) {
      x.onclick = function () { if (x.dataset.l) { ls("d_layout", x.dataset.l); S.redraw(); return; } if (x.dataset.s) ls("d_style", x.dataset.s); else ls("d_theme", x.dataset.t); applyTheme(); demoBar(); };
    });
  }
  function render() { chrome(); if (pageDraw) pageDraw(); S.title(pageTitle); S.reveal(); demoBar(); }
  S.setLang = function (l) {
    lang = l; ls("lang", l); applyLang();
    var snap = {};
    Array.prototype.forEach.call(document.querySelectorAll("input[id],select[id],textarea[id]"), function (e) { snap[e.id] = e.value; });
    render();
    Object.keys(snap).forEach(function (k) { var e = document.getElementById(k); if (e && snap[k] !== undefined && e.tagName !== "SELECT") e.value = snap[k]; else if (e && e.tagName === "SELECT") { e.value = snap[k]; } });
    window.dispatchEvent(new Event("vxlang"));
  };
  S.redraw = render;

  function fresh() {
    var url = CFG.endpoint ? CFG.endpoint + (CFG.endpoint.indexOf("?") < 0 ? "?" : "&") + "store=1" : "store.json";
    return fetch(url, { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.products || !j.settings) throw new Error("bad data");
      j.shipping = j.shipping || [];
      return j;
    });
  }

  S.start = function (draw, opt) {
    opt = opt || {};
    pageDraw = draw; pageTitle = opt.title || "";
    applyLang();
    function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
    var cached = null;
    try { cached = JSON.parse(ls("data")); } catch (e) {}
    function show() { applyTheme(); render(); }
    function take(j, rerender) {
      var s = JSON.stringify(j);
      if (data && s === JSON.stringify(data)) return;
      data = j; ls("data", s);
      if (rerender) show(); else applyTheme();
    }
    ready(function () {
      var main = document.getElementById("main");
      if (cached && cached.products) {
        data = cached;
        if (opt.fresh) {
          var done = false;
          var go = function () { if (!done) { done = true; show(); } };
          fresh().then(function (j) { if (!done) { data = j; ls("data", JSON.stringify(j)); } go(); }, go);
          setTimeout(go, 2500);
        } else { show(); fresh().then(function (j) { take(j, true); }, function () {}); }
      } else {
        if (main) main.innerHTML = '<div class="empty">' + S.t("Loading...") + "</div>";
        fresh().then(function (j) { data = j; ls("data", JSON.stringify(j)); show(); }, function () {
          if (CFG.endpoint) {
            CFG.endpoint = ""; fresh().then(function (j) { data = j; show(); }, fail);
          } else fail();
        });
      }
      function fail() { if (main) main.innerHTML = '<div class="empty">' + S.t("Could not load the store. Check your connection and refresh.") + "</div>"; }
    });
  };

  S.celebrate = function () {
    try {
      var cv = document.createElement("canvas");
      cv.setAttribute("aria-hidden", "true");
      cv.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;z-index:9999;pointer-events:none";
      var dpr = Math.min(window.devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      document.body.appendChild(cv);
      var ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
      var acc = S.settings().accent || "#c9a24a";
      var COLORS = [acc, "#ffffff", "#ffe9a8", acc, "#f5c96a"];
      var rockets = [], sparks = [], t0 = performance.now(), last = t0, launched = 0, nextLaunch = 0, TOTAL = 8, SPAN = 3200;
      var pick = function () { return COLORS[(Math.random() * COLORS.length) | 0]; };
      var burst = function (x, y) {
        var n = W < 600 ? 60 : 90, col = pick();
        for (var i = 0; i < n; i++) {
          var a = Math.random() * Math.PI * 2, sp = (Math.random() * 0.7 + 0.3) * (W < 600 ? 190 : 260);
          sparks.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: 1.2 + Math.random() * 0.8, c: Math.random() < 0.75 ? col : pick() });
        }
      };
      var frame = function (now) {
        var dt = Math.min((now - last) / 1000, 0.05); last = now;
        var el = now - t0;
        while (launched < TOTAL && el >= nextLaunch) {
          launched++; nextLaunch += SPAN / TOTAL * (0.6 + Math.random() * 0.8);
          rockets.push({ x: W * (0.15 + Math.random() * 0.7), y: H, ty: H * (0.15 + Math.random() * 0.35), vy: -H * 1.1 });
        }
        ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = "lighter";
        rockets = rockets.filter(function (r) {
          r.y += r.vy * dt; ctx.fillStyle = "#fff1c1"; ctx.fillRect(r.x - 1.5, r.y, 3, 10);
          if (r.y <= r.ty) { burst(r.x, r.y); return false; }
          return true;
        });
        sparks = sparks.filter(function (s) {
          s.life += dt; if (s.life > s.max) return false;
          s.vy += 140 * dt; s.vx *= 0.985; s.vy *= 0.985; s.x += s.vx * dt; s.y += s.vy * dt;
          var a = 1 - s.life / s.max; ctx.globalAlpha = a; ctx.fillStyle = s.c;
          ctx.beginPath(); ctx.arc(s.x, s.y, 1.8 + a * 1.2, 0, 6.283); ctx.fill();
          return true;
        });
        ctx.globalAlpha = 1;
        if (launched < TOTAL || rockets.length || sparks.length) requestAnimationFrame(frame); else cv.remove();
      };
      requestAnimationFrame(frame);
      setTimeout(function () { if (cv.parentNode) cv.remove(); }, 9000);
    } catch (e) {}
  };

  S.statusLabel = function (st) {
    return S.t({ "new": "Received", confirmed: "Confirmed", shipped: "On its way", delivered: "Delivered", cancelled: "Cancelled" }[String(st).toLowerCase()] || "Received");
  };
  S.digits11 = function (v) {
    var d = String(v || "").replace(/\D/g, "");
    if (d.length === 12 && d.indexOf("20") === 0) d = "0" + d.slice(2);
    if (d.length === 10) d = "0" + d;
    return /^01[0125][0-9]{8}$/.test(d) ? d : "";
  };
  S.mask = function (ref) { var i = String(ref).indexOf("-"); return String(ref).slice(0, i + 1) + "\u2022\u2022\u2022\u2022" + String(ref).slice(-3); };
  S.when = function (t) {
    var d = new Date(t); if (isNaN(d)) return "";
    try { return d.toLocaleDateString(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return d.toDateString(); }
  };

  applyLang();
  try { var c0 = JSON.parse(ls("data")); if (c0 && c0.settings) { data = c0; applyTheme(); data = null; } } catch (e) {}
})();
