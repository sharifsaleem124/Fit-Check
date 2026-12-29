// home.js (Sharif): shows one card for every brand.
brands.forEach(brand => {
  const count = products.filter(p => p.brand === brand.name).length;
  const card = makeEl(getEl("brands"), "a");
  card.className = "card";
  card.href = "brand.html?brand=" + encodeURIComponent(brand.name);  // opens that brand
  makeBrandLogo(card, brand);                                        // logo (or name) box
  makeEl(card, "h3", brand.name);
  makeEl(card, "p", brand.info + ". " + count + " products");
});
