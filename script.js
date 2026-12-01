const productsDiv = document.getElementById("products");

const searchInput = document.createElement("input");
searchInput.type = "text";
searchInput.placeholder = "Search products...";
searchInput.id = "searchInput";

productsDiv.before(searchInput);

const statusDiv = document.createElement("p");
productsDiv.before(statusDiv);

let allProducts = [];

async function loadProducts() {
    statusDiv.textContent = "Loading products...";

    try {
        const response = await fetch(
            "https://dummyjson.com/products?limit=30"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        allProducts = data.products;

        displayProducts(allProducts);
    } catch (error) {
        statusDiv.textContent = "Error loading products. Please try again.";
        productsDiv.innerHTML = "";
    }
}

function displayProducts(products) {
    productsDiv.innerHTML = "";

    if (products.length === 0) {
        statusDiv.textContent = "No products found.";
        return;
    }

    statusDiv.textContent = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <h2>${product.title}</h2>
            <p>Price: $${product.price}</p>
            <p>Category: ${product.category}</p>
        `;

        productsDiv.appendChild(card);
    });
}

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);
});

loadProducts();
const categoryFilter = document.getElementById("categoryFilter");

categoryFilter.addEventListener("change", () => {
    const selectedCategory = categoryFilter.value;

    const filteredProducts = allProducts.filter(product => {
        return selectedCategory === "" || product.category === selectedCategory;
    });

    displayProducts(filteredProducts);
});
const sortBtn = document.getElementById("sortBtn");

sortBtn.addEventListener("click", () => {
    const sortedProducts = [...allProducts].sort((a, b) => {
        return a.price - b.price;
    });

    displayProducts(sortedProducts);
});