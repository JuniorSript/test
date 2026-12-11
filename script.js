var NUMBER = "237671485836"; // numéro WhatsApp, format international sans +
var root = document.documentElement;
var $ = function (id) { return document.getElementById(id); };
var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

$("year").textContent = new Date().getFullYear();

// Thème
function isDark() {
  var t = root.getAttribute("data-theme");
  if (t) return t === "dark";
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function paintTheme() { $("theme").textContent = isDark() ? "Clair" : "Sombre"; }
try { var saved = localStorage.getItem("theme"); if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
paintTheme();
$("theme").addEventListener("click", function () {
  var next = isDark() ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
  paintTheme();
});

// Menu mobile plein écran
var nav = $("nav"), menuBtn = $("menuBtn");
function setMenu(open) {
  nav.classList.toggle("open", open);
  root.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Fermer" : "Menu";
}
menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
window.addEventListener("resize", function () { if (window.innerWidth > 760) setMenu(false); });

// En-tête : ombre et barre de progression au défilement
var header = $("header"), progress = $("progress"), ticking = false;
function onScroll() {
  var max = document.documentElement.scrollHeight - window.innerHeight;
  var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  progress.style.transform = "scaleX(" + ratio + ")";
  header.classList.toggle("scrolled", window.scrollY > 8);
  ticking = false;
}
window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Lien de menu actif
var links = nav.querySelectorAll("a");
if ("IntersectionObserver" in window) {
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        links.forEach(function (l) { l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id); });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });

  // Apparition au défilement
  if (!reduceMotion) {
    root.classList.add("js");
    var reveal = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) {
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(idx, 4) * 70 + "ms";
      reveal.observe(el);
    });
  }
}

// Copier l'email
$("copyMail").addEventListener("click", function () {
  var btn = this, text = $("mailText").textContent;
  function done() { btn.textContent = "Copié"; setTimeout(function () { btn.textContent = "Copier"; }, 1600); }
  function fallback() {
    var r = document.createRange(); r.selectNodeContents($("mailText"));
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    btn.textContent = "Sélectionné";
  }
  try { navigator.clipboard.writeText(text).then(done, fallback); } catch (e) { fallback(); }
});

 

// Formulaire vers WhatsApp : le lien se met à jour à chaque saisie
var name = $("name"), type = $("type"), message = $("message"), send = $("send"), status = $("status");
function buildLink() {
  var text = "Bonjour, je suis " + name.value.trim() + ".\nProjet : " + type.value + ".\n" + message.value.trim();
  send.href = "https://wa.me/" + NUMBER + "?text=" + encodeURIComponent(text);
}
[name, type, message].forEach(function (el) { el.addEventListener("input", buildLink); });
send.addEventListener("click", function (e) {
  name.classList.toggle("bad", !name.value.trim());
  message.classList.toggle("bad", !message.value.trim());
  if (!name.value.trim() || !message.value.trim()) {
    e.preventDefault();
    status.textContent = "Indiquez votre nom et votre message.";
    return;
  }
  buildLink();
  status.textContent = "WhatsApp s'ouvre dans un nouvel onglet.";
});
$("form").addEventListener("submit", function (e) { e.preventDefault(); });
