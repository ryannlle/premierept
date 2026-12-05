// =====================================================
// Premiere Physical Therapy - shared JavaScript
// =====================================================


// ---------- Navigation bar: "Menu" button on small screens ----------

const nav = document.querySelector(".site-nav");
const menuButton = document.querySelector(".nav-toggle");

// Start with the menu closed. We add this class with JavaScript
// (not in the HTML) so the links still show if JavaScript is off.
nav.classList.add("is-closed");

menuButton.addEventListener("click", function () {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  // Flip the menu open or closed
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("is-closed");
});
