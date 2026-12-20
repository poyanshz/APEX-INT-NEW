(() => {
  const visual = document.querySelector(".hero__visual");
  const card = document.querySelector(".product-card");
  if (
    visual &&
    card &&
    window.matchMedia("(hover: hover)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    visual.addEventListener("pointermove", (event) => {
      const bounds = visual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.style.setProperty("--tilt-x", `${(x * 8).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(y * -5).toFixed(2)}deg`);
    });
    visual.addEventListener("pointerleave", () => {
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    });
  }
})();
