// log in and create account. Accounts are saved in this browser only.
function loadUsers() {
  try { return JSON.parse(localStorage.getItem("users")) || []; }
  catch (e) { return []; }
}

// Turn the password into a scrambled code, so the password itself is never saved
async function hashPassword(username, password) {
  const bytes = new TextEncoder().encode(username.toLowerCase() + ":" + password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}

// Go back to the product the person came from, otherwise the home page
function goBack() {
  const next = params.get("next");
  location.href = /^product\.html\?id=\d+$/.test(next) ? next : "index.html";
}

getEl("loginForm").onsubmit = async event => {
  event.preventDefault();
  const creating = event.submitter && event.submitter.value === "signup";
  const username = getEl("username").value.trim();
  const password = getEl("password").value;
  const say = text => getEl("message").textContent = text;

  if (username === "" || password === "") return say("Enter a username and password.");
  if (creating && password.length < 6) return say("Password must be at least 6 characters.");

  try {
    const users = loadUsers();
    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    const hash = await hashPassword(username, password);

    if (creating) {
      if (user) return say("That username is taken.");
      localStorage.setItem("users", JSON.stringify(users.concat({ username, hash })));
    } else if (!user || user.hash !== hash) {
      return say("Wrong username or password.");
    }
    localStorage.setItem("currentUser", creating ? username : user.username);
    goBack();
  } catch (e) {
    say("Your browser blocked saving.");
  }
};
