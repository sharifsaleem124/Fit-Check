// brand.js (Sharif and Ali): products of one brand, with search and category filter.
const brandName = params.get("brand");
const brandProducts = products.filter(p => p.brand === brandName);

// Show one clickable card for every product in the list
function showProducts(list) {
  const box = getEl("products");
  box.innerHTML = "";                         // remove old cards first
  if (list.length === 0) makeEl(box, "p", "No products found.");
  list.forEach(p => {
    const card = makeEl(box, "a");
    card.className = "card";
    card.href = "product.html?id=" + p.id;    // opens that product's page
    if (p.image) {
      const img = makeEl(card, "img");
      img.src = p.image;
      img.alt = p.name;
    } else {
      makeEl(card, "div", p.name[0]).className = "thumb";
    }
    makeEl(card, "h3", p.name);
    makeEl(card, "p", "Rs. " + p.price + ", " + p.category);
  });
}

// Keep only the products that match BOTH the search text and the category
function filterProducts() {
  const text = getEl("search").value.toLowerCase();
  const category = getEl("category").value;   // "" means All
  showProducts(brandProducts.filter(p =>
    p.name.toLowerCase().includes(text) &&
    (category === "" || p.category === category)));
}

if (brandProducts.length === 0) {             // wrong or missing brand in the address
  getEl("brandName").textContent = "Brand not found";
  getEl("tools").hidden = true;
  makeCrumb(getEl("crumb"), [["Home", "index.html"]]);
} else {
  const brand = brands.find(b => b.name === brandName);
  getEl("brandName").textContent = brandName;
  getEl("brandInfo").textContent = (brand ? brand.info + ". " : "") + brandProducts.length + " products";
  if (brand) makeBrandLogo(getEl("brandLogo"), brand);
  makeCrumb(getEl("crumb"), [["Home", "index.html"], [brandName, ""]]);
  getEl("search").oninput = filterProducts;      // every key typed
  getEl("category").onchange = filterProducts;   // dropdown changed
  filterProducts();                              // show everything at first
}
