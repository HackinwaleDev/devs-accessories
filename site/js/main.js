"use strict";

(function () {
  const state = { color: "Silver", pkg: "complete" };

  function formatPrice(amount) {
    return CONFIG.currency + amount.toLocaleString("en-NG");
  }

  function buildWhatsAppUrl(pkgKey, color) {
    const pkg = CONFIG.packages[pkgKey];
    if (!pkg) return "https://wa.me/" + CONFIG.whatsappNumber;
    const message =
      "Hi Devs Accessories! I'd like to order the Clip-On Laptop Stand.\n" +
      "Package: " + pkg.label + " — " + formatPrice(pkg.price) + "\n" +
      "Color: " + color + "\n" +
      CONFIG.source;
    return (
      "https://wa.me/" +
      CONFIG.whatsappNumber +
      "?text=" +
      encodeURIComponent(message)
    );
  }

  function refreshLinks() {
    document.querySelectorAll("[data-wa-order]").forEach(function (link) {
      link.href = buildWhatsAppUrl(state.pkg, state.color);
    });
    document.querySelectorAll("[data-wa-plain]").forEach(function (link) {
      link.href =
        "https://wa.me/" +
        CONFIG.whatsappNumber +
        "?text=" +
        encodeURIComponent(
          "Hi Devs Accessories! I have a question about the Clip-On Laptop Stand. " +
            CONFIG.source
        );
    });
  }

  function refreshColorPreview() {
    const preview = document.getElementById("color-preview");
    if (!preview) return;
    const src = CONFIG.colorImages[state.color];
    if (!src) return;
    const color = state.color;
    preview.classList.add("swapping");
    setTimeout(function () {
      preview.src = src;
      preview.alt = color + " clip-on laptop stand pair";
      preview.classList.remove("swapping");
    }, 180);
  }

  function bindSelectors(attr, stateKey) {
    document.querySelectorAll("[" + attr + "]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document
          .querySelectorAll("[" + attr + "]")
          .forEach(function (b) { b.classList.remove("selected"); });
        btn.classList.add("selected");
        state[stateKey] = btn.getAttribute(attr);
        refreshLinks();
        if (stateKey === "color") refreshColorPreview();
      });
    });
  }

  function renderPrices() {
    document.querySelectorAll("[data-price]").forEach(function (el) {
      const pkg = CONFIG.packages[el.getAttribute("data-price")];
      if (pkg) el.textContent = formatPrice(pkg.price);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    Object.values(CONFIG.colorImages).forEach(function (src) {
      new Image().src = src; // pre-warm both variants so swaps are instant
    });
    renderPrices();
    bindSelectors("data-color", "color");
    bindSelectors("data-pkg", "pkg");
    refreshLinks();
  });
})();
