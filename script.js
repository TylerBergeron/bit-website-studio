(function(){
  "use strict";
  function $(id){ return document.getElementById(id); }

  var STYLES = [
    {
      tab: "Restaurant",
      name: "The Warm Table · Restaurant & Pizzeria Style",
      url: "yourpizzeria.com",
      fits: "Pizzerias, diners, bakeries, cafés.",
      logo: "Tony's Slice Co.",
      kicker: "Wood-fired · Joliet, IL",
      headline: "Hot pizza, zero phone tag.",
      sub: "Menu and prices online. Tap to call, tap for directions.",
      ctaA: "See the menu", ctaB: "Call to order",
      hours: "Open today · 11am – 10pm",
      chips: [["Open today", "11am – 10pm"], ["Family deal", "2 large + sides"], ["Find us", "Tap for directions"]],
      feats: [["Full menu page", "Prices and photos, easy to update."],
              ["Tap-to-call & Maps", "One tap to call or get directions."],
              ["Hours and location", "Clear hours and a tap for directions."]],
      palettes: [
        { name:"Charcoal Classic", bg:"#191919", ink:"#f2efe4", main:"#c9962e", acc:"#3a3a3a", onMain:"#141414" },
        { name:"Tomato & Basil", bg:"#fdf8ee", ink:"#2b2118", main:"#b3392e", acc:"#f3d27a", onMain:"#ffffff" },
        { name:"Fresh Italian", bg:"#f4f8f1", ink:"#1e2b1a", main:"#2e7d32", acc:"#f0a868", onMain:"#ffffff" }
      ],
      features: ["<strong>Full menu page</strong>, with prices and photos",
                 "<strong>Ordering links</strong> to the service you already use",
                 "<strong>Hours and directions</strong>, one tap away",
                 "<strong>Photos page</strong> for your own photos"]
    },
    {
      tab: "Auto Repair",
      name: "The Trusted Bay · Auto Repair Style",
      url: "yourautoshop.com",
      fits: "Auto shops, detailers, tire shops, towing.",
      logo: "Route 59 Auto Care",
      kicker: "Family-owned · Plainfield, IL",
      headline: "Car trouble? Get a straight answer.",
      sub: "Services and prices in plain English. Tap to call or get directions.",
      ctaA: "See services", ctaB: "Call the shop",
      hours: "Open Mon to Fri · 8am – 6pm",
      chips: [["Brakes", "From $189"], ["Diagnostics", "Same-week slots"], ["Warranty", "12 mo / 12k mi"]],
      feats: [["Service list with prices", "Answers before they call."],
              ["Tap-to-call", "One tap to call the shop."],
              ["Hours and location", "Clear hours and a tap for directions."]],
      palettes: [
        { name:"Asphalt Warm", bg:"#1c1c1e", ink:"#f0efe6", main:"#d98a1f", acc:"#3d3d40", onMain:"#141414" },
        { name:"Shop Blue", bg:"#f2f6fa", ink:"#16222e", main:"#1f5fa8", acc:"#f2b33c", onMain:"#ffffff" },
        { name:"Clean Bay", bg:"#ffffff", ink:"#20242a", main:"#0f766e", acc:"#dbeafe", onMain:"#ffffff" }
      ],
      features: ["<strong>Services page</strong> with plain prices",
                 "<strong>Tap-to-call</strong> so customers reach the shop",
                 "<strong>Hours and directions</strong>, easy to find",
                 "<strong>Photos page</strong> for your own photos"]
    },
    {
      tab: "Salon & Spa",
      name: "The Polished Look · Salon, Barber & Spa Style",
      url: "yoursalon.com",
      fits: "Salons, barbers, nail studios, spas.",
      logo: "Velvet Chair Studio",
      kicker: "By appointment · Naperville, IL",
      headline: "Look good. Book in two taps.",
      sub: "Real work, clear prices, and a tap to call.",
      ctaA: "Call to book", ctaB: "See prices",
      hours: "Open Tue to Fri · 9am – 6pm",
      chips: [["Haircut", "From $35"], ["Color", "Consult included"], ["Openings", "This week"]],
      feats: [["Photo gallery", "Your work, on its own page."],
              ["Tap-to-call", "One tap to call and book."],
              ["Price list", "Clear prices, no surprises."]],
      palettes: [
        { name:"Barber Classic", bg:"#141414", ink:"#f2efe4", main:"#c9962e", acc:"#2c2c2c", onMain:"#141414" },
        { name:"Blush & Bronze", bg:"#fdf5f2", ink:"#33231f", main:"#9c4f3a", acc:"#f0d9c8", onMain:"#ffffff" },
        { name:"Sage Spa", bg:"#f3f7f2", ink:"#22301f", main:"#476b52", acc:"#dcead9", onMain:"#ffffff" }
      ],
      features: ["<strong>Photo gallery</strong> for your own work",
                 "<strong>Booking link</strong> to the page you already use",
                 "<strong>Price list</strong> with clear prices",
                 "<strong>Social links</strong> to the pages you already have"]
    },
    {
      tab: "Home Services",
      name: "The Reliable Pro · Home Services Style",
      url: "yourproservice.com",
      fits: "Plumbers, electricians, HVAC, handymen, landscapers, cleaners.",
      logo: "Will County Home Pros",
      kicker: "Southwest suburbs, IL",
      headline: "The pro your neighbors already call.",
      sub: "Service area, clear hours, and a tap to call.",
      ctaA: "Call for a quote", ctaB: "See services",
      hours: "Open Mon to Fri · 8am – 5pm",
      chips: [["Hours", "Mon to Fri 8am – 5pm"], ["Service area", "Southwest suburbs"], ["Quotes", "Free and clear"]],
      feats: [["Service area", "The towns you cover, in plain words."],
              ["Tap-to-call", "One tap to call or text."],
              ["Hours and location", "Clear hours and a tap for directions."]],
      palettes: [
        { name:"Warm Dark", bg:"#171512", ink:"#f3ede0", main:"#d98a1f", acc:"#2e2a22", onMain:"#141414" },
        { name:"Pro Navy", bg:"#f4f6f9", ink:"#182433", main:"#17456e", acc:"#e8b33c", onMain:"#ffffff" },
        { name:"Evergreen", bg:"#f2f7f3", ink:"#1d2b20", main:"#2e6b3e", acc:"#d9e8d2", onMain:"#ffffff" }
      ],
      features: ["<strong>Service area</strong> in plain words",
                 "<strong>Tap-to-call</strong> so customers reach you",
                 "<strong>Price list</strong> with plain prices",
                 "<strong>Photos page</strong> for your own photos"]
    }
  ];

  var SOC_FB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>';
  var SOC_IG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>';
  var SOC_TT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3-.01.6.05.88.17V9.4a6.34 6.34 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>';
  var SOC_YT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>';

  var state = { index: 0, palette: 0, features: { offer: true, photos: true, social: true, map: true } };

  function renderTabs(){
    var wrap = $("bizList"); wrap.innerHTML = "";
    STYLES.forEach(function(s, i){
      var b = document.createElement("button");
      b.textContent = s.tab;
      b.setAttribute("aria-pressed", i === state.index ? "true" : "false");
      b.addEventListener("click", function(){ state.index = i; state.palette = 0; render(); });
      wrap.appendChild(b);
    });
  }

  function render(){
    var s = STYLES[state.index], p = s.palettes[state.palette];
    renderTabs();
    $("pvUrl").textContent = s.url;
    var pv = $("pvRoot");
    pv.style.setProperty("--pv-bg", p.bg);
    pv.style.setProperty("--pv-ink", p.ink);
    pv.style.setProperty("--pv-main", p.main);
    pv.style.setProperty("--pv-acc", p.acc);
    pv.style.setProperty("--pv-on-main", p.onMain || "#ffffff");

    var chips = s.chips.map(function(c){ return '<div class="pv-chip"><b>' + c[0] + '</b><small>' + c[1] + '</small></div>'; }).join("");
    var feats = s.feats.map(function(f){ return '<div><b>' + f[0] + '</b><small>' + f[1] + '</small></div>'; }).join("");

    var html = "";
    if (state.features.offer) html += '<div class="pv-offer">' + s.hours + '</div>';
    html +=
      '<div class="pv-nav"><span class="pv-logo">' + s.logo + '</span>' +
      '<span class="pv-links"><span>Services</span><span>Photos</span><span>About</span></span>' +
      '<span class="pv-call">Call or text</span></div>' +
      '<div class="pv-hero"><div class="pv-kicker">' + s.kicker + '</div><h4>' + s.headline + '</h4><p>' + s.sub + '</p>' +
      '<div class="pv-ctas"><span class="a">' + s.ctaA + '</span><span class="b">' + s.ctaB + '</span></div></div>' +
      '<div class="pv-strip">' + chips + '</div>' +
      '<div class="pv-feats">' + feats + '</div>';

    if (state.features.photos){
      html += '<div class="pv-section"><p class="pv-sec-title">Photos</p>' +
        '<p>Your own photos, with plain descriptions.</p></div>';
    }
    if (state.features.social){
      html += '<div class="pv-socials"><span class="pv-soc-label">Follow us</span>' +
        '<span class="soc">' + SOC_FB + '</span>' +
        '<span class="soc alt">' + SOC_IG + '</span>' +
        '<span class="soc">' + SOC_TT + '</span>' +
        '<span class="soc alt">' + SOC_YT + '</span>' +
        '<p class="pv-soc-note">Links to the pages you already have.</p></div>';
    }
    if (state.features.map){
      html += '<div class="pv-section"><p class="pv-sec-title">Find us</p>' +
        '<p>Map and directions, one tap away.</p></div>';
    }
    html += '<div class="pv-foot"><span>' + s.logo + '</span><span>Powered by BIT</span></div>';
    pv.innerHTML = html;

    $("sdName").textContent = s.name;
    $("sdFits").textContent = s.fits;
    $("sdFeatures").innerHTML = s.features.map(function(f){ return "<li>" + f + "</li>"; }).join("");

    var pr = $("paletteRow"); pr.innerHTML = "";
    s.palettes.forEach(function(pal, i){
      var b = document.createElement("button");
      b.className = "palette-btn";
      b.setAttribute("aria-pressed", i === state.palette ? "true" : "false");
      b.innerHTML = '<span class="sw"><i style="background:' + pal.main + '"></i><i style="background:' + pal.acc + '"></i><i style="background:' + pal.bg + '"></i></span>' + pal.name;
      b.addEventListener("click", function(){ state.palette = i; render(); });
      pr.appendChild(b);
    });
  }

  Array.prototype.forEach.call($("toggleRow").querySelectorAll(".toggle-btn"), function(btn){
    btn.addEventListener("click", function(){
      var key = btn.getAttribute("data-feature");
      state.features[key] = !state.features[key];
      btn.setAttribute("aria-pressed", state.features[key] ? "true" : "false");
      render();
    });
  });

  $("devDesktop").addEventListener("click", function(){
    $("previewScroll").classList.remove("phone");
    this.setAttribute("aria-pressed", "true"); $("devPhone").setAttribute("aria-pressed", "false");
  });
  $("devPhone").addEventListener("click", function(){
    $("previewScroll").classList.add("phone");
    this.setAttribute("aria-pressed", "true"); $("devDesktop").setAttribute("aria-pressed", "false");
  });

  render();
})();
