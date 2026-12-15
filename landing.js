// Meneruskan parameter UTM dari landing page ke kuis,
// supaya sumber pengunjung (Instagram, Facebook, dst) tidak hilang.
const params = window.location.search;   // contoh: ?utm_source=instagram

document.querySelectorAll("[data-cta]").forEach(function (a) {
  a.href = "index.html" + params;
  // Tempat pasang event Meta Pixel nanti, misalnya:
  // a.addEventListener("click", function () { fbq("track", "ViewContent"); });
});