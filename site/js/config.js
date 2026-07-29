// Single source of truth for business constants.
const CONFIG = Object.freeze({
  whatsappNumber: "2348167651401", // international format, no + or spaces
  currency: "₦", // ₦
  packages: Object.freeze({
    complete: Object.freeze({
      label: "Complete Set (Front + Back)",
      price: 5000,
      note: "4 stands — full front & back elevation",
    }),
    pair: Object.freeze({
      label: "Single Pair (Back only)",
      price: 3000,
      note: "2 stands — raises the back for the perfect angle",
    }),
  }),
  colors: Object.freeze(["Silver", "Black"]),
  colorImages: Object.freeze({
    Silver: "assets/color-silver.jpg",
    Black: "assets/color-black.jpg",
  }),
  source: "[via website]",
});
