
const API = "https://jsonplaceholder.typicode.com/users";

const grid = document.querySelector("#grid");
const statusEl = document.querySelector("#status");
const search = document.querySelector("#search");
const sortBtn = document.querySelector("#sortBtn");
const retryBtn = document.querySelector("#retryBtn");

let users = [];
let ascending = true;


async function loadUsers() {
  statusEl.textContent = "Loading...";
  retryBtn.style.display = "none";

  try {
    const res = await fetch(API);

    if (!res.ok) throw new Error("Server replied " + res.status);

    users = await res.json();
    render(users);

    retryBtn.style.display = "none";

  } catch (err) {
    grid.innerHTML = "";
    statusEl.textContent = "Could not load users: " + err.message;
    retryBtn.style.display = "inline-block";
  }
}


function render(list) {
  if (list.length === 0) {
    grid.innerHTML = "";
    statusEl.textContent = "No users found.";
    return;
  }

  statusEl.textContent = list.length + " user(s)";

  grid.innerHTML = list.map(u => `
    <article class="card">
      <h3>${u.name}</h3>
      <p><a href="mailto:${u.email}">${u.email}</a></p>
<p>${u.company.name}</p>
<small>${u.address.city}</small>
<p><a href="https://${u.website}" target="_blank">${u.website}</a></p>
    </article>`).join("");
}

search.addEventListener("input", () => {
  const q = search.value.trim().toLowerCase();

  render(users.filter(u => u.name.toLowerCase().includes(q)));
});

sortBtn.addEventListener("click", () => {
  users.sort((a, b) =>
    ascending
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );

  render(users);

  sortBtn.textContent = ascending ? "Sort Z-A" : "Sort A-Z";

  ascending = !ascending;
});

retryBtn.addEventListener("click", () => {
  loadUsers();
});

loadUsers();
