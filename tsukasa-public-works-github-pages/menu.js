document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector("#site-menu-toggle");
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".nav");

  if (!menuToggle || !header || !nav) {
    return;
  }

  const closeMenu = () => {
    menuToggle.checked = false;
    nav.querySelectorAll("details[open]").forEach((details) => {
      details.removeAttribute("open");
    });
  };

  document.addEventListener("click", (event) => {
    if (menuToggle.checked && !header.contains(event.target)) {
      closeMenu();
    }
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  const revealItems = document.querySelectorAll(".about-points article, .recruit-cta, .company-route, .friendly-contact");

  if (!revealItems.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.18
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
});
