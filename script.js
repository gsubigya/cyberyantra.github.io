(() => {
  "use strict";
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (toggle && nav) {
    const closeMenu = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    };
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
  }

  // Theme switch: the helmet mark in the header and footer toggles light/dark.
  const root = document.documentElement;
  const metaTheme = document.querySelector("#theme-color");
  const toggles = document.querySelectorAll("[data-theme-toggle]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const applyTheme = theme => {
    root.setAttribute("data-theme", theme);
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0a1514" : "#004643");
    const next = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    toggles.forEach(btn => { btn.setAttribute("aria-label", next); btn.setAttribute("title", next); });
  };
  applyTheme("light"); // every page load starts in light mode
  toggles.forEach(btn => btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    if (!reduceMotion.matches) {
      root.classList.add("theme-anim");
      window.setTimeout(() => root.classList.remove("theme-anim"), 450);
      const mark = btn.querySelector(".brand-logo");
      if (mark) {
        mark.classList.remove("is-flipping");
        void mark.getBoundingClientRect(); // restart the animation on rapid clicks
        mark.classList.add("is-flipping");
        mark.addEventListener("animationend", () => mark.classList.remove("is-flipping"), { once: true });
      }
    }
    applyTheme(next);
  }));
  // Back to top / home links jump instantly instead of smooth-scrolling.
  document.querySelectorAll('a[href="#top"]').forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
  }));
  // Keep the FAQ compact by allowing one answer to remain expanded at a time.
  const items = document.querySelectorAll(".faq-item");
  items.forEach(item => item.addEventListener("toggle", () => {
    if (item.open) items.forEach(other => { if (other !== item) other.open = false; });
  }));
})();
