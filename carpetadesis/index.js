const albums = [
  ["Podcasts", "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=500&q=80"],
  ["Audiolibros", "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=500&q=80"],
  ["Live Events", "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=500&q=80"],
  ["Made For You", "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=500&q=80"],
  ["New Releases", "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=500&q=80"],
  ["Hip-Hop", "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=500&q=80"],
  ["Pop", "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80"],
  ["Country", "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=500&q=80"],
  ["Latin", "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=500&q=80"],
  ["Podcast Charts", "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=500&q=80"]
];

const colors = ["#168c84","#2852a4","#7f1591","#244fa3","#b92748","#5e3158","#168c46","#b43b12","#b91d68","#2255c5"];
const homeCards = document.querySelector("#home-cards");
albums.forEach(([name, image]) => {
  const card = document.createElement("article");
  card.className = "album-card";
  card.dataset.name = name.toLowerCase();
  card.innerHTML = `<div class="album-art"><img src="${image}" alt="${name}" loading="lazy"><button class="play-button" aria-label="Reproducir ${name}">▶</button></div><h3>${name}</h3><p>Música y contenido seleccionado para ti</p>`;
  homeCards.append(card);
});

const browseGrid = document.querySelector("#browse-grid");
albums.forEach(([name, image], index) => {
  const card = document.createElement("article");
  card.className = "browse-card";
  card.dataset.name = name.toLowerCase();
  card.style.background = colors[index % colors.length];
  card.innerHTML = `${name}<img src="${image}" alt="" loading="lazy">`;
  card.addEventListener("click", () => document.querySelector("#global-search").value = name);
  browseGrid.append(card);
});

const views = [...document.querySelectorAll(".view")];
const navItems = [...document.querySelectorAll(".nav-item[data-view]")];
const searchbar = document.querySelector("#searchbar");
const searchInput = document.querySelector("#global-search");

function showView(name) {
  views.forEach(view => view.classList.toggle("active", view.id === `${name}-view`));
  navItems.forEach(item => item.classList.toggle("active", item.dataset.view === name));
  searchbar.classList.toggle("visible", name === "search");
  if (name !== "search") searchInput.value = "";
  document.querySelector(".content").scrollTo({top: 0, behavior: "smooth"});
  history.pushState({}, "", name === "home" ? "#" : `#${name}`);
}

const footerTemplate = document.querySelector("#home-view .home-footer");
views.forEach(view => {
  if (!view.querySelector(".home-footer")) {
    const footer = footerTemplate.cloneNode(true);
    footer.classList.add("page-footer");
    view.append(footer);
  }
});

document.querySelectorAll("[data-view]").forEach(control => {
  control.addEventListener("click", event => {
    event.preventDefault();
    showView(control.dataset.view);
  });
});

document.querySelector("#back").addEventListener("click", () => history.back());
document.querySelector("#forward").addEventListener("click", () => history.forward());

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  document.querySelectorAll(".browse-card").forEach(card => {
    card.hidden = query && !card.dataset.name.includes(query);
  });
});

document.querySelectorAll(".play-button").forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    document.querySelectorAll(".play-button").forEach(item => item.textContent = "▶");
    button.textContent = button.textContent === "▶" ? "Ⅱ" : "▶";
  });
});

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(item => item.classList.remove("active"));
    chip.classList.add("active");
  });
});

document.querySelector("#create-playlist").addEventListener("click", () => {
  document.querySelector("#empty-library").innerHTML = `<h2>Playlist nueva</h2><p>Tu playlist ya está creada. Empieza a agregar música.</p><button class="pill" onclick="this.parentElement.remove()">Agregar canciones</button>`;
});
document.querySelector("#add-library").addEventListener("click", event => {
  event.stopPropagation();
  showView("library");
});

const privacyChoice = document.querySelector("#privacy-choice");
const savedPrivacyChoice = localStorage.getItem("privacyChoice") === "true";
privacyChoice.setAttribute("aria-pressed", String(savedPrivacyChoice));
privacyChoice.setAttribute("aria-label", `Anuncios personalizados: ${savedPrivacyChoice ? "activados" : "desactivados"}`);
privacyChoice.title = `Anuncios personalizados: ${savedPrivacyChoice ? "activados" : "desactivados"}`;
privacyChoice.addEventListener("click", () => {
  const isEnabled = privacyChoice.getAttribute("aria-pressed") !== "true";
  privacyChoice.setAttribute("aria-pressed", String(isEnabled));
  localStorage.setItem("privacyChoice", String(isEnabled));
  const label = `Anuncios personalizados: ${isEnabled ? "activados" : "desactivados"}`;
  privacyChoice.setAttribute("aria-label", label);
  privacyChoice.title = label;
});

const modal = document.querySelector("#modal");
const modalTitle = document.querySelector("#modal-title");
const authSubmit = document.querySelector("#auth-submit");
document.querySelectorAll("[data-dialog]").forEach(button => {
  button.addEventListener("click", () => {
    const signup = button.dataset.dialog === "signup";
    modalTitle.textContent = signup ? "Crea tu cuenta" : "Inicia sesión";
    authSubmit.textContent = signup ? "Registrarme" : "Iniciar sesión";
    document.querySelector("#form-message").textContent = "";
    modal.hidden = false;
  });
});
document.querySelector("#modal-close").addEventListener("click", () => modal.hidden = true);
modal.addEventListener("click", event => { if (event.target === modal) modal.hidden = true; });
document.querySelector("#auth-form").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#form-message").textContent = "¡Listo! Tu cuenta quedó registrada.";
  setTimeout(() => modal.hidden = true, 900);
});
