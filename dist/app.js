(() => {
  "use strict";
  document.documentElement.classList.add("js");
  const menu = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#navigation");
  const closeMenu = () => {
    navigation.dataset.open = "false";
    menu.setAttribute("aria-expanded", "false");
  };
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    navigation.dataset.open = String(open);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia("(min-width: 641px)").addEventListener("change", closeMenu);

  const dialog = document.querySelector("#booking-dialog");
  let bookingUrl = null;
  try {
    const candidate = new URL(window.KRINGEL_CONFIG?.bookingUrl);
    if (candidate.protocol === "https:" && !candidate.username && !candidate.password) {
      bookingUrl = candidate.href;
    }
  } catch { /* An empty calendar URL uses the honest LinkedIn fallback. */ }
  for (const link of document.querySelectorAll("[data-booking]")) {
    if (bookingUrl) {
      link.href = bookingUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `${link.textContent.trim()} (opens in a new tab)`);
    } else if (typeof dialog.showModal === "function") {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        dialog.showModal();
      });
    }
  }
  if (bookingUrl) {
    document.querySelector("[data-calendar-status]").textContent = "Choose a time on our calendar, or connect with either founder on LinkedIn.";
  }
  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  document.querySelector("[data-year]").textContent = new Date().getFullYear();
})();
