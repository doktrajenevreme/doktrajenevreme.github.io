// Sadržaj je vidljiv bez JavaScripta. Posle prvog otkrivanja element izlazi iz posmatranja.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.replace("reveal-pending", "reveal-in");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0 });

  for (const element of document.querySelectorAll("[data-reveal]")) {
    element.classList.add("reveal-pending");
    observer.observe(element);
  }
}

// Na početnom ekranu strelica za povratak nije potrebna.
if ("IntersectionObserver" in window) {
  const hero = document.querySelector("#vrh");
  const backTop = document.querySelector(".back-top");

  backTop.hidden = true;
  backTop.classList.add("back-top--floating");

  const heroObserver = new IntersectionObserver(([entry]) => {
    backTop.hidden = entry.isIntersecting;
  });
  heroObserver.observe(hero);
}
