// Slides the white thumb under the current site, and over to the other one before leaving.
(() => {
  const sw = document.querySelector(".sw");
  if (!sw) return;
  const thumb = sw.querySelector("i");
  const place = (a) => {
    sw.style.setProperty("--sw-w", a.offsetWidth + "px");
    sw.style.setProperty("--sw-x", a.offsetLeft - 4 + "px");
  };
  const here = sw.querySelector("[aria-current]");
  thumb.style.transition = "none";
  place(here);
  requestAnimationFrame(() => (thumb.style.transition = ""));
  document.fonts && document.fonts.ready.then(() => place(sw.querySelector("[aria-current]")));
  sw.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || a === here || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    a.classList.add("to");
    sw.classList.add("go");
    place(a);
    setTimeout(() => (location.href = a.href), 200);
  });
  // Coming back with the back button restores the page from cache with the thumb mid-move.
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    sw.classList.remove("go");
    sw.querySelectorAll(".to").forEach((a) => a.classList.remove("to"));
    place(here);
  });
})();
