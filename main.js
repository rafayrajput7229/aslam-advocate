/* ===== Muhammad Aslam Advocate - main.js ===== */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };

  var SHIELD = '<svg viewBox="0 0 40 40"><path d="M20 3l14 5v10c0 9-6 16-14 19C12 34 6 27 6 18V8z"/><path d="M20 11v16M13 14h14M13 14l-3 6a3 3 0 0 0 6 0zM27 14l-3 6a3 3 0 0 0 6 0z"/></svg>';
  var IC = {
    home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    ring: '<circle cx="12" cy="15" r="6"/><path d="M9 4l3 3 3-3-1.500-2h-3z"/>',
    scale: '<path d="M12 3v18M5 21h14M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>'
  };
  var WA_SVG = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2z"/></svg>';
  var PHONE_SVG = '<svg viewBox="0 0 24 24"><path d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11 11 0 0 0 3.600.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.300.2 2.500.6 3.600a1 1 0 0 1-.25 1z"/></svg>';

  /* helpers */
  function intl(n) { return "+92" + n.replace(/\D/g, "").replace(/^0/, ""); }
  function waURL(n, text) {
    return "https://wa.me/" + intl(n).slice(1) + "?text=" + encodeURIComponent(text || "Assalam o Alaikum, I need legal help.");
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* image with graceful fallback (missing photo shows a shield, never a broken image) */
  var EXTS = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];
  window.np = function (img) {
    var src = img.getAttribute("src") || "";
    var base = src.replace(/\.[A-Za-z]+$/, "");
    var n = parseInt(img.getAttribute("data-t") || "0", 10);
    while (n < EXTS.length) {
      var next = base + "." + EXTS[n];
      n++;
      if (next !== src) { img.setAttribute("data-t", n); img.src = next; return; }
    }
    img.parentNode.classList.add("noimg");
    img.outerHTML = SHIELD;
  };
  function photo(el, src, alt) {
    el.classList.remove("noimg");
    el.innerHTML = '<img alt="' + esc(alt) + '" loading="lazy" onerror="np(this)" src="' + esc(src) + '">';
  }

  /* reveal on scroll */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function observe() {
    document.querySelectorAll(".rv:not(.in)").forEach(function (e) { io ? io.observe(e) : e.classList.add("in"); });
  }

  var main = CFG.team[0].nums[0];

  function render(l) {
    var d = T[l];
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ur" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i]").forEach(function (e) {
      if (d[e.dataset.i] !== undefined) e.textContent = d[e.dataset.i];
    });
    $("#bur").classList.toggle("on", l === "ur");
    $("#ben").classList.toggle("on", l === "en");

    /* hours / address */
    var hrs = CFG.hours[l];
    $("#tbHours").textContent = hrs;
    $("#factHours").textContent = hrs;
    $("#hours").textContent = hrs;
    var addr = CFG.address[l] || CFG.address.en;
    $("#addrBox").style.display = addr ? "block" : "none";
    $("#addr").textContent = addr;

    /* hero photo */
    photo($("#heroPf"), CFG.team[0].img, CFG.team[0].en);

    /* team */
    $("#tgrid").innerHTML = CFG.team.map(function (m, i) {
      return '<article class="mem rv' + (i ? "" : " main") + '" style="--d:' + (i * 0.1) + 's">' +
        '<div class="pf"><img alt="' + esc(m.en) + '" loading="lazy" onerror="np(this)" src="' + esc(m.img) + '"></div>' +
        '<div><h3>' + m[l] + '</h3><span class="role">' + m.role[l] + '</span>' +
        (i ? "" : "<p>" + d.ab1 + "</p>") +
        '<div class="nums">' + m.nums.map(function (n) { return '<a href="tel:' + intl(n) + '">' + n + "</a>"; }).join("") + "</div>" +
        '<div class="mb"><a class="btn btn-brass btn-sm" href="tel:' + intl(m.nums[0]) + '">' + d.call + "</a>" +
        '<a class="btn ' + (i ? "btn-green" : "btn-line") + ' btn-sm" target="_blank" rel="noopener" href="' + waURL(m.nums[0]) + '">' + d.wa + "</a></div></div></article>";
    }).join("");

    /* services */
    $("#sgrid").innerHTML = GROUPS.map(function (g, k) {
      return '<div class="grp rv" style="--d:' + ((k % 2) * 0.1) + 's"><div class="gh"><i><svg viewBox="0 0 24 24">' + IC[g.icon] + "</svg></i><h3>" + g[l] + "</h3></div>" +
        g.rows.map(function (r) {
          var msg = "Assalam o Alaikum, I need help with: " + r[0] + " / " + r[1];
          return '<a class="row" target="_blank" rel="noopener" href="' + waURL(CFG.whatsapp, msg) + '"><div><h4>' + (l === "ur" ? r[1] : r[0]) + "</h4><p>" + (l === "ur" ? r[3] : r[2]) + "</p></div><em>" + (l === "ur" ? r[0] : r[1]) + "</em><b>" + WA_SVG + "</b></a>";
        }).join("") + "</div>";
    }).join("");

    /* service select (keep selection when switching language) */
    var sel = $("#fs"), keep = sel.selectedIndex;
    var opts = ['<option value="">' + d.fm_choose + "</option>"];
    GROUPS.forEach(function (g) { g.rows.forEach(function (r) { opts.push('<option value="' + esc(r[0] + " / " + r[1]) + '">' + (l === "ur" ? r[1] : r[0]) + "</option>"); }); });
    sel.innerHTML = opts.join("");
    sel.selectedIndex = keep > 0 ? keep : 0;

    /* official links */
    $("#lgrid").innerHTML = LINKS.map(function (k, i) {
      return '<a class="lk rv" style="--d:' + ((i % 4) * 0.08) + 's" href="' + k.url + '" target="_blank" rel="noopener noreferrer"><h3>' + k[l] + "</h3><p>" + (l === "ur" ? k.du : k.de) + "</p><span>" + k.host + " &#8599;</span></a>";
    }).join("");

    /* phones + footer contacts */
    var rows = [];
    CFG.team.forEach(function (m) { m.nums.forEach(function (n) { rows.push({ name: m[l], num: n }); }); });
    $("#phones").innerHTML = rows.map(function (x, i) {
      return '<a class="ph rv" style="--d:' + (i * 0.07) + 's" href="tel:' + intl(x.num) + '"><div><small>' + x.name + "</small><b>" + x.num + "</b></div>" + PHONE_SVG + "</a>";
    }).join("");
    $("#fcontacts").innerHTML = rows.map(function (x) {
      return '<li>' + x.name + ' &middot; <a class="ltr" href="tel:' + intl(x.num) + '">' + x.num + "</a></li>";
    }).join("");

    document.title = l === "ur" ? "محمد اسلم ایڈووکیٹ | قانونی دستاویزات اور مشورہ" : "Muhammad Aslam Advocate | Legal Documentation and Advice";
    try { localStorage.setItem("lang", l); } catch (e) {}
    observe();
  }

  /* contact links */
  $("#tbCall").textContent = main;
  ["tbCall", "navcall", "heroCall", "stampCall", "fabCall", "mCall"].forEach(function (id) { $("#" + id).href = "tel:" + intl(main); });
  ["heroWa", "fabWa", "mWa"].forEach(function (id) { $("#" + id).href = waURL(CFG.whatsapp); });
  $("#yr").textContent = new Date().getFullYear();

  /* language */
  $("#bur").onclick = function () { render("ur"); };
  $("#ben").onclick = function () { render("en"); };

  /* mobile menu */
  var menu = $("#menu"), links = $("#links");
  menu.onclick = function () { var o = links.classList.toggle("open"); menu.setAttribute("aria-expanded", o); };
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } });

  /* header shadow on scroll */
  var hd = $("#hd");
  addEventListener("scroll", function () { hd.classList.toggle("sc", scrollY > 8); }, { passive: true });

  /* enquiry form -> WhatsApp */
  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var l = document.documentElement.lang, d = T[l];
    var name = $("#fn").value.trim(), phone = $("#fp").value.trim(), srv = $("#fs").value, msg = $("#fm").value.trim();
    if (!name || !srv) { $("#err").textContent = d.fm_err; return; }
    $("#err").textContent = "";
    var text = "Assalam o Alaikum.\nName: " + name + (phone ? "\nPhone: " + phone : "") + "\nService: " + srv + (msg ? "\nMessage: " + msg : "");
    window.open(waURL(CFG.whatsapp, text), "_blank", "noopener");
  });

  /* save contact (vCard) */
  $("#vcf").onclick = function () {
    var v = "BEGIN:VCARD\nVERSION:3.0\nFN:Muhammad Aslam Advocate\nORG:Muhammad Aslam Advocate\nTEL;TYPE=CELL:" + intl(main) + "\nEND:VCARD";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([v], { type: "text/vcard" }));
    a.download = "Muhammad-Aslam-Advocate.vcf";
    document.body.appendChild(a); a.click(); a.remove();
  };

  var cur = "ur";
  try { cur = localStorage.getItem("lang") || "ur"; } catch (e) {}
  render(cur);
})();
