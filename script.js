// EDIT YOUR PERSONAL DETAILS IN THIS FILE.
const runnerJourney = {
  stats: {
    distance: "ADD KM", // Example: "245.7 km"
    races: "ADD NUMBER", // Example: "12"
    best10k: "ADD TIME", // Example: "42:17"
    pace: "ADD PACE" // Example: "4:12 /km"
  },
  socials: {
    instagram: "", // Paste your Instagram profile URL
    youtube: "",   // Paste your YouTube channel URL
    strava: ""     // Paste your Strava profile URL
  }
};

document.querySelectorAll("[data-stat]").forEach(el => {
  const key = el.dataset.stat;
  if (runnerJourney.stats[key]) el.textContent = runnerJourney.stats[key];
});
document.querySelectorAll("[data-social]").forEach(link => {
  const url = runnerJourney.socials[link.dataset.social];
  if (url) { link.href = url; link.target = "_blank"; link.rel = "noopener noreferrer"; }
  else link.addEventListener("click", event => {
    event.preventDefault();
    alert("Add your profile link in script.js to activate this button.");
  });
});
document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
