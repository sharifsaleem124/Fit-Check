// common.js: small helpers used by every page.

// Find an element by its id
function getEl(id) {
  return document.getElementById(id);
}

// Create a tag with text and put it inside a parent.
// textContent shows text as plain text, so typed code cannot run.
function makeEl(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text || "";
  parent.appendChild(el);
  return el;
}

// Values from the address, e.g. brand.html?brand=Urban%20Thread
const params = new URLSearchParams(location.search);

// Put a link like "Home / Brand / Product" into an element.
// parts is a list like [["Home", "index.html"], ["Urban Thread", ""]] (no link = plain text)
function makeCrumb(box, parts) {
  parts.forEach((part, i) => {
    if (i > 0) box.append(" / ");
    if (part[1]) makeEl(box, "a", part[0]).href = part[1];
    else box.append(part[0]);
  });
}

// Show a brand's logo on a white box (so dark logos stay visible on the dark theme).
// If there is no logo file yet, show the brand name as text instead.
function makeBrandLogo(parent, brand) {
  const box = makeEl(parent, "div");
  box.className = "thumb logo-box";
  function showName() {
    box.innerHTML = "";
    box.textContent = brand.name;
    box.classList.add("name-only");
  }
  if (brand.logo) {
    const img = makeEl(box, "img");
    img.src = brand.logo;
    img.alt = brand.name + " logo";
    img.onerror = showName;            // file missing: show the name instead
  } else {
    showName();
  }
  return box;
}
