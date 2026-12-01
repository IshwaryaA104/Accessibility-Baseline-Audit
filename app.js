import { fetchProducts, fetchCategories } from "./api.js";

const productGrid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const categoryTabs = document.querySelector("#categoryTabs");
const sortSelect = document.querySelector("#sortSelect");
const statusBanner = document.querySelector("#statusBanner");
const favoritesCount = document.querySelector("#favoritesCount");

const STORAGE_KEY = "dynamic-demo-state";
const state = {
  products: [],
  category: "",
  search: "",
  sort: "default",
  favorites: new Set()
};

function readSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    state.favorites = new Set(Array.isArray(saved.favorites) ? saved.favorites : []);
    state.sort = saved.sort || "default";
    sortSelect.value = state.sort;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
  updateFavoritesCount();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    favorites: [...state.favorites],
    sort: state.sort
  }));
  updateFavoritesCount();
}

function updateFavoritesCount() {
  favoritesCount.textContent = String(state.favorites.size);
}

function showMessage(message, type = "info") {
  statusBanner.textContent = message;
  statusBanner.className = `status-banner ${type}`;
  statusBanner.hidden = false;
}

function hideMessage() {
  statusBanner.hidden = true;
  statusBanner.textContent = "";
}

function showLoading() {
  productGrid.innerHTML = Array.from({ length: 6 }, () =>
    '<div class="skeleton-card" aria-hidden="true"><div class="skeleton-image"></div><div class="skeleton-line"></div><div class="skeleton-line short"></div></div>'
  ).join("");
}

function createCategoryTabs(categories) {
  const allButton = `<button class="tab active" type="button" data-category="">All</button>`;
  const categoryButtons = categories.slice(0, 8).map(category =>
    `<button class="tab" type="button" data-category="${escapeHTML(category)}">${escapeHTML(category.replaceAll("-", " "))}</button>`
  );
  categoryTabs.innerHTML = allButton + categoryButtons.join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function getVisibleProducts() {
  let products = [...state.products];

  if (state.search.trim()) {
    const query = state.search.toLowerCase();
    products = products.filter(product =>
      `${product.title} ${product.description} ${product.category}`.toLowerCase().includes(query)
    );
  }

  if (state.sort === "price-low") products.sort((a, b) => a.price - b.price);
  if (state.sort === "price-high") products.sort((a, b) => b.price - a.price);
  if (state.sort === "rating") products.sort((a, b) => b.rating - a.rating);
  if (state.sort === "title") products.sort((a, b) => a.title.localeCompare(b.title));

  return products;
}

function renderProducts() {
  const products = getVisibleProducts();

  if (!products.length) {
    productGrid.innerHTML = '<p class="empty-state">No products found. Try another search or category.</p>';
    return;
  }

  productGrid.innerHTML = products.map(product => {
    const favorite = state.favorites.has(product.id);
    return `
      <article class="product-card">
        <img src="${escapeHTML(product.thumbnail)}" alt="${escapeHTML(product.title)}" loading="lazy">
        <div class="product-content">
          <p class="category-label">${escapeHTML(product.category)}</p>
          <h2>${escapeHTML(product.title)}</h2>
          <p class="description">${escapeHTML(product.description)}</p>
          <div class="product-footer">
            <strong>$${Number(product.price).toFixed(2)}</strong>
            <span aria-label="Rating ${product.rating} out of 5">★ ${Number(product.rating).toFixed(1)}</span>
          </div>
          <button class="favorite-button ${favorite ? "saved" : ""}" type="button"
            data-favorite="${product.id}" aria-pressed="${favorite}">
            ${favorite ? "♥ Saved" : "♡ Save"}
          </button>
        </div>
      </article>`;
  }).join("");
}

async function loadProducts() {
  showLoading();
  hideMessage();

  try {
    state.products = await fetchProducts({ category: state.category });
    renderProducts();
    if (!state.products.length) showMessage("No products are available right now.", "info");
  } catch (error) {
    productGrid.innerHTML = "";
    showMessage(error.message || "Something went wrong. Please try again.", "error");
  }
}

async function initialize() {
  readSavedState();
  showLoading();

  try {
    const [categories, products] = await Promise.all([
      fetchCategories(),
      fetchProducts()
    ]);
    state.products = products;
    createCategoryTabs(categories);
    renderProducts();
  } catch (error) {
    productGrid.innerHTML = "";
    showMessage(error.message || "Unable to connect. Check your internet and retry.", "error");
  }
}

let searchTimer;
searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(async () => {
    if (state.search.trim()) {
      showLoading();
      try {
        state.products = await fetchProducts({ search: state.search });
        renderProducts();
        hideMessage();
      } catch (error) {
        productGrid.innerHTML = "";
        showMessage(error.message, "error");
      }
    } else {
      await loadProducts();
    }
  }, 250);
});

categoryTabs.addEventListener("click", async event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  state.category = button.dataset.category;
  state.search = "";
  searchInput.value = "";
  categoryTabs.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle("active", tab === button);
  });
  await loadProducts();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  saveState();
  renderProducts();
});

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-favorite]");
  if (!button) return;

  const id = Number(button.dataset.favorite);
  if (state.favorites.has(id)) state.favorites.delete(id);
  else state.favorites.add(id);

  saveState();
  renderProducts();
});

document.querySelector("#retryButton").addEventListener("click", loadProducts);

initialize();
