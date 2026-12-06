// =====================================================
// Homepage-only JavaScript (linked only from index.html)
// =====================================================


// ---------- Footer: keep the copyright year up to date ----------

// The HTML already says 2026, so the page still makes sense if
// JavaScript is off. This swaps in the current year automatically.
const yearSpan = document.getElementById("current-year");
yearSpan.textContent = new Date().getFullYear();
