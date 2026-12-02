try {
  var theme = localStorage.getItem("vibe-code-theme");
  var dark = theme
    ? theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;

  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
} catch (_) {
  // The CSS color scheme remains available when browser storage is disabled.
}
