// Google tag container, which reports to Google Analytics (G-DS3S8F6DNK).
export const GTM_ID = "GTM-WKHW6M79";

// Applies the theme before first paint so the page never flashes.
// Saved choice first, then the OS preference, then dark.
export const THEME_SCRIPT = `(function () {
  var dark = true;
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") dark = saved === "dark";
    else if (window.matchMedia) dark = !window.matchMedia("(prefers-color-scheme: light)").matches;
  } catch (e) {}
  document.documentElement.classList.add(dark ? "dark-mode" : "light-mode");
})();`;

export const GTAG_SCRIPT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`;
