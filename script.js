// Nav background on scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const links = document.getElementById("links");
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  })
);

// Typing effect
const words = ["mobile apps", "AI web apps", "desktop tools", "CNC automation", "clean UIs"];
const typed = document.getElementById("typed");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce) {
  let w = 0, i = words[0].length, deleting = true;
  const tick = () => {
    const word = words[w];
    i += deleting ? -1 : 1;
    typed.textContent = word.slice(0, i);
    let delay = deleting ? 45 : 90;
    if (!deleting && i === word.length) { deleting = true; delay = 1600; }
    else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 1600);
}

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

// Splash: logo animation, once per visit; click to skip
const splash = document.getElementById("splash");
if (splash && !document.documentElement.classList.contains("no-splash")) {
  document.body.style.overflow = "hidden";
  const close = () => {
    if (splash.classList.contains("hide")) return;
    splash.classList.add("hide");
    document.body.style.overflow = "";
    sessionStorage.setItem("splashSeen", "1");
    setTimeout(() => splash.remove(), 1100);
  };
  splash.addEventListener("click", close);
  setTimeout(close, reduce ? 900 : 2700);
}
