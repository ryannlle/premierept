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


// ---------- Footer: keep the copyright year up to date ----------

// The HTML already says 2026, so the page still makes sense if
// JavaScript is off. This swaps in the current year automatically.
const yearSpan = document.getElementById("current-year");
yearSpan.textContent = new Date().getFullYear();


// ---------- Patient Resources: FAQ search ----------

// Only runs on the Patient Resources page (other pages don't have the search box)
const faqSearch = document.getElementById("faq-search");

if (faqSearch) {
  const faqItems = document.querySelectorAll(".faq-item");
  const noResults = document.getElementById("no-results");

  faqSearch.addEventListener("input", function () {
    const searchText = faqSearch.value.toLowerCase().trim();
    let matchCount = 0;

    // Hide every question that doesn't contain the search text
    faqItems.forEach(function (item) {
      const isMatch = item.textContent.toLowerCase().includes(searchText);
      item.hidden = !isMatch;

      if (isMatch) {
        matchCount++;
      }
    });

    noResults.hidden = matchCount > 0;
  });
}


// ---------- Contact Us: appointment request form ----------

// Only runs on the Contact Us page (other pages don't have this form).
// The site has no server, so the form opens the visitor's e-mail app
// with the request already written. They just press Send.
const appointmentForm = document.getElementById("appointment-form");

if (appointmentForm) {
  const formStatus = document.getElementById("form-status");

  // The "submit" event only fires after the browser has checked
  // every required field, so we know all the answers are filled in.
  appointmentForm.addEventListener("submit", function (event) {
    // Stop the browser from reloading the page
    event.preventDefault();

    const name = document.getElementById("patient-name").value.trim();
    const phone = document.getElementById("patient-phone").value.trim();
    const visit = document.getElementById("visit-type").value;
    const time = document.getElementById("visit-time").value;
    const notes = document.getElementById("visit-notes").value.trim();

    const subject = "Appointment request - " + name;
    const body =
      "Name: " + name + "\n" +
      "Phone: " + phone + "\n" +
      "Visit type: " + visit + "\n" +
      "Preferred time: " + time + "\n" +
      "Notes: " + (notes || "None");

    // encodeURIComponent turns spaces and line breaks into a form
    // that is safe to put inside a link
    const emailLink =
      "mailto:info@premierept.net" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    window.location.href = emailLink;

    // Some computers have no e-mail app set up, so also show a link
    // they can click, plus the phone number. We build the link with
    // createElement instead of innerHTML so nothing the visitor typed
    // can be read as HTML.
    const fallbackLink = document.createElement("a");
    fallbackLink.href = emailLink;
    fallbackLink.id = "email-fallback";
    fallbackLink.textContent = "click here to e-mail us";

    formStatus.textContent = "Your e-mail app should open with your request. If it didn't, ";
    formStatus.append(fallbackLink, " or call 949-900-1300.");
  });
}
