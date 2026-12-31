// product details, review form, saving reviews, ratings.
const product = products.find(p => p.id === Number(params.get("id")));
const bars = { fabric: "Fabric quality", fit: "Fit", color: "Color lasting", value: "Value for money" };
const allScores = ["stars", "fabric", "fit", "color", "value"];

// Saved reviews live in the browser
function loadSaved() {
  try { return JSON.parse(localStorage.getItem("reviews")) || []; }
  catch (e) { return []; }
}

// the rating bars and the reviews
function refresh() {
  const list = sampleReviews.concat(loadSaved()).filter(r => r.productId === product.id);
  getEl("bars").innerHTML = "";
  getEl("reviews").innerHTML = "";
  const average = key => list.reduce((sum, r) => sum + r[key], 0) / list.length;

  getEl("summary").textContent = list.length === 0
    ? "No reviews yet"
    : average("stars").toFixed(1) + " / 5 from " + list.length + " review" + (list.length > 1 ? "s" : "");
  if (list.length === 0) makeEl(getEl("reviews"), "p", "No reviews yet. Be the first.");
  else Object.keys(bars).forEach(key => {
    const row = makeEl(getEl("bars"), "div", bars[key] + ": " + average(key).toFixed(1));
    const meter = makeEl(row, "meter");
    meter.min = 0; meter.max = 5; meter.value = average(key);
  });
  list.forEach(r => makeEl(getEl("reviews"), "p", r.name + " (" + r.stars + "/5): " + r.comment));
}

if (!product) {
  getEl("details").textContent = "Product not found. Go back to the home page.";
  getEl("reviewForm").hidden = true;
  makeCrumb(getEl("crumb"), [["Home", "index.html"]]);
} else {
  makeCrumb(getEl("crumb"), [["Home", "index.html"],
    [product.brand, "brand.html?brand=" + encodeURIComponent(product.brand)], [product.name, ""]]);
  if (product.image) {                      // photo if the product has one, otherwise a letter block
    const img = makeEl(getEl("details"), "img");
    img.src = product.image;
    img.alt = product.name;
    img.className = "product-photo";
  } else {
    makeEl(getEl("details"), "div", product.name[0]).className = "thumb big";
  }
  const info = makeEl(getEl("details"), "div");
  makeEl(info, "h1", product.name);
  makeEl(info, "p", product.brand + ", Rs. " + product.price);
  makeEl(info, "p", "Fabric: " + product.fabric + ". Sizes: " + product.sizes);
  makeEl(info, "p", "").id = "summary";

  // Fill every score dropdown with 5 down to 1
  document.querySelectorAll(".score").forEach(select => {
    for (let n = 5; n >= 1; n--) makeEl(select, "option", n);
  });

  // Only logged in users can post a review
  const user = currentUser();
  if (user) {
    getEl("name").defaultValue = user;            // stays filled after the form resets
    getEl("name").readOnly = true;
  } else {
    const note = document.createElement("p");
    note.className = "panel";
    makeEl(note, "a", "Log in").href = "login.html?next=" + encodeURIComponent("product.html?id=" + product.id);
    note.append(" to add your review.");
    getEl("reviewForm").before(note);
    getEl("reviewForm").hidden = true;
  }

  getEl("reviewForm").onsubmit = event => {
    event.preventDefault();                       // stop the page from reloading
    const review = { productId: product.id, name: getEl("name").value.trim(), comment: getEl("comment").value.trim() };
    if (review.name === "" || review.comment === "") {
      getEl("message").textContent = "Enter your name and a comment.";
      return;
    }
    allScores.forEach(key => review[key] = Number(getEl(key).value));
    try {
      localStorage.setItem("reviews", JSON.stringify(loadSaved().concat(review)));
      getEl("message").textContent = "Review posted.";
      getEl("reviewForm").reset();
      refresh();
    } catch (e) {
      getEl("message").textContent = "Your browser blocked saving.";
    }
  };
  refresh();
}
