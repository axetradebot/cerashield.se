// Scroll reveal: adds .in to sections and grid items as they enter the viewport.
export function setupReveal() {
  const root = document.documentElement;
  if (!("IntersectionObserver" in window)) { root.classList.remove("js"); return () => {}; }
  window.__rv = true;
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
    { threshold: 0.06, rootMargin: "0px 0px -7% 0px" }
  );
  document.querySelectorAll(".sec:not(.in)").forEach((el) => io.observe(el));
  document
    .querySelectorAll(".cards > *, .gallery > *, .team > *, .quotes > *, .logos > *, .tiles > *, .acc > details, .btn-row > *")
    .forEach((el) => {
      if (el.classList.contains("in")) return;
      const i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty("--i", String(i % 6));
      el.classList.add("rv");
      io.observe(el);
    });
  return () => io.disconnect();
}
