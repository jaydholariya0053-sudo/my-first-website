
document.documentElement.classList.add("js");

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.innerHTML = open ? "&#10005;" : "&#9776;";
}

menuBtn.addEventListener("click", () =>
  setMenu(!menu.classList.contains("open"))
);

menu.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => setMenu(false))
);

// Footer year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Back to top
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", () => {
  toTop.classList.toggle("show", window.scrollY > 400);
}, { passive: true });

toTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

// Active menu links
const links = [...menu.querySelectorAll("a")];
const sections = links
  .map(a => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l =>
          l.classList.toggle(
            "active",
            l.getAttribute("href") === "#" + e.target.id
          )
        );
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach(s => spy.observe(s));
}

// Reveal and counters
function countUp(el) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const duration = 1200;

  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * p);
    if (p < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;

      e.target.classList.add("visible");

      e.target.querySelectorAll("[data-count]")
        .forEach(countUp);

      obs.unobserve(e.target);
    });
  }, { threshold: 0.15 });

  reveals.forEach(r => io.observe(r));
} else {
  reveals.forEach(r => r.classList.add("visible"));

  document.querySelectorAll("[data-count]").forEach(el => {
    el.textContent = el.dataset.count;
  });
}

// Contact form validation
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", e => {
  e.preventDefault();

  const name = form.elements.namedItem("name");
  const email = form.elements.namedItem("email");
  const message = form.elements.namedItem("message");

  [name, email, message].forEach(f =>
    f.classList.remove("invalid")
  );

  msg.className = "form-msg";

  const emailOk =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

  if (!name.value.trim()) {
    name.classList.add("invalid");
    return showError("Please enter your name.", name);
  }

  if (!emailOk) {
    email.classList.add("invalid");
    return showError("Please enter a valid email.", email);
  }

  if (message.value.trim().length < 5) {
    message.classList.add("invalid");
    return showError("Please write a short message.", message);
  }

  msg.textContent =
    "Thank you, " + name.value.trim() +
    "! Your message is ready to send.";

  msg.classList.add("ok");
  form.reset();
});

function showError(text, field) {
  msg.textContent = text;
  msg.classList.add("error");
  field.focus();
}
