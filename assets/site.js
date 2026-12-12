// ChainValue Company — small, dependency-free site behaviour.

// Where "Request a scoping call" sends the request. Replace with the real inbox
// (or a form endpoint) before the site goes live.
var CONTACT_EMAIL = "contact@chainvaluecompany.com";

(function () {
  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Hero instrument: USD IRR by entry multiple, illustrative Frio Sul case.
  // Points from the engine's entry-by-exit grid (exit at 7.0x, five-year hold)
  // plus the solved maximum price for a 20% USD IRR.
  var slider = document.getElementById("entry");
  if (slider) {
    var points = [[6.0, 21.4], [6.2, 20.0], [6.5, 18.2], [7.0, 15.4], [7.5, 13.0]];
    var EBITDA = 42.8;   // adjusted EBITDA, BRL M, U.S. GAAP lease basis
    var FX = 5.73;       // BRL per USD at entry
    var HURDLE = 20;
    var multOut = document.getElementById("out-multiple");
    var evOut = document.getElementById("out-ev");
    var irrOut = document.getElementById("out-irr");
    var verdict = document.getElementById("verdict");

    function irrAt(m) {
      for (var i = 0; i < points.length - 1; i++) {
        var a = points[i], b = points[i + 1];
        if (m >= a[0] && m <= b[0]) {
          return a[1] + (b[1] - a[1]) * (m - a[0]) / (b[0] - a[0]);
        }
      }
      return m < points[0][0] ? points[0][1] : points[points.length - 1][1];
    }

    function render() {
      var m = parseFloat(slider.value);
      var irr = irrAt(m);
      var irrR = Math.round(irr * 10) / 10;
      var evUsd = Math.round(m * EBITDA / FX);
      multOut.textContent = m.toFixed(1) + "x";
      evOut.textContent = "EV about US$" + evUsd + "M";
      irrOut.textContent = irrR.toFixed(1) + "%";
      var pass = irrR >= HURDLE;
      irrOut.className = pass ? "pass" : "fail";
      slider.setAttribute("aria-valuetext", m.toFixed(1) + "x entry, " + irrR.toFixed(1) + "% USD IRR");
      if (Math.abs(m - 7.0) < 0.001) {
        verdict.textContent = "The seller's ask. The fund falls 4.6 points short of its 20% dollar return.";
      } else if (pass) {
        verdict.textContent = "Clears the 20% hurdle in dollars. 6.2x is the most this fund can pay.";
      } else {
        verdict.textContent = "Below the 20% hurdle. Paying this needs a higher exit, faster growth, or a stronger real.";
      }
    }
    slider.addEventListener("input", render);
    render();
  }

  // Contact form: opens the visitor's email client with the request filled in.
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var lines = [
        "Name: " + d.get("name"),
        "Work email: " + d.get("email"),
        "Fund or firm: " + d.get("firm"),
        "Role: " + d.get("role"),
        "Service: " + d.get("service"),
        "Target country: " + d.get("country"),
        "Deal stage: " + d.get("stage"),
        "Approximate enterprise value: " + (d.get("size") || "Not given"),
        "",
        String(d.get("notes") || "")
      ];
      var href = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent("Scoping call request: " + d.get("firm")) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = href;
      var status = document.getElementById("form-status");
      status.classList.add("show");
      status.focus();
    });
  }
})();
