// Shows the main menu or one section based on the URL hash (e.g. #anuncios).
// Using the hash means the phone's back button works and each section can be linked directly.
(function () {
  var menu = document.getElementById("menu");
  var pages = document.querySelectorAll(".page");
  var header = document.querySelector(".header");

  function render() {
    var id = location.hash.replace("#", "");
    // sections are named "pagina-<name>" so the browser doesn't jump down to them
    var target = id && document.getElementById("pagina-" + id);
    var isPage = target && target.classList.contains("page");

    menu.hidden = !!isPage;
    pages.forEach(function (p) { p.hidden = p !== target; });
    // lets a page use its own header photo (see styles.css: .header[data-page=...])
    header.setAttribute("data-page", isPage ? id : "menu");
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", render);
  render();
})();

// Visitor card: builds a message from the form and opens WhatsApp or the
// phone's text messages with it filled in. Nothing is stored on a server.
(function () {
  var form = document.getElementById("visitor-form");
  if (!form) return;
  var phone = form.getAttribute("data-phone");
  var error = document.getElementById("v-error");
  var via = "whatsapp";

  form.querySelectorAll("button[data-via]").forEach(function (btn) {
    btn.addEventListener("click", function () { via = btn.getAttribute("data-via"); });
  });

  // Show the extra question that goes with the chosen "¿Cómo se enteró?" answer
  var como = form.elements.como;
  var followups = form.querySelectorAll(".followup");
  function showFollowup() {
    followups.forEach(function (f) { f.hidden = f.getAttribute("data-for") !== como.value; });
  }
  como.addEventListener("change", showFollowup);
  showFollowup();

  var otro = form.elements.otro;
  var otroCount = document.getElementById("v-otro-count");
  otro.addEventListener("input", function () { otroCount.textContent = otro.value.length; });

  function val(name) {
    var el = form.elements[name];
    if (!el) return "";
    if (el.type === "checkbox") return el.checked ? "Sí" : "No";
    return (el.value || "").trim();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!val("nombre")) {
      error.hidden = false;
      form.elements.nombre.focus();
      return;
    }
    error.hidden = true;

    // asterisks make the title bold in WhatsApp; plain text messages would show them literally
    var title = via === "sms" ? "Tarjeta de Visitante" : "*Tarjeta de Visitante*";
    var lines = [title, "Nombre: " + val("nombre")];
    if (val("telefono")) lines.push("Teléfono: " + val("telefono"));
    if (val("email")) lines.push("Correo: " + val("email"));
    lines.push("Primera visita: " + val("primera"));
    var heard = {
      miembro: "Invitado por un miembro" + (val("miembro") ? " (" + val("miembro") + ")" : ""),
      redes: "Redes sociales" + (val("red") ? " (" + val("red") + ")" : ""),
      vi: "Vi la iglesia",
      otro: "Otro" + (val("otro") ? ": " + val("otro") : "")
    }[val("como")];
    if (heard) lines.push("Cómo se enteró: " + heard);
    if (val("oracion")) lines.push("Petición de oración: " + val("oracion"));
    lines.push("Desea ser contactado: " + val("contacto"));
    var text = encodeURIComponent(lines.join("\n"));

    var url;
    if (via === "sms") {
      // iPhone uses "&body=", Android uses "?body="
      var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
      url = "sms:+" + phone + (isIOS ? "&" : "?") + "body=" + text;
    } else {
      url = "https://wa.me/" + phone + "?text=" + text;
    }
    window.location.href = url;
  });
})();

// "Copiar" buttons: copy text (e.g. the Zelle email) so people can paste it in their bank app
(function () {
  document.querySelectorAll("button.copy").forEach(function (btn) {
    var label = btn.textContent;
    btn.addEventListener("click", function () {
      var text = document.getElementById(btn.getAttribute("data-copy")).textContent.trim();
      function done() {
        btn.textContent = "¡Copiado!";
        btn.classList.add("done");
        setTimeout(function () { btn.textContent = label; btn.classList.remove("done"); }, 2000);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var t = document.createElement("textarea");
        t.value = text; t.setAttribute("readonly", ""); t.style.position = "absolute"; t.style.left = "-9999px";
        document.body.appendChild(t); t.select(); t.setSelectionRange(0, text.length);
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(t);
      }
    });
  });
})();

// Remove the worship app's offline helper from phones that opened it at this address
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then(function (regs) {
    regs.forEach(function (r) { r.unregister(); });
  }).catch(function () {});
}
if (window.caches) {
  caches.keys().then(function (keys) {
    keys.forEach(function (k) { if (k.indexOf("worship-songs") === 0) caches.delete(k); });
  }).catch(function () {});
}

// Opening animation: show the big logo + name for a few seconds, then shrink and
// glide them into the header while the dark screen dissolves. Tap to skip ahead.
(function () {
  var intro = document.getElementById("intro");
  if (!intro) return;
  var HOLD = 2500;   // how long the big logo stays, in milliseconds
  var MOVE = 1200;   // how long the glide into the header takes
  var body = document.body;
  var bigLogo = intro.querySelector(".intro-logo");
  var bigName = intro.querySelector(".intro-name");
  var logo = document.querySelector(".header .logo");
  var name = document.querySelector(".header .church-name");
  var started = false;

  function finish() {
    body.classList.remove("intro-active", "intro-hide-logo", "intro-hide-name");
    if (intro.parentNode) intro.parentNode.removeChild(intro);
  }

  function glide() {
    if (started) return;
    started = true;
    window.scrollTo(0, 0);
    body.classList.remove("intro-active");          // page can scroll again
    body.classList.add("intro-hide-logo", "intro-hide-name");
    intro.classList.add("leaving");
    intro.style.transition = "background-color 1.2s ease";
    intro.style.backgroundColor = "transparent";    // the dark screen dissolves

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var headerHasBrand = logo && logo.offsetParent !== null; // pages with their own photo hide the logo
    if (reduce || !headerHasBrand || !intro.animate) {
      body.classList.remove("intro-hide-logo", "intro-hide-name");
      setTimeout(finish, MOVE);
      return;
    }
    var ease = "cubic-bezier(0.65, 0, 0.35, 1)";
    // logo: move and shrink the big one exactly onto the header logo
    var a = bigLogo.getBoundingClientRect(), b = logo.getBoundingClientRect();
    bigLogo.animate([
      { transform: "none" },
      { transform: "translate(" + ((b.left + b.width / 2) - (a.left + a.width / 2)) + "px," +
                   ((b.top + b.height / 2) - (a.top + a.height / 2)) + "px) scale(" + (b.width / a.width) + ")" }
    ], { duration: MOVE, easing: ease, fill: "forwards" });
    // name: drift toward the header name while shrinking, dissolving into it
    var c = bigName.getBoundingClientRect(), d = name.getBoundingClientRect();
    bigName.animate([
      { transform: "none", opacity: 1 },
      { opacity: 0, offset: 0.5 },
      { transform: "translate(" + ((d.left + d.width / 2) - (c.left + c.width / 2)) + "px," +
                   ((d.top + d.height / 2) - (c.top + c.height / 2)) + "px) scale(" + (d.width / c.width) + ")", opacity: 0 }
    ], { duration: MOVE, easing: ease, fill: "forwards" });
    // the header's name fades in as the big one fades out; its logo appears when the big one lands
    setTimeout(function () { body.classList.remove("intro-hide-name"); }, MOVE * 0.6);
    setTimeout(function () { body.classList.remove("intro-hide-logo"); }, MOVE - 60);
    setTimeout(finish, MOVE + 80);
  }

  intro.addEventListener("click", glide);
  function start() { setTimeout(glide, HOLD); }
  if (bigLogo.complete) start(); else bigLogo.addEventListener("load", start);
  setTimeout(glide, HOLD + 3000); // never get stuck if the logo is slow to load
})();
