/* ============================================================
   AI GLOBAL SOLUTION — DARK SITE CHROME
   Injects the consistent dark nav + footer on every page,
   wires scroll/nav behaviors, reveal animations and stat counters.
   ============================================================ */
(function () {
  "use strict";

  var LINKS = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["programs.html", "Programs"],
    ["platform.html", "Platform"],
    ["curriculum.html", "Curriculum"],
    ["certification-pricing.html", "Certification"],
    ["our-network.html", "Our Network"],
    ["yari-initiative.html", "YARI"],
    ["aari-initiative.html", "AARI"],
    ["opportunity-ai.html", "Opportunity AI"],
    ["internship.html", "Internship"],
    ["contact.html", "Contact"],
    ["merch.html", "Merch"]
  ];

  function page() {
    var p = (location.pathname || "").split("/").pop();
    return p || "index.html";
  }

  function navHTML(active) {
    var desk = LINKS.map(function (l) {
      return '<a href="' + l[0] + '"' + (l[0] === active ? ' class="active"' : "") + ">" + l[1] + "</a>";
    }).join("");
    var mob = LINKS.map(function (l) {
      return '<a href="' + l[0] + '"' + (l[0] === active ? ' class="active"' : "") + ">" + l[1] + "</a>";
    }).join("");
    return (
      '<div class="dk-progress" id="dk-progress"></div>' +
      '<div class="dk-nav" id="dk-nav">' +
        '<div class="dk-edureka" id="dk-edureka"><span>Powered by <b>edureka!</b></span></div>' +
        '<div class="dk-navbar">' +
          '<div class="dk-inner">' +
            '<a href="index.html" class="dk-brand">' +
              '<img src="assets/aigs-header-logo.jpeg" alt="AI Global Solution">' +
              '<div><div class="nm">AI GLOBAL SOLUTION</div><div class="sb">Economic Empowerment · AI</div></div>' +
            "</a>" +
            '<nav class="dk-links">' + desk + "</nav>" +
            '<a href="contact.html" class="btn btn--primary btn--sm dk-cta"><i class="ph ph-rocket-launch"></i>Enroll Now</a>' +
            '<button class="dk-burger" id="dk-burger" aria-label="Menu"><span></span><span></span><span></span></button>' +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="dk-mobile" id="dk-mobile">' + mob +
        '<a href="contact.html" class="btn btn--primary" style="margin-top:14px;"><i class="ph ph-rocket-launch"></i>Enroll Now</a>' +
      "</div>"
    );
  }

  function footHTML() {
    return (
      '<footer class="dk-foot">' +
        '<div class="container">' +
          '<div class="grid4">' +
            "<div>" +
              '<a href="index.html" class="dk-brand"><img src="assets/aigs-header-logo.jpeg" alt="AI Global Solution"><div class="nm">AI GLOBAL SOLUTION</div></a>' +
              '<p class="tg">Advancing economic empowerment through AI workforce development — across five states, powered by Edureka.</p>' +
              '<div class="soc">' +
                '<a href="#" aria-label="Facebook"><i class="ph ph-facebook-logo"></i></a>' +
                '<a href="#" aria-label="LinkedIn"><i class="ph ph-linkedin-logo"></i></a>' +
                '<a href="#" aria-label="Twitter"><i class="ph ph-twitter-logo"></i></a>' +
                '<a href="#" aria-label="Instagram"><i class="ph ph-instagram-logo"></i></a>' +
              "</div>" +
            "</div>" +
            "<div><h5>Explore</h5><ul>" +
              '<li><a href="about.html">About Us</a></li>' +
              '<li><a href="programs.html">Programs</a></li>' +
              '<li><a href="curriculum.html">Curriculum</a></li>' +
              '<li><a href="certification-pricing.html">Certification</a></li>' +
              '<li><a href="our-network.html">Our Network</a></li>' +
              '<li><a href="merch.html">Merch Store</a></li>' +
            "</ul></div>" +
            "<div><h5>Initiatives</h5><ul>" +
              '<li><a href="yari-initiative.html">YARI · Youth</a></li>' +
              '<li><a href="aari-initiative.html">AARI · Adults</a></li>' +
              '<li><a href="opportunity-ai.html">Opportunity AI</a></li>' +
              '<li><a href="internship.html">Internship &amp; Placement</a></li>' +
            "</ul></div>" +
            "<div><h5>Contact</h5>" +
              '<div class="ci"><i class="ph ph-phone"></i>214-557-4982</div>' +
              '<div class="ci"><i class="ph ph-envelope-simple"></i>info@aiglobalsolution.org</div>' +
              '<div class="ci"><i class="ph ph-map-pin"></i>TX · VA · MI · GA · CA</div>' +
              '<a href="contact.html" class="btn btn--outline btn--sm btn--block" style="margin-top:14px;">Book a Discovery Call</a>' +
            "</div>" +
          "</div>" +
          '<div class="bottom">' +
            "<span>© 2026 AI Global Solution, LLC · In partnership with Edureka</span>" +
            '<span><a href="privacy-policy.html">Privacy Policy</a> &nbsp; · &nbsp; <a href="terms-of-service.html">Terms of Service</a></span>' +
          "</div>" +
        "</div>" +
      "</footer>" +
      '<button class="dk-top" id="dk-top" aria-label="Back to top"><i class="ph ph-arrow-up"></i></button>'
    );
  }

  function inject() {
    var active = page();
    // remove any prior chrome (light or dark) to avoid duplicates
    ["#dk-progress", "#dk-nav", "#dk-mobile", ".dk-foot", "#dk-top",
     "nav.nav", ".mobile-nav", ".nav-brand-strip", ".scroll-progress", ".back-to-top", "footer.footer-wrap"
    ].forEach(function (s) {
      document.querySelectorAll(s).forEach(function (el) { el.remove(); });
    });

    var head = document.createElement("div");
    head.innerHTML = navHTML(active);
    var first = document.body.firstChild;
    while (head.firstChild) document.body.insertBefore(head.firstChild, first);

    var foot = document.createElement("div");
    foot.innerHTML = footHTML();
    while (foot.firstChild) document.body.appendChild(foot.firstChild);
  }

  function wire() {
    var nav = document.getElementById("dk-nav");
    var edu = document.getElementById("dk-edureka");
    var prog = document.getElementById("dk-progress");
    var top = document.getElementById("dk-top");
    var burger = document.getElementById("dk-burger");
    var mobile = document.getElementById("dk-mobile");

    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (prog) prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      if (nav) nav.classList.toggle("scrolled", y > 40);
      if (edu) edu.classList.toggle("collapsed", y > 40);
      if (top) top.classList.toggle("show", y > 420);
    }, { passive: true });

    if (top) top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

    if (burger && mobile) {
      burger.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = mobile.classList.toggle("open");
        burger.classList.toggle("active", open);
        document.body.style.overflow = open ? "hidden" : "";
      });
      mobile.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          mobile.classList.remove("open"); burger.classList.remove("active"); document.body.style.overflow = "";
        });
      });
    }

    // reveal on scroll
    var rev = document.querySelectorAll(".reveal");
    if (rev.length) {
      var io = new IntersectionObserver(function (entries, o) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); o.unobserve(en.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      rev.forEach(function (el) { io.observe(el); });
    }

    // stat counters
    var stats = document.querySelectorAll("[data-count]");
    if (stats.length) {
      var seen = false;
      var so = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; }) && !seen) {
          seen = true;
          stats.forEach(function (el) {
            var target = parseFloat(el.getAttribute("data-count"));
            var suffix = el.getAttribute("data-suffix") || "";
            var dur = 1800, start = performance.now();
            function step(t) {
              var p = Math.min((t - start) / dur, 1);
              var e = 1 - Math.pow(1 - p, 4);
              var cur = target * e;
              el.textContent = (target % 1 === 0 ? Math.round(cur) : cur.toFixed(1)) + suffix;
              if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
          });
        }
      }, { threshold: 0.4 });
      stats.forEach(function (el) { so.observe(el); });
    }
  }

  function init() { inject(); wire(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
