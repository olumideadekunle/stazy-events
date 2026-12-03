// ===== Shared configuration & progressive enhancement for Stazy Concept =====
const STAZY = {
  brandName: "Stazy Concept",
  founded: "November 1, 2012",
  domain: "https://stazyevents.dpdns.org",
  phones: ["+2348031813348", "+2348026266300"],
  whatsapp: "2348031813348", // Primary WhatsApp & business line
  emails: ["stazyconcept@gmail.com", "stazyevent@gmail.com"],
  address: "Ketu, Lagos, Nigeria",
  serviceArea: "Lagos, Nationwide & Global Destinations",
  // Replace with exact profile URLs when ready
  socials: {
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/",
    facebook: "https://www.facebook.com/"
  }
};

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    const isHidden = mobileMenu.classList.toggle("hidden");
    menuBtn.setAttribute("aria-expanded", String(!isHidden));
  });
}

// Progressive reveal animation (only when JS runs & user allows motion)
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}

// Light-dismiss fallback for browsers without native <dialog closedby="any"> (e.g. Safari)
function enableDialogLightDismiss(dialog) {
  if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
  const isOutside = (event) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };
  let pressedOutside = false;
  dialog.addEventListener("pointerdown", (event) => {
    pressedOutside = isOutside(event);
  });
  dialog.addEventListener("pointerup", (event) => {
    if (pressedOutside && isOutside(event)) {
      dialog.close();
    }
  });
}

document.querySelectorAll('dialog[closedby="any"]').forEach(enableDialogLightDismiss);
