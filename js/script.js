const singles = document.querySelectorAll(
  ".home .eyebrow, .home h1, .home .intro, .home .statement, .portrait, .contact, .home-links, " +
  ".page:not(.home) .eyebrow, .page:not(.home) h1, .lead, .credit, .section-label, .game-card, " +
  ".hearts-title, .album, .hearts-text, .film, .life-bottom"
);

singles.forEach(function (item) {
  item.classList.add("reveal");
});

document.querySelectorAll(".stagger").forEach(function (row) {
  Array.from(row.children).forEach(function (child, i) {
    child.classList.add("reveal");
    child.style.setProperty("--delay", (i * 0.18) + "s");
  });
});

const heroOrder = [".home .eyebrow", ".home h1", ".portrait", ".home .intro", ".home .statement", ".contact", ".home-links"];

heroOrder.forEach(function (selector, i) {
  const el = document.querySelector(selector);
  if (el) {
    el.style.setProperty("--delay", (0.15 + i * 0.2) + "s");
  }
});

document.querySelector(".hearts-text").style.setProperty("--delay", "0.3s");

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

document.querySelectorAll(".reveal").forEach(function (item) {
  observer.observe(item);
});
