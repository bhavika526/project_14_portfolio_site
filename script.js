// Menu button for small screens. It keeps aria-expanded in sync with the menu.
document.documentElement.classList.add("js");

const toggle = document.querySelector(".nav-toggle");
const list = document.getElementById("nav-list");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  list.classList.toggle("open", open);
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

// Escape closes the menu and returns focus to the button
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});