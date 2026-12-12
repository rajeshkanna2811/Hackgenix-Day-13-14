
const API_URL = "https://dummyjson.com/products?limit=10";

const productContainer = document.getElementById("productContainer");
const statusMessage = document.getElementById("statusMessage");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");

let products = [];

async function loadProducts() {
    statusMessage.textContent = "Loading products...";
    productContainer.innerHTML = "";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        products = data.products;

        if (!products || products.length === 0) {
            statusMessage.textContent = "No products available.";
            return;
        }

        loadCategories();
        displayProducts(products);

    } catch (error) {
        statusMessage.textContent =
            "Something went wrong: " + error.message;
    }
}

function loadCategories() {
    const categories = [...new Set(
        products.map(product => product.category)
    )];

    categoryFilter.innerHTML =
        '<option value="all">All Categories</option>';

    categories.forEach(category => {
        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);
    });
}

function displayProducts(productList) {
    productContainer.innerHTML = "";

    if (productList.length === 0) {
        statusMessage.textContent = "No matching products found.";
        return;
    }

    statusMessage.textContent =
        `Showing ${productList.length} products`;

    productList.forEach(product => {
        const card = document.createElement("div");

        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.thumbnail;
        image.alt = product.title;
        image.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = product.title;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = `$${product.price}`;

        const brand = document.createElement("p");
        brand.textContent = `Brand: ${product.brand || "Not available"}`;

        const rating = document.createElement("p");
        rating.textContent = `Rating: ${product.rating}`;

        const category = document.createElement("span");
        category.className = "category";
        category.textContent = product.category;

        card.append(image, title, price, brand, rating, category);
        productContainer.appendChild(card);
    });
}

function applyFilters() {
    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const sortValue = sortSelect.value;

    let filteredProducts = products.filter(product => {
        const matchesSearch = product.title
            .toLowerCase()
            .includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (sortValue === "az") {
        filteredProducts.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    } else if (sortValue === "za") {
        filteredProducts.sort((a, b) =>
            b.title.localeCompare(a.title)
        );
    } else if (sortValue === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    displayProducts(filteredProducts);
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);

loadProducts();
