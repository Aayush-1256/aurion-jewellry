// Progressive enhancement only: footer year and reveal-on-scroll.
// Without JS the .js class is never added, so every section is visible.
document.getElementById("year").textContent = new Date().getFullYear();
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("seen");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.documentElement.classList.add("js");
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}
