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


// Patient Resources FAQ search
const faqSearch = document.getElementById("faq-search");

if (faqSearch) {
    const faqItems = document.querySelectorAll(".faq-item");
    const noResults = document.getElementById("no-results");

    faqSearch.addEventListener("input", function () {
        const searchText = faqSearch.value.toLowerCase().trim();
        let matchCount = 0;

        faqItems.forEach(function (item) {
            const questionText = item.textContent.toLowerCase();

            if (questionText.includes(searchText)) {
                item.hidden = false;
                matchCount++;
            } else {
                item.hidden = true;
            }
        });

        noResults.hidden = matchCount !== 0;
    });
}


// ---------- Contact Us: appointment request demo ----------

// Only runs on the Contact Us page (other pages don't have this form)
const appointmentForm = document.getElementById("appointment-form");

if (appointmentForm) {
    const confirmation = document.getElementById("confirmation");

    appointmentForm.addEventListener("submit", function (event) {
        // Stop the page from reloading, since this is only a demo
        event.preventDefault();

        const visit = document.getElementById("visit-type").value;
        const time = document.getElementById("visit-time").value;

        confirmation.textContent =
            "Sample request: " + visit + " (" + time + "). No appointment has been booked.";
    });

    // Clear the message when a choice changes
    appointmentForm.addEventListener("change", function () {
        confirmation.textContent = "";
    });
}
