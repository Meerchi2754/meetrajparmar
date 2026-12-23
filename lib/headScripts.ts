export const GTM_ID = "GTM-K63DVN22";
export const GA_ID = "G-W8DHH3PS5K";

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

export const GTM_SCRIPT = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({"gtm.start":new Date().getTime(),event:"gtm.js"});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!="dataLayer"?"&l="+l:"";
j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,"script","dataLayer","${GTM_ID}");`;

export const GA_SCRIPT = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag("js", new Date());
gtag("config", "${GA_ID}");`;
