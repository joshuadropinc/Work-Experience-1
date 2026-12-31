const toggle = document.querySelector(".nav__toggle");
const dialog = document.querySelector("#mobile-nav");
const closeButton = dialog?.querySelector(".nav-close");

toggle?.addEventListener("click", () => {
  if (!dialog.open) dialog.showModal();
});

closeButton?.addEventListener("click", () => dialog.close());

dialog?.addEventListener("close", () => {
  toggle.setAttribute("aria-expanded", "false");
});

toggle?.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", "true");
});

dialog?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => dialog.close());
});