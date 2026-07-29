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

  function refreshPreview() {
    const collage = document.getElementById("color-preview");
    const frontImg = document.getElementById("preview-front");
    const frontCap = document.getElementById("preview-front-cap");
    const backFig = document.getElementById("preview-back-fig");
    const backImg = document.getElementById("preview-back");
    if (!collage || !frontImg || !frontCap || !backFig || !backImg) return;
    const color = state.color;
    const isComplete = state.pkg === "complete";
    collage.classList.add("swapping");
    setTimeout(function () {
      frontImg.src = CONFIG.previewImages.front[color];
      frontImg.alt = color + (isComplete ? " front pair" : " clip-on stand pair");
      frontCap.textContent = isComplete ? "Front pair" : "";
      backFig.hidden = !isComplete;
      backImg.src = CONFIG.previewImages.back[color];
      backImg.alt = color + " back pair";
      collage.classList.remove("swapping");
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
        refreshPreview();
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
    Object.values(CONFIG.previewImages).forEach(function (byColor) {
      Object.values(byColor).forEach(function (src) {
        new Image().src = src; // pre-warm all variants so swaps are instant
      });
    });
    renderPrices();
    bindSelectors("data-color", "color");
    bindSelectors("data-pkg", "pkg");
    refreshLinks();
    refreshPreview();
  });
})();
