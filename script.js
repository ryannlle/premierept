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
// This is a class project, so the form is a demo: nothing is sent or saved.
const appointmentForm = document.getElementById("appointment-form");

if (appointmentForm) {
  const formStatus = document.getElementById("form-status");

  // The "submit" event only fires after the browser has checked
  // every required field, so we know all the answers are filled in.
  appointmentForm.addEventListener("submit", function (event) {
    // Stop the browser from sending the form or reloading the page
    event.preventDefault();

    formStatus.textContent =
      "Demo only: no request was sent. This is a student project. " +
      "To book a real appointment, call Premiere PT at 949-900-1300.";

    // Clear the answers
    appointmentForm.reset();
  });
}


// ---------- Homepage: testimonial slider ----------

// Only runs on the homepage. Shows one quote at a time with
// Previous / Next buttons. Without JavaScript all quotes just show.
const quoteSlider = document.getElementById("quote-slider");

if (quoteSlider) {
  const quotes = quoteSlider.querySelectorAll(".home-quote");
  const quoteControls = document.querySelector(".quote-controls");
  const quoteCount = document.getElementById("quote-count");
  let currentQuote = 0;

  function showQuote(index) {
    // Wrap around: after the last quote comes the first, and back
    currentQuote = (index + quotes.length) % quotes.length;

    quotes.forEach(function (quote, i) {
      quote.classList.toggle("is-hidden", i !== currentQuote);
    });

    quoteCount.textContent = (currentQuote + 1) + " of " + quotes.length;
  }

  quoteSlider.classList.add("js-slider");
  quoteControls.hidden = false;
  showQuote(0);

  document.getElementById("quote-prev").addEventListener("click", function () {
    showQuote(currentQuote - 1);
  });

  document.getElementById("quote-next").addEventListener("click", function () {
    showQuote(currentQuote + 1);
  });
}
