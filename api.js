const API_BASE_URL = "https://dummyjson.com";

export async function fetchProducts({ search = "", category = "" } = {}) {
  const endpoint = search.trim()
    ? `${API_BASE_URL}/products/search?q=${encodeURIComponent(search.trim())}`
    : category
      ? `${API_BASE_URL}/products/category/${encodeURIComponent(category)}`
      : `${API_BASE_URL}/products?limit=100`;

  const response = await fetch(endpoint, {
    headers: { Accept: "application/json" }
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }

  const data = await response.json();
  return Array.isArray(data.products) ? data.products : [];
}

export async function fetchCategories() {
  const response = await fetch(`${API_BASE_URL}/products/category-list`, {
    headers: { Accept: "application/json" }
  });

  if (!response.ok) {
    throw new Error(`Could not load categories (${response.status}).`);
  }

  const categories = await response.json();
  return Array.isArray(categories) ? categories : [];
}
