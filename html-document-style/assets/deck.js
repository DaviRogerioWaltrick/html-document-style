/* html-document-style / deck.js
   Keyboard and scroll navigation for deck.css. Load after base.js.
   Keys: Right, Down, PageDown, Space = next. Left, Up, PageUp = previous. Home, End. N = speaker notes. */
(function () {
  const deck = document.querySelector(".deck");
  if (!deck) return;
  const slides = [...deck.querySelectorAll(".slide")];
  const bar = document.getElementById("bar"), count = document.getElementById("count");
  let cur = 0;

  function sync() {
    const mid = deck.scrollTop + deck.clientHeight / 2;
    cur = slides.findIndex(s => mid >= s.offsetTop && mid < s.offsetTop + s.offsetHeight);
    if (cur < 0) cur = 0;
    if (bar) bar.style.width = ((cur + 1) / slides.length * 100) + "%";
    if (count) count.textContent = (cur + 1) + " / " + slides.length;
  }
  function go(i) { slides[Math.max(0, Math.min(slides.length - 1, i))].scrollIntoView({ behavior: "smooth", block: "start" }); }

  deck.addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
  addEventListener("keydown", e => {
    if (e.target.closest && e.target.closest("input,textarea,select")) return;
    const k = e.key;
    if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(k)) { e.preventDefault(); go(cur + 1); }
    else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(k)) { e.preventDefault(); go(cur - 1); }
    else if (k === "Home") { e.preventDefault(); go(0); }
    else if (k === "End") { e.preventDefault(); go(slides.length - 1); }
    else if (k === "n" || k === "N") document.body.classList.toggle("show-notes");
  });
  sync();
})();
