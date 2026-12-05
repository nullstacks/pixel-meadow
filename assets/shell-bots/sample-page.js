// The native disclosure and the text card both work without this enhancement.
(() => {
  const picker = document.querySelector(".release-picker");
  function closePicker(returnFocus) {
    picker.open = false;
    if (returnFocus) picker.querySelector("summary").focus();
  }
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && picker.open) closePicker(true);
  });
  document.addEventListener("pointerdown", event => {
    if (picker.open && !picker.contains(event.target)) closePicker(false);
  });
  picker.addEventListener("click", event => {
    const link = event.target.closest("a[href^='#']");
    if (!link) return;
    const target = document.getElementById(link.hash.slice(1));
    closePicker(false);
    if (target) {
      target.tabIndex = -1;
      target.focus();
    }
  });
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("entering");
    observer.disconnect();
  });
  observer.observe(document.querySelector(".sample-feature"));
})();
