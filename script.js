const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");
const page = window.location.pathname.split("/").pop() || "index.html";

header.innerHTML = `
  <header class="site-header">
    <div class="container nav">
      <a class="logo" href="index.html"><span class="logo-mark">✧</span><span class="logo-text">Namaste<small>Breathwork & Yoga</small></span></a>
      <button class="menu-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
      <nav class="nav-links" aria-label="Main navigation">
        <a href="index.html" class="${page === "index.html" ? "active" : ""}">Home</a>
        <a href="about.html" class="${page === "about.html" ? "active" : ""}">About</a>
        <a href="schedule.html" class="${page === "schedule.html" ? "active" : ""}">Schedule</a>
        <a href="contact.html" class="${page === "contact.html" ? "active" : ""}">Contact</a>
        <a class="nav-cta" href="contact.html#intro-registration">Register for Event</a>
      </nav>
    </div>
  </header>
`;

footer.innerHTML = `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div><a class="logo footer-logo" href="index.html"><span class="logo-mark">✧</span><span class="logo-text">Namaste<small>Breathwork & Yoga</small></span></a><p>2913 3rd Street<br>Santa Monica, California</p></div>
      <nav><a href="index.html">Home</a><a href="about.html">About</a><a href="schedule.html">Schedule</a><a href="contact.html">Contact</a></nav>
      <p>© ${new Date().getFullYear()} Namaste Breathwork & Yoga. All rights reserved.</p>
    </div>
  </footer>
`;

const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

const form = document.getElementById("registrationForm");
const message = document.getElementById("formMessage");
if (form && message) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.textContent = "You have registered your spot. Can't wait to see you on Oct 25th.";
    message.classList.add("success");
    form.reset();
  });
}
