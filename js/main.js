/* Khan Estate — shared behaviour for every page */
function formatPrice(n) {
  if (n >= 10000000) return "Rs. " + +(n / 10000000).toFixed(2) + " Crore";
  if (n >= 100000) return "Rs. " + +(n / 100000).toFixed(2) + " Lakh";
  return "Rs. " + Math.round(n).toLocaleString("en-US");
}
/* Standard loan formula: equal monthly payments over the whole term */
function monthlyPayment(loan, yearlyRatePercent, years) {
  var n = years * 12, r = yearlyRatePercent / 100 / 12;
  if (r === 0) return loan / n;
  return loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
}
if (typeof module !== "undefined") module.exports = { formatPrice: formatPrice, monthlyPayment: monthlyPayment };

if (typeof document !== "undefined") (function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var find = function (id) { return PROPERTIES.filter(function (p) { return p.id === id; })[0]; };
  var priceOf = function (p) { return formatPrice(p.price) + (p.deal === "Rent" ? ' <small>/ month</small>' : ""); };
  var params = new URLSearchParams(location.search);

  /* ---------- saved properties (kept in the visitor's browser) ---------- */
  var getSaved = function () { try { return JSON.parse(localStorage.getItem("ke-saved")) || []; } catch (e) { return []; } };
  var toggleSaved = function (id) {
    var s = getSaved(), i = s.indexOf(id);
    if (i > -1) s.splice(i, 1); else s.push(id);
    try { localStorage.setItem("ke-saved", JSON.stringify(s)); } catch (e) {}
    toast(i > -1 ? "Removed from saved" : "Saved to your list");
    return i === -1;
  };
  var toast = function (msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("show"); }, 2200);
  };

  /* ---------- header & footer ---------- */
  var page = document.body.getAttribute("data-page");
  var links = [["index.html", "Home", "home"], ["properties.html", "Properties", "properties"], ["about.html", "About", "about"], ["contact.html", "Contact", "contact"]];
  $("#site-header").innerHTML =
    '<div class="nav wrap"><a class="logo" href="index.html">Khan<span>Estate</span></a>' +
    '<nav id="menu">' + links.map(function (l) { return '<a href="' + l[0] + '"' + (l[2] === page || (page === "property" && l[2] === "properties") ? ' class="active"' : "") + ">" + l[1] + "</a>"; }).join("") +
    '<a class="btn small" href="contact.html">Book a viewing</a></nav>' +
    '<button id="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i><i></i></button></div>';
  $("#site-footer").innerHTML =
    '<div class="wrap foot-grid"><div><a class="logo" href="index.html">Khan<span>Estate</span></a><p>Homes, apartments, plots and offices — with clear prices and honest advice.</p></div>' +
    '<div><h4>Browse</h4><a href="properties.html?deal=Buy">Buy</a><a href="properties.html?deal=Rent">Rent</a><a href="properties.html?type=Plot">Plots</a><a href="properties.html?type=Commercial">Commercial</a></div>' +
    '<div><h4>Company</h4><a href="about.html">About</a><a href="contact.html">Contact</a></div>' +
    '<div><h4>Reach us</h4><p>' + esc(AGENCY.phone) + "<br>" + esc(AGENCY.email) + "<br>" + esc(AGENCY.address) + "</p></div></div>" +
    '<div class="wrap copy">© ' + new Date().getFullYear() + " " + esc(AGENCY.name) + ". All rights reserved.</div>" +
    '<div id="toast" role="status"></div>';
  $("#burger").onclick = function () {
    var open = $("#menu").classList.toggle("open"); this.classList.toggle("open", open); this.setAttribute("aria-expanded", open);
  };
  var onScroll = function () { $("#site-header").classList.toggle("scrolled", window.scrollY > 20); };
  window.addEventListener("scroll", onScroll); onScroll();

  /* ---------- property cards ---------- */
  var facts = function (p) {
    return (p.beds ? "<span>" + p.beds + " beds</span>" : "") + (p.baths ? "<span>" + p.baths + " baths</span>" : "") + "<span>" + p.size + "</span>";
  };
  var card = function (p) {
    var on = getSaved().indexOf(p.id) > -1;
    return '<article class="card reveal"><div class="card-img"><a href="property.html?id=' + p.id + '"><img loading="lazy" src="' + p.image + '" alt="' + esc(p.title) + '"></a>' +
      '<span class="pill">For ' + (p.deal === "Buy" ? "sale" : "rent") + "</span>" + (p.tag ? '<span class="pill gold">' + p.tag + "</span>" : "") +
      '<button class="heart' + (on ? " on" : "") + '" data-save="' + p.id + '" aria-label="Save property" aria-pressed="' + on + '">♥</button></div>' +
      '<div class="card-body"><p class="price">' + priceOf(p) + '</p><h3><a href="property.html?id=' + p.id + '">' + p.title + '</a></h3><p class="where">' + p.area + " · " + p.type + '</p><div class="facts">' + facts(p) + "</div></div></article>";
  };
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-save]");
    if (b) { var on = toggleSaved(b.getAttribute("data-save")); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); if (window.redraw && $("#saved").checked) window.redraw(); }
  });

  /* ---------- home ---------- */
  if ($("#featured")) {
    $("#featured").innerHTML = PROPERTIES.filter(function (p) { return p.tag; }).slice(0, 6).map(card).join("");
    $("#finder").onsubmit = function (e) {
      e.preventDefault(); var f = e.target;
      location.href = "properties.html?deal=" + f.deal.value + "&type=" + f.type.value + "&q=" + encodeURIComponent(f.q.value);
    };
    var QUOTES = [
      ["They found us a home in three weeks and handled every document. We never felt lost.", "Ayesha & Bilal, home buyers"],
      ["Honest about the price from day one. That is rare, and it is why I came back.", "Imran S., investor"],
      ["Our office move was smooth from first viewing to handing over the keys.", "Sana R., business owner"]
    ], qi = 0;
    var showQuote = function (i) {
      qi = i; $("#quote").textContent = "“" + QUOTES[i][0] + "”"; $("#quote-by").textContent = QUOTES[i][1];
      $("#dots").innerHTML = QUOTES.map(function (_, n) { return '<button aria-label="Review ' + (n + 1) + '" data-q="' + n + '"' + (n === i ? ' class="on"' : "") + "></button>"; }).join("");
    };
    $("#dots").onclick = function (e) { var n = e.target.getAttribute("data-q"); if (n !== null) showQuote(+n); };
    showQuote(0); setInterval(function () { showQuote((qi + 1) % QUOTES.length); }, 6000);
  }

  /* ---------- listings: filters, search, sort ---------- */
  if ($("#grid")) {
    var deal = params.get("deal") || "All";
    if (params.get("type")) $("#type").value = params.get("type");
    if (params.get("q")) $("#q").value = params.get("q");
    window.redraw = function () {
      $$("#deal button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-v") === deal); });
      var type = $("#type").value || "All", beds = +$("#beds").value, q = $("#q").value.trim().toLowerCase(), sort = $("#sort").value, saved = getSaved();
      var list = PROPERTIES.filter(function (p) {
        return (deal === "All" || p.deal === deal) && (type === "All" || p.type === type) && p.beds >= beds &&
          (p.title + " " + p.area).toLowerCase().indexOf(q) > -1 && (!$("#saved").checked || saved.indexOf(p.id) > -1);
      });
      if (sort === "low") list.sort(function (a, b) { return a.price - b.price; });
      if (sort === "high") list.sort(function (a, b) { return b.price - a.price; });
      $("#grid").innerHTML = list.map(card).join("") || '<p class="empty">No properties match. Try widening your search.</p>';
      $("#count").textContent = list.length + (list.length === 1 ? " property found" : " properties found");
      reveal();
    };
    $("#deal").onclick = function (e) { var v = e.target.getAttribute("data-v"); if (v) { deal = v; redraw(); } };
    ["type", "beds", "sort", "saved"].forEach(function (id) { $("#" + id).onchange = redraw; });
    $("#q").oninput = redraw; redraw();
  }

  /* ---------- property detail ---------- */
  if ($("#detail")) {
    var p = find(params.get("id")) || PROPERTIES[0], on = getSaved().indexOf(p.id) > -1;
    document.title = p.title + " — Khan Estate";
    $("#detail").innerHTML =
      '<div class="detail-top"><div><span class="pill static">For ' + (p.deal === "Buy" ? "sale" : "rent") + "</span><h1>" + p.title + '</h1><p class="where">' + p.area + " · " + p.type + '</p></div><div class="detail-price"><p class="price big">' + priceOf(p) + '</p><button class="heart static' + (on ? " on" : "") + '" data-save="' + p.id + '" aria-pressed="' + on + '">♥ Save</button></div></div>' +
      '<img class="detail-img" src="' + p.image + '" alt="' + esc(p.title) + '">' +
      '<div class="detail-grid"><div><div class="facts big">' + facts(p) + "</div><h2>About this property</h2><p>" + p.description + "</p><h2>Features</h2><ul class=\"features\">" +
      p.features.map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" +
      (p.deal === "Buy" ? '<h2>Payment calculator</h2><div class="calc"><label>Down payment <b id="dp-v"></b><input type="range" id="dp" min="10" max="90" step="5" value="30"></label><label>Years to pay <b id="yr-v"></b><input type="range" id="yr" min="1" max="25" value="10"></label><label>Yearly rate (%)<input type="number" id="rate" min="0" max="40" step="0.5" value="12"></label><div class="calc-out"><span>Estimated monthly payment</span><b id="pay"></b><small id="loan"></small></div><small>An estimate only, not a financing offer.</small></div>' : "") +
      '</div><aside class="form sticky" ><h3>Book a viewing</h3><form id="enquiry" novalidate><label>Full name<input name="name" required></label><label>Phone<input name="phone" required></label><label>Preferred date<input name="date" type="date"></label><p class="warn" id="enq-msg" hidden>Please add your name and phone number.</p><button class="btn wide">Request viewing</button><small>This opens your email app with the request ready to send.</small></form></aside></div>';
    if ($("#dp")) {
      var calc = function () {
        var dp = +$("#dp").value, yr = +$("#yr").value, rate = Math.max(0, +$("#rate").value || 0), loan = p.price * (1 - dp / 100);
        $("#dp-v").textContent = dp + "% (" + formatPrice(p.price * dp / 100) + ")"; $("#yr-v").textContent = yr + (yr === 1 ? " year" : " years");
        $("#pay").textContent = formatPrice(monthlyPayment(loan, rate, yr)); $("#loan").textContent = "On a loan of " + formatPrice(loan);
      };
      ["dp", "yr", "rate"].forEach(function (id) { $("#" + id).oninput = calc; }); calc();
    }
    $("#enquiry").onsubmit = function (e) {
      e.preventDefault(); var f = e.target;
      if (!f.name.value.trim() || !f.phone.value.trim()) { $("#enq-msg").hidden = false; return; }
      $("#enq-msg").hidden = true;
      location.href = "mailto:" + AGENCY.email + "?subject=" + encodeURIComponent("Viewing request: " + p.title) +
        "&body=" + encodeURIComponent("I would like to view " + p.title + " (" + p.area + ").\n\nName: " + f.name.value + "\nPhone: " + f.phone.value + "\nPreferred date: " + (f.date.value || "Any"));
    };
    var sim = PROPERTIES.filter(function (x) { return x.id !== p.id && (x.type === p.type || x.deal === p.deal); }).slice(0, 3);
    $("#similar").innerHTML = sim.map(card).join("");
  }

  /* ---------- contact ---------- */
  if ($("#contact-info")) $("#contact-info").innerHTML = "<li><b>Phone</b>" + esc(AGENCY.phone) + "</li><li><b>Email</b>" + esc(AGENCY.email) + "</li><li><b>Office</b>" + esc(AGENCY.address) + "</li>";
  if ($("#contact-form")) $("#contact-form").onsubmit = function (e) {
    e.preventDefault(); var f = e.target, m = $("#form-msg");
    if (!f.name.value.trim() || !f.phone.value.trim() || !f.message.value.trim() || !/^\S+@\S+\.\S+$/.test(f.email.value)) { m.textContent = "Please fill in every field with a valid email."; m.hidden = false; return; }
    m.hidden = true;
    location.href = "mailto:" + AGENCY.email + "?subject=" + encodeURIComponent(f.topic.value + " enquiry from " + f.name.value) +
      "&body=" + encodeURIComponent(f.message.value + "\n\n" + f.name.value + "\n" + f.phone.value + "\n" + f.email.value);
  };

  /* ---------- scroll reveal & counting numbers ---------- */
  function reveal() {
    var els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        x.target.classList.add("in"); io.unobserve(x.target);
        var c = $("[data-count]", x.target);
        if (c) { var end = +c.getAttribute("data-count"), t0 = null; (function step(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 1200); c.textContent = Math.round(end * k).toLocaleString("en-US"); if (k < 1) requestAnimationFrame(step); })(performance.now()); }
      });
    }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }
  reveal();
})();
