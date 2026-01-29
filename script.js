const mobileNav = document.getElementById("mobileNav");
const burger = document.querySelector(".burger");

function setMobileOpen(isOpen) {
  if (!mobileNav || !burger) return;
  burger.setAttribute("aria-expanded", String(isOpen));
  mobileNav.setAttribute("data-open", isOpen ? "true" : "false");
  mobileNav.setAttribute("aria-hidden", isOpen ? "false" : "true");
  document.documentElement.classList.toggle("nav-open", isOpen);
}

if (burger && mobileNav) {
  burger.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    setMobileOpen(!isOpen);
  });

  mobileNav.addEventListener("click", (e) => {
    const target = e.target;
    if (!target) return;

    if (target.matches("[data-close]")) {
      setMobileOpen(false);
      return;
    }

    if (target.matches("a")) {
      setMobileOpen(false);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMobileOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 761px)").matches) setMobileOpen(false);
  });

  // Ensure initial state is closed.
  setMobileOpen(false);
}
