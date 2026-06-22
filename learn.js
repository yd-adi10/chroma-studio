/* ==========================================================================
   CHROMA STUDIO — Background Color Changer
   Simple, framework-free interaction layer.
   Click a swatch -> page background tints to that color.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const swatches = document.querySelectorAll(".swatch");
  const body = document.body;

  swatches.forEach(function (swatch) {
    swatch.addEventListener("click", function () {
      const color = swatch.getAttribute("data-color");
      if (!color) return;

      // Set the chosen color as a CSS variable, then enable the tint.
      body.style.setProperty("--active-color", color);
      body.classList.add("is-tinted");

      // Mark this swatch as active, clear the rest.
      swatches.forEach(function (s) {
        s.classList.remove("is-active");
      });
      swatch.classList.add("is-active");
    });
  });
});
