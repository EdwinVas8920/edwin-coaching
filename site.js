/**
 * SITE_LINKS — change outbound URLs here.
 * This overwrites every [data-link] on the page, in this tab.
 *
 * apply      Every "Apply" button. The Typeform application.
 * waitlist   "Join the waitlist" on The Circle. Still the application
 *            until the community platform exists — then change this one.
 * instagram  Footer profile link.
 *
 * The matching href attributes in index.html are only a fallback
 * for when JavaScript does not run. With JavaScript, this object wins.
 */
const SITE_LINKS = {
  apply: "https://form.typeform.com/to/Kw2VQTml",
  waitlist: "https://form.typeform.com/to/Kw2VQTml",
  instagram: "https://instagram.com/edwinvasquez_bhd",
};

function applyOutboundLinks() {
  const nodes = document.querySelectorAll("[data-link]");
  nodes.forEach((node) => {
    const key = node.getAttribute("data-link");
    const url = SITE_LINKS[key];
    if (!url) return;
    node.setAttribute("href", url);
  });
}

function setYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function setupReveal() {
  document.documentElement.classList.add("js");
  const nodes = document.querySelectorAll("[data-reveal]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
  );

  nodes.forEach((node) => observer.observe(node));
}

applyOutboundLinks();
setYear();
setupReveal();
