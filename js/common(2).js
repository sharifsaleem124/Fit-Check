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
// Values from the address
const params = new URLSearchParams(location.search);
// parts is a list like [["Home", "index.html"], ["Urban Thread", ""]] (no link = plain text)
function makeCrumb(box, parts) {
  parts.forEach((part, i) => {
    if (i > 0) box.append(" / ");
    if (part[1]) makeEl(box, "a", part[0]).href = part[1];
    else box.append(part[0]);
  });
}

// Show a brand's logo on a white box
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

// Name of the logged in user, or null
function currentUser() {
  try { return localStorage.getItem("currentUser"); }
  catch (e) { return null; }
}

// Add "Log in" or "Log out" to the menu bar on every page
(function () {
  const nav = document.querySelector("nav");
  const user = currentUser();
  if (!user) {
    makeEl(nav, "a", "Log in").href = "login.html";
    return;
  }
  const link = makeEl(nav, "a", "Log out (" + user + ")");
  link.href = "#";
  link.onclick = event => {
    event.preventDefault();
    localStorage.removeItem("currentUser");
    location.reload();
  };
})();
