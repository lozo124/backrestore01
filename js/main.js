/* ---------- 1. Scroll animations ---------- */
var animEls = document.querySelectorAll(".fade-in");
function checkFade() {
  animEls.forEach(function(el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", checkFade, { passive: true });
checkFade();

/* ---------- 2. Back-to-top / mobile CTA scroll reveal ---------- */
var backToTop = document.getElementById("back-to-top");
var mobileCta = document.getElementById("mobile-cta");
var ticking = false;

function onScroll() {
  if (!ticking) {
    requestAnimationFrame(function() {
      if (mobileCta) {
        mobileCta.classList.toggle("visible", window.scrollY > 300);
      }
      if (backToTop) {
        backToTop.classList.toggle("visible", window.scrollY > 600);
      }
      ticking = false;
    });
    ticking = true;
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- 3. Dynamic article date (today − 2 days) ---------- */
var dateEl = document.getElementById("article-date");
if (dateEl) {
  var MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  var d = new Date();
  d.setDate(d.getDate() - 2);
  dateEl.textContent = d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
}
