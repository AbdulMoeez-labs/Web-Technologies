// login info is kept in localStorage after logging in (token + name/email)

function getToken() {
  return localStorage.getItem("token");
}

function getUser() {
  return JSON.parse(localStorage.getItem("user")) || null;
}

function saveLogin(token, user) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

// only allow our own pages after login, e.g. "checkout.html"
function getNextPage() {
  let next = new URLSearchParams(window.location.search).get("next");
  if (next && /^[a-z-]+\.html$/.test(next)) return next;
  return "index.html";
}

// header shows "Login" or "Hi, name | My Orders | Logout"
function showUserInHeader() {
  let area = document.getElementById("user-area");
  if (!area) return;

  let user = getUser();
  if (user && getToken()) {
    area.innerHTML = "";
    let hi = document.createElement("span");
    hi.textContent = "Hi, " + user.name.split(" ")[0]; // textContent so a name can't inject html
    area.appendChild(hi);
    area.insertAdjacentHTML("beforeend", `<a href="orders.html">My Orders</a><a href="#" id="logout-link">Logout</a>`);

    document.getElementById("logout-link").addEventListener("click", function (e) {
      e.preventDefault();
      logout();
      window.location.href = "index.html";
    });
  } else {
    area.innerHTML = `<a href="login.html">Login</a>`;
  }
}

showUserInHeader();
