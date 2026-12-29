const root = document.documentElement;
let savedTheme;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch {}

root.dataset.theme = savedTheme === "dark" || savedTheme === "light"
  ? savedTheme
  : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("theme-toggle");
  function syncButton() {
    button.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  }
  syncButton();
  button.hidden = false;
  button.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    syncButton();
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch {}
  });
});
